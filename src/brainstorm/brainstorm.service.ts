import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBrainstormDto, ConvertToTeamDto } from './dto/brainstorm.dto';
import { RadarService } from '../radar/radar.service';

@Injectable()
export class BrainstormService {
  private readonly logger = new Logger(BrainstormService.name);

  constructor(
    private prisma: PrismaService,
    private radarService: RadarService,
  ) {}

  async createBrainstorm(userId: string, dto: CreateBrainstormDto) {
    const brainstorm = await this.prisma.brainstorm.create({
      data: {
        creatorId: userId,
        topic: dto.topic,
        description: dto.description,
        endsAt: new Date(dto.endsAt),
        members: {
          create: [
            { userId },
            ...(dto.memberIds || []).map((memberId) => ({ userId: memberId })),
          ],
        },
      },
      include: {
        creator: {
          select: { id: true, name: true, avatar: true },
        },
        members: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
      },
    });

    this.logger.log(`Brainstorm created: ${brainstorm.id} by user ${userId}`);
    return brainstorm;
  }

  async getBrainstormById(brainstormId: string, userId?: string) {
    const brainstorm = await this.prisma.brainstorm.findUnique({
      where: { id: brainstormId },
      include: {
        creator: {
          select: { id: true, name: true, avatar: true },
        },
        members: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
      },
    });

    if (!brainstorm) {
      throw new NotFoundException('Brainstorm not found');
    }

    return brainstorm;
  }

  async getMyBrainstorms(userId: string) {
    const brainstorms = await this.prisma.brainstorm.findMany({
      where: {
        OR: [
          { creatorId: userId },
          { members: { some: { userId } } },
        ],
      },
      include: {
        creator: {
          select: { id: true, name: true, avatar: true },
        },
        members: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return brainstorms;
  }

  async joinBrainstorm(userId: string, brainstormId: string) {
    const brainstorm = await this.prisma.brainstorm.findUnique({
      where: { id: brainstormId },
    });

    if (!brainstorm) {
      throw new NotFoundException('Brainstorm not found');
    }

    if (new Date() > brainstorm.endsAt) {
      throw new ForbiddenException('This brainstorm has already ended');
    }

    const existingMember = await this.prisma.brainstormMember.findUnique({
      where: {
        brainstormId_userId: { brainstormId, userId },
      },
    });

    if (existingMember) {
      throw new ForbiddenException('You are already a member of this brainstorm');
    }

    const member = await this.prisma.brainstormMember.create({
      data: {
        brainstormId,
        userId,
      },
      include: {
        user: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });

    return member;
  }

  async leaveBrainstorm(userId: string, brainstormId: string) {
    const brainstorm = await this.prisma.brainstorm.findUnique({
      where: { id: brainstormId },
    });

    if (!brainstorm) {
      throw new NotFoundException('Brainstorm not found');
    }

    if (brainstorm.creatorId === userId) {
      throw new ForbiddenException('Creator cannot leave their own brainstorm');
    }

    const member = await this.prisma.brainstormMember.findUnique({
      where: {
        brainstormId_userId: { brainstormId, userId },
      },
    });

    if (!member) {
      throw new NotFoundException('You are not a member of this brainstorm');
    }

    await this.prisma.brainstormMember.delete({
      where: { id: member.id },
    });

    return { message: 'Left brainstorm successfully' };
  }

  async inviteUsersToBrainstorm(userId: string, brainstormId: string, userIds: string[]) {
    const brainstorm = await this.prisma.brainstorm.findUnique({
      where: { id: brainstormId },
    });

    if (!brainstorm) {
      throw new NotFoundException('Brainstorm not found');
    }

    if (brainstorm.creatorId !== userId) {
      throw new ForbiddenException('Only the creator can invite users');
    }

    if (new Date() > brainstorm.endsAt) {
      throw new ForbiddenException('This brainstorm has already ended');
    }

    const members = await this.prisma.brainstormMember.createMany({
      data: userIds.map((memberUserId) => ({
        brainstormId,
        userId: memberUserId,
      })),
      skipDuplicates: true,
    });

    return { message: `Invited ${members.count} users to brainstorm` };
  }

  async autoInviteSimilarUsers(userId: string, brainstormId: string, limit: number = 3) {
    const brainstorm = await this.prisma.brainstorm.findUnique({
      where: { id: brainstormId },
    });

    if (!brainstorm) {
      throw new NotFoundException('Brainstorm not found');
    }

    if (brainstorm.creatorId !== userId) {
      throw new ForbiddenException('Only the creator can auto-invite users');
    }

    if (new Date() > brainstorm.endsAt) {
      throw new ForbiddenException('This brainstorm has already ended');
    }

    const matches = await this.radarService.getRadar(userId, limit);

    const userIds = matches.map((match) => match.userId);

    const members = await this.prisma.brainstormMember.createMany({
      data: userIds.map((memberUserId) => ({
        brainstormId,
        userId: memberUserId,
      })),
      skipDuplicates: true,
    });

    return { message: `Auto-invited ${members.count} similar users` };
  }

  async convertToTeam(userId: string, brainstormId: string, dto: ConvertToTeamDto) {
    const brainstorm = await this.prisma.brainstorm.findUnique({
      where: { id: brainstormId },
      include: { members: true },
    });

    if (!brainstorm) {
      throw new NotFoundException('Brainstorm not found');
    }

    if (brainstorm.creatorId !== userId) {
      throw new ForbiddenException('Only the creator can convert to a team');
    }

    if (brainstorm.isConvertedToTeam) {
      throw new ForbiddenException('This brainstorm has already been converted to a team');
    }

    const team = await this.prisma.$transaction(async (tx) => {
      const newTeam = await tx.team.create({
        data: {
          creatorId: userId,
          name: dto.teamName,
          goal: dto.goal || brainstorm.topic,
          description: dto.description || brainstorm.description,
          sourceBrainstormId: brainstormId,
          members: {
            create: brainstorm.members.map((member) => ({
              userId: member.userId,
              role: member.userId === userId ? 'owner' : 'member',
            })),
          },
        },
      });

      await tx.brainstorm.update({
        where: { id: brainstormId },
        data: {
          isConvertedToTeam: true,
          convertedToTeamId: newTeam.id,
        },
      });

      return newTeam;
    });

    return team;
  }

  async deleteBrainstorm(userId: string, brainstormId: string) {
    const brainstorm = await this.prisma.brainstorm.findUnique({
      where: { id: brainstormId },
    });

    if (!brainstorm) {
      throw new NotFoundException('Brainstorm not found');
    }

    if (brainstorm.creatorId !== userId) {
      throw new ForbiddenException('Only the creator can delete a brainstorm');
    }

    await this.prisma.brainstorm.delete({
      where: { id: brainstormId },
    });

    return { message: 'Brainstorm deleted successfully' };
  }
}
