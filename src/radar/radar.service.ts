import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BrainService } from '../brain/brain.service';
import { MatchStatus } from '@prisma/client';

interface MatchExplanation {
  semantic: string;
  vibe: string;
  skills: string;
  overall: string;
}

interface RadarMatch {
  userId: string;
  name: string;
  avatar: string | null;
  brainType: string;
  obsession: string;
  problem: string;
  skills: string[];
  similarityScore: number;
  explanation: MatchExplanation;
}

@Injectable()
export class RadarService {
  private readonly logger = new Logger(RadarService.name);
  private readonly DAILY_MATCH_LIMIT = 5;
  private readonly MIN_SIMILARITY_THRESHOLD = 0.3;

  constructor(
    private prisma: PrismaService,
    private brainService: BrainService,
  ) {}

  async getRadar(userId: string, limit: number = 5): Promise<RadarMatch[]> {
    const userVector = await this.prisma.brainVector.findUnique({
      where: { userId },
    });

    if (!userVector) {
      throw new NotFoundException('Brain vector not found. Please complete a brain scan first.');
    }

    const userBrainProfile = await this.prisma.brainProfile.findUnique({
      where: { userId },
    });

    if (!userBrainProfile) {
      throw new NotFoundException('Brain profile not found');
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingMatchesToday = await this.prisma.connection.count({
      where: {
        fromUserId: userId,
        createdAt: { gte: today },
      },
    });

    if (existingMatchesToday >= this.DAILY_MATCH_LIMIT) {
      return [];
    }

    const rawMatches = await this.prisma.$queryRaw`
      SELECT
        bv.user_id as "userId",
        u.name as "name",
        u.avatar as "avatar",
        bp.brain_type as "brainType",
        bp.obsession as "obsession",
        bp.problem as "problem",
        bp.skills as "skills",
        (1 - (bv.embedding <=> ${userVector.embedding}::vector))::float as "similarityScore"
      FROM brain_vectors bv
      JOIN users u ON bv.user_id = u.id
      JOIN brain_profiles bp ON bv.user_id = bp.user_id
      WHERE bv.user_id != ${userId}
        AND u.is_active = true
        AND NOT EXISTS (
          SELECT 1 FROM connections c
          WHERE ((c.from_user_id = ${userId} AND c.to_user_id = bv.user_id)
             OR (c.from_user_id = bv.user_id AND c.to_user_id = ${userId}))
            AND c.status != 'REJECTED'
        )
      ORDER BY bv.embedding <=> ${userVector.embedding}::vector
      LIMIT ${limit}
    ` as any[];

    const matches: RadarMatch[] = [];

    for (const match of rawMatches) {
      const vibeAlignment = this.calculateVibeAlignment(userBrainProfile, match);
      const complementarySkills = this.calculateComplementarySkills(userBrainProfile, match);
      
      const finalScore = this.calculateFinalScore(
        match.similarityScore,
        vibeAlignment,
        complementarySkills,
      );

      const explanation = this.generateExplanation(
        match.similarityScore,
        vibeAlignment,
        complementarySkills,
        userBrainProfile,
        match,
      );

      matches.push({
        userId: match.userId,
        name: match.name,
        avatar: match.avatar,
        brainType: match.brainType,
        obsession: match.obsession,
        problem: match.problem,
        skills: match.skills,
        similarityScore: finalScore,
        explanation,
      });
    }

    matches.sort((a, b) => b.similarityScore - a.similarityScore);

    return matches.slice(0, this.DAILY_MATCH_LIMIT);
  }

  async getMatches(userId: string, status?: MatchStatus) {
    const where: any = {
      OR: [{ fromUserId: userId }, { toUserId: userId }],
    };

    if (status) {
      where.status = status;
    }

    const connections = await this.prisma.connection.findMany({
      where,
      include: {
        fromUser: {
          select: { id: true, name: true, email: true, avatar: true },
        },
        toUser: {
          select: { id: true, name: true, email: true, avatar: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return connections.map((conn) => ({
      ...conn,
      otherUser: conn.fromUserId === userId ? conn.toUser : conn.fromUser,
    }));
  }

  async createConnection(fromUserId: string, toUserId: string) {
    if (fromUserId === toUserId) {
      throw new Error('Cannot connect with yourself');
    }

    const existingConnection = await this.prisma.connection.findUnique({
      where: {
        fromUserId_toUserId: { fromUserId, toUserId },
      },
    });

    if (existingConnection) {
      if (existingConnection.status === MatchStatus.REJECTED) {
        await this.prisma.connection.update({
          where: { id: existingConnection.id },
          data: { status: MatchStatus.PENDING },
        });
        return { message: 'Connection request re-sent' };
      }
      throw new Error('Connection already exists');
    }

    const connection = await this.prisma.connection.create({
      data: {
        fromUserId,
        toUserId,
        status: MatchStatus.PENDING,
      },
    });

    return connection;
  }

  async acceptConnection(connectionId: string, userId: string) {
    const connection = await this.prisma.connection.findUnique({
      where: { id: connectionId },
    });

    if (!connection) {
      throw new NotFoundException('Connection not found');
    }

    if (connection.toUserId !== userId) {
      throw new Error('You can only accept connections sent to you');
    }

    const updatedConnection = await this.prisma.connection.update({
      where: { id: connectionId },
      data: { status: MatchStatus.ACCEPTED },
    });

    return updatedConnection;
  }

  async rejectConnection(connectionId: string, userId: string) {
    const connection = await this.prisma.connection.findUnique({
      where: { id: connectionId },
    });

    if (!connection) {
      throw new NotFoundException('Connection not found');
    }

    if (connection.toUserId !== userId && connection.fromUserId !== userId) {
      throw new Error('You can only reject connections involving you');
    }

    const updatedConnection = await this.prisma.connection.update({
      where: { id: connectionId },
      data: { status: MatchStatus.REJECTED },
    });

    return updatedConnection;
  }

  private calculateVibeAlignment(userProfile: any, otherProfile: any): number {
    const logicDiff = Math.abs(userProfile.vibeLogic - otherProfile.vibeLogic);
    const soloDiff = Math.abs(userProfile.vibeSolo - otherProfile.vibeSolo);
    const theoryDiff = Math.abs(userProfile.vibeTheory - otherProfile.vibeTheory);

    const avgDiff = (logicDiff + soloDiff + theoryDiff) / 3;
    return 1 - (avgDiff / 10);
  }

  private calculateComplementarySkills(userProfile: any, otherProfile: any): number {
    const userSkills = new Set(userProfile.skills);
    const otherSkills = new Set(otherProfile.skills);

    const intersection = [...userSkills].filter((skill) => otherSkills.has(skill)).length;
    const union = new Set([...userProfile.skills, ...otherProfile.skills]).size;

    const overlapScore = intersection / union;
    const complementaryScore = 1 - overlapScore;

    return 0.3 + (0.7 * complementaryScore);
  }

  private calculateFinalScore(
    semanticScore: number,
    vibeScore: number,
    skillsScore: number,
  ): number {
    return 0.6 * semanticScore + 0.2 * vibeScore + 0.2 * skillsScore;
  }

  private generateExplanation(
    semanticScore: number,
    vibeScore: number,
    skillsScore: number,
    userProfile: any,
    otherProfile: any,
  ): MatchExplanation {
    const semantic = semanticScore > 0.7
      ? 'Strong shared interests and problem areas'
      : semanticScore > 0.5
      ? 'Moderately aligned interests'
      : 'Some overlapping interests';

    const vibe = vibeScore > 0.7
      ? 'Very compatible working styles'
      : vibeScore > 0.5
      ? 'Similar approach to work'
      : 'Different but potentially complementary styles';

    const userSkills = new Set(userProfile.skills);
    const otherSkills = new Set(otherProfile.skills);
    const commonSkills = [...userSkills].filter((skill) => otherSkills.has(skill));

    const skills = commonSkills.length > 3
      ? `Many shared skills: ${commonSkills.slice(0, 3).join(', ')}`
      : commonSkills.length > 0
      ? `Some common ground: ${commonSkills.join(', ')}`
      : 'Complementary skill sets';

    const overall = `Based on ${Math.round(semanticScore * 100)}% semantic similarity, ${Math.round(vibeScore * 100)}% vibe alignment, and skill analysis.`;

    return { semantic, vibe, skills, overall };
  }
}
