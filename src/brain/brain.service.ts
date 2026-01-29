import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AiService } from '../ai/ai.service';
import { BrainScanDto, UpdateBrainProfileDto } from './dto/brain-scan.dto';
import { BrainType } from '@prisma/client';

@Injectable()
export class BrainService {
  private readonly logger = new Logger(BrainService.name);

  constructor(
    private prisma: PrismaService,
    private aiService: AiService,
  ) {}

  async performBrainScan(userId: string, dto: BrainScanDto) {
    const existingProfile = await this.prisma.brainProfile.findUnique({
      where: { userId },
    });

    const profile = await this.prisma.brainProfile.upsert({
      where: { userId },
      create: {
        userId,
        brainType: dto.brainType,
        obsession: dto.obsession,
        problem: dto.problem,
        skills: dto.skills,
        vibeLogic: dto.vibeLogic,
        vibeSolo: dto.vibeSolo,
        vibeTheory: dto.vibeTheory,
        qualityScore: this.calculateQualityScore(dto),
        lastScannedAt: new Date(),
      },
      update: {
        brainType: dto.brainType,
        obsession: dto.obsession,
        problem: dto.problem,
        skills: dto.skills,
        vibeLogic: dto.vibeLogic,
        vibeSolo: dto.vibeSolo,
        vibeTheory: dto.vibeTheory,
        qualityScore: this.calculateQualityScore(dto),
        lastScannedAt: new Date(),
      },
    });

    try {
      const embedding = await this.aiService.generateBrainEmbedding({
        brainType: dto.brainType,
        obsession: dto.obsession,
        problem: dto.problem,
        skills: dto.skills,
        vibeLogic: dto.vibeLogic,
        vibeSolo: dto.vibeSolo,
        vibeTheory: dto.vibeTheory,
      });

      await this.prisma.brainVector.upsert({
        where: { userId },
        create: { userId, embedding: embedding as any },
        update: { embedding: embedding as any },
      });

      this.logger.log(`Brain scan completed for user ${userId}`);
    } catch (error) {
      this.logger.error(`Failed to generate embedding for user ${userId}: ${error.message}`);
    }

    return profile;
  }

  async getBrainProfile(userId: string) {
    const profile = await this.prisma.brainProfile.findUnique({
      where: { userId },
      include: { user: { select: { name: true, email: true, avatar: true } } },
    });

    if (!profile) {
      throw new NotFoundException('Brain profile not found');
    }

    return profile;
  }

  async updateBrainProfile(userId: string, dto: UpdateBrainProfileDto) {
    const profile = await this.prisma.brainProfile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new NotFoundException('Brain profile not found. Please perform a brain scan first.');
    }

    const updatedProfile = await this.prisma.brainProfile.update({
      where: { userId },
      data: { ...dto, qualityScore: this.calculateQualityScore({ ...profile, ...dto } as any) },
    });

    if (this.shouldRegenerateEmbedding(dto)) {
      try {
        const profileData = { ...profile, ...dto };
        const embedding = await this.aiService.generateBrainEmbedding({
          brainType: profileData.brainType,
          obsession: profileData.obsession,
          problem: profileData.problem,
          skills: profileData.skills,
          vibeLogic: profileData.vibeLogic,
          vibeSolo: profileData.vibeSolo,
          vibeTheory: profileData.vibeTheory,
        });

        await this.prisma.brainVector.update({
          where: { userId },
          data: { embedding: embedding as any },
        });
      } catch (error) {
        this.logger.error(`Failed to regenerate embedding: ${error.message}`);
      }
    }

    return updatedProfile;
  }

  async getBrainVector(userId: string) {
    const vector = await this.prisma.brainVector.findUnique({
      where: { userId },
    });

    if (!vector) {
      throw new NotFoundException('Brain vector not found');
    }

    return vector;
  }

  async deleteBrainProfile(userId: string) {
    await this.prisma.brainProfile.delete({
      where: { userId },
    });

    await this.prisma.brainVector.delete({
      where: { userId },
    });

    return { message: 'Brain profile deleted successfully' };
  }

  private calculateQualityScore(profile: any): number {
    let score = 0.5;

    if (profile.obsession && profile.obsession.length > 20) score += 0.1;
    if (profile.problem && profile.problem.length > 20) score += 0.1;
    if (profile.skills && profile.skills.length >= 3) score += 0.15;
    if (profile.skills && profile.skills.length >= 5) score += 0.1;

    const vibeAvg = (profile.vibeLogic + profile.vibeSolo + profile.vibeTheory) / 3;
    score += vibeAvg * 0.05;

    return Math.min(score, 1.0);
  }

  private shouldRegenerateEmbedding(dto: UpdateBrainProfileDto): boolean {
    const fields = ['brainType', 'obsession', 'problem', 'skills', 'vibeLogic', 'vibeSolo', 'vibeTheory'];
    return fields.some((field) => field in dto);
  }
}
