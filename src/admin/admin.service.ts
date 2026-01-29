import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ManualMatchDto, ValidateMatchDto, BulkMatchDto, CurateMatchesDto } from './dto/admin.dto';
import { MatchStatus } from '@prisma/client';

@Injectable()
export class AdminService {
  private readonly logger = new Logger(AdminService.name);

  constructor(private prisma: PrismaService) {}

  async createManualMatch(adminUserId: string, dto: ManualMatchDto) {
    await this.checkAdminOrCuratorAccess(adminUserId);

    if (dto.fromUserId === dto.toUserId) {
      throw new ForbiddenException('Cannot match a user with themselves');
    }

    const existingConnection = await this.prisma.connection.findUnique({
      where: {
        fromUserId_toUserId: { fromUserId: dto.fromUserId, toUserId: dto.toUserId },
      },
    });

    if (existingConnection) {
      throw new ForbiddenException('A connection already exists between these users');
    }

    const connection = await this.prisma.connection.create({
      data: {
        fromUserId: dto.fromUserId,
        toUserId: dto.toUserId,
        status: MatchStatus.PENDING,
        similarityScore: dto.similarityScore,
        matchExplanation: dto.matchExplanation,
        isCurated: true,
        curatorId: adminUserId,
      },
      include: {
        fromUser: {
          select: { id: true, name: true, email: true },
        },
        toUser: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    this.logger.log(`Manual match created by ${adminUserId}: ${dto.fromUserId} -> ${dto.toUserId}`);
    return connection;
  }

  async validateMatch(adminUserId: string, connectionId: string, dto: ValidateMatchDto) {
    await this.checkAdminOrCuratorAccess(adminUserId);

    const connection = await this.prisma.connection.findUnique({
      where: { id: connectionId },
    });

    if (!connection) {
      throw new NotFoundException('Connection not found');
    }

    const updatedConnection = await this.prisma.connection.update({
      where: { id: connectionId },
      data: { status: dto.status },
    });

    this.logger.log(`Match ${connectionId} validated by ${adminUserId} with status ${dto.status}`);
    return updatedConnection;
  }

  async getPendingMatches(adminUserId: string) {
    await this.checkAdminOrCuratorAccess(adminUserId);

    const connections = await this.prisma.connection.findMany({
      where: {
        status: MatchStatus.PENDING,
      },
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

    return connections;
  }

  async getCuratedMatches(adminUserId: string) {
    await this.checkAdminOrCuratorAccess(adminUserId);

    const connections = await this.prisma.connection.findMany({
      where: {
        isCurated: true,
      },
      include: {
        fromUser: {
          select: { id: true, name: true, email: true },
        },
        toUser: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return connections;
  }

  async createBulkMatches(adminUserId: string, dto: BulkMatchDto) {
    await this.checkAdminOrCuratorAccess(adminUserId);

    const results = [];

    for (const matchDto of dto.matches) {
      try {
        const connection = await this.createManualMatch(adminUserId, matchDto);
        results.push({ success: true, connection });
      } catch (error) {
        results.push({ success: false, error: error.message, match: matchDto });
      }
    }

    return {
      total: dto.matches.length,
      successful: results.filter((r) => r.success).length,
      failed: results.filter((r) => !r.success).length,
      results,
    };
  }

  async curateMatchesForUser(adminUserId: string, dto: CurateMatchesDto) {
    await this.checkAdminOrCuratorAccess(adminUserId);

    const results = [];

    for (const matchUserId of dto.matchUserIds) {
      try {
        const connection = await this.createManualMatch(adminUserId, {
          fromUserId: dto.userId,
          toUserId: matchUserId,
          notes: dto.notes,
        });
        results.push({ success: true, connection });
      } catch (error) {
        results.push({ success: false, error: error.message, matchUserId });
      }
    }

    return {
      total: dto.matchUserIds.length,
      successful: results.filter((r) => r.success).length,
      failed: results.filter((r) => !r.success).length,
      results,
    };
  }

  async getUserMatchHistory(adminUserId: string, targetUserId: string) {
    await this.checkAdminOrCuratorAccess(adminUserId);

    const connections = await this.prisma.connection.findMany({
      where: {
        OR: [{ fromUserId: targetUserId }, { toUserId: targetUserId }],
      },
      include: {
        fromUser: {
          select: { id: true, name: true, email: true },
        },
        toUser: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return connections;
  }

  async getMatchingStats(adminUserId: string) {
    await this.checkAdminOrCuratorAccess(adminUserId);

    const [total, pending, accepted, rejected, curated] = await Promise.all([
      this.prisma.connection.count(),
      this.prisma.connection.count({ where: { status: MatchStatus.PENDING } }),
      this.prisma.connection.count({ where: { status: MatchStatus.ACCEPTED } }),
      this.prisma.connection.count({ where: { status: MatchStatus.REJECTED } }),
      this.prisma.connection.count({ where: { isCurated: true } }),
    ]);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const connectionsToday = await this.prisma.connection.count({
      where: { createdAt: { gte: today } },
    });

    return {
      total,
      pending,
      accepted,
      rejected,
      curated,
      connectionsToday,
      acceptanceRate: total > 0 ? (accepted / total) * 100 : 0,
    };
  }

  async getAllUsers(adminUserId: string, page: number = 1, limit: number = 50) {
    await this.checkAdminOrCuratorAccess(adminUserId);

    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        skip,
        take: limit,
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          role: true,
          isActive: true,
          createdAt: true,
          brainProfile: {
            select: {
              brainType: true,
              qualityScore: true,
              lastScannedAt: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count(),
    ]);

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  private async checkAdminOrCuratorAccess(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { role: true },
    });

    if (!user || (user.role !== 'ADMIN' && user.role !== 'CURATOR')) {
      throw new ForbiddenException('Access denied. Admin or Curator role required.');
    }
  }
}
