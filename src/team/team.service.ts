import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeamDto, UpdateTeamDto, AddMemberDto, UpdateMemberRoleDto } from './dto/team.dto';

@Injectable()
export class TeamService {
  private readonly logger = new Logger(TeamService.name);

  constructor(private prisma: PrismaService) {}

  async createTeam(userId: string, dto: CreateTeamDto) {
    const team = await this.prisma.team.create({
      data: {
        creatorId: userId,
        name: dto.name,
        goal: dto.goal,
        description: dto.description,
        members: {
          create: [
            { userId, role: 'owner' },
            ...(dto.memberIds || []).map((memberId) => ({ userId: memberId, role: 'member' })),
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

    this.logger.log(`Team created: ${team.id} by user ${userId}`);
    return team;
  }

  async getTeamById(teamId: string, userId?: string) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
      include: {
        creator: {
          select: { id: true, name: true, avatar: true },
        },
        members: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true, email: true },
            },
          },
        },
      },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    return team;
  }

  async getMyTeams(userId: string) {
    const teams = await this.prisma.team.findMany({
      where: {
        members: {
          some: { userId },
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
        _count: {
          select: { members: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return teams;
  }

  async updateTeam(teamId: string, userId: string, dto: UpdateTeamDto) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
      include: { members: true },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const member = team.members.find((m) => m.userId === userId);
    if (!member || (member.role !== 'owner' && member.role !== 'admin')) {
      throw new ForbiddenException('Only owners and admins can update the team');
    }

    const updatedTeam = await this.prisma.team.update({
      where: { id: teamId },
      data: {
        name: dto.name,
        goal: dto.goal,
        description: dto.description,
      },
    });

    return updatedTeam;
  }

  async addMember(teamId: string, userId: string, dto: AddMemberDto) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
      include: { members: true },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const currentUser = team.members.find((m) => m.userId === userId);
    if (!currentUser || (currentUser.role !== 'owner' && currentUser.role !== 'admin')) {
      throw new ForbiddenException('Only owners and admins can add members');
    }

    const existingMember = team.members.find((m) => m.userId === dto.userId);
    if (existingMember) {
      throw new ForbiddenException('User is already a member of this team');
    }

    const member = await this.prisma.teamMember.create({
      data: {
        teamId,
        userId: dto.userId,
        role: dto.role || 'member',
      },
      include: {
        user: {
          select: { id: true, name: true, avatar: true, email: true },
        },
      },
    });

    return member;
  }

  async removeMember(teamId: string, userId: string, memberToRemoveId: string) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
      include: { members: true },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const currentUser = team.members.find((m) => m.userId === userId);
    const memberToRemove = team.members.find((m) => m.userId === memberToRemoveId);

    if (!currentUser || !memberToRemove) {
      throw new NotFoundException('Member not found');
    }

    if (memberToRemove.userId === team.creatorId) {
      throw new ForbiddenException('Cannot remove the team creator');
    }

    if (memberToRemove.role === 'owner') {
      throw new ForbiddenException('Cannot remove the team owner');
    }

    if (
      currentUser.role !== 'owner' &&
      (currentUser.role !== 'admin' || memberToRemove.role === 'admin')
    ) {
      throw new ForbiddenException('You do not have permission to remove this member');
    }

    if (currentUser.userId === memberToRemoveId) {
      await this.prisma.teamMember.delete({
        where: {
          teamId_userId: { teamId, userId: memberToRemoveId },
        },
      });
      return { message: 'Left team successfully' };
    }

    await this.prisma.teamMember.delete({
      where: {
        teamId_userId: { teamId, userId: memberToRemoveId },
      },
    });

    return { message: 'Member removed successfully' };
  }

  async updateMemberRole(
    teamId: string,
    userId: string,
    memberUserId: string,
    dto: UpdateMemberRoleDto,
  ) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
      include: { members: true },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const currentUser = team.members.find((m) => m.userId === userId);
    const memberToUpdate = team.members.find((m) => m.userId === memberUserId);

    if (!currentUser || !memberToUpdate) {
      throw new NotFoundException('Member not found');
    }

    if (currentUser.role !== 'owner') {
      throw new ForbiddenException('Only the owner can update member roles');
    }

    if (memberToUpdate.userId === team.creatorId) {
      throw new ForbiddenException('Cannot change the creator role');
    }

    if (dto.role === 'owner') {
      throw new ForbiddenException('Cannot assign owner role. Use team transfer instead');
    }

    const updatedMember = await this.prisma.teamMember.update({
      where: {
        teamId_userId: { teamId, userId: memberUserId },
      },
      data: { role: dto.role },
      include: {
        user: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });

    return updatedMember;
  }

  async deleteTeam(teamId: string, userId: string) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    if (team.creatorId !== userId) {
      throw new ForbiddenException('Only the creator can delete a team');
    }

    await this.prisma.team.delete({
      where: { id: teamId },
    });

    return { message: 'Team deleted successfully' };
  }
}
