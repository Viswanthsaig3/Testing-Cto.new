import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AiService } from '../ai/ai.service';
import { CreateVaultEntryDto, UpdateVaultEntryDto } from './dto/vault.dto';

@Injectable()
export class VaultService {
  private readonly logger = new Logger(VaultService.name);

  constructor(
    private prisma: PrismaService,
    private aiService: AiService,
  ) {}

  async createEntry(userId: string, dto: CreateVaultEntryDto) {
    let structuredData = null;

    if (dto.rawIdea && dto.rawIdea.length > 20) {
      try {
        structuredData = await this.aiService.transformVaultEntry(dto.rawIdea);
      } catch (error) {
        this.logger.warn(`Failed to transform vault entry: ${error.message}`);
      }
    }

    const entry = await this.prisma.brainVaultEntry.create({
      data: {
        userId,
        rawIdea: dto.rawIdea,
        structuredData,
        broadcastFlag: dto.broadcastFlag || false,
        isPublic: dto.isPublic || false,
      },
    });

    return entry;
  }

  async getUserEntries(userId: string, includePublic: boolean = false) {
    const where: any = { userId };

    if (includePublic) {
      where.OR = [
        { userId },
        { isPublic: true },
      ];
    }

    const entries = await this.prisma.brainVaultEntry.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return entries;
  }

  async getEntryById(entryId: string, userId: string) {
    const entry = await this.prisma.brainVaultEntry.findUnique({
      where: { id: entryId },
    });

    if (!entry) {
      throw new NotFoundException('Vault entry not found');
    }

    if (entry.userId !== userId && !entry.isPublic) {
      throw new ForbiddenException('You do not have access to this entry');
    }

    return entry;
  }

  async updateEntry(entryId: string, userId: string, dto: UpdateVaultEntryDto) {
    const entry = await this.prisma.brainVaultEntry.findUnique({
      where: { id: entryId },
    });

    if (!entry) {
      throw new NotFoundException('Vault entry not found');
    }

    if (entry.userId !== userId) {
      throw new ForbiddenException('You can only update your own entries');
    }

    let structuredData = entry.structuredData;

    if (dto.rawIdea && dto.rawIdea !== entry.rawIdea) {
      try {
        structuredData = await this.aiService.transformVaultEntry(dto.rawIdea);
      } catch (error) {
        this.logger.warn(`Failed to transform vault entry: ${error.message}`);
      }
    }

    const updatedEntry = await this.prisma.brainVaultEntry.update({
      where: { id: entryId },
      data: {
        ...dto,
        structuredData,
      },
    });

    return updatedEntry;
  }

  async deleteEntry(entryId: string, userId: string) {
    const entry = await this.prisma.brainVaultEntry.findUnique({
      where: { id: entryId },
    });

    if (!entry) {
      throw new NotFoundException('Vault entry not found');
    }

    if (entry.userId !== userId) {
      throw new ForbiddenException('You can only delete your own entries');
    }

    await this.prisma.brainVaultEntry.delete({
      where: { id: entryId },
    });

    return { message: 'Vault entry deleted successfully' };
  }

  async toggleBroadcast(entryId: string, userId: string, broadcast: boolean) {
    const entry = await this.prisma.brainVaultEntry.findUnique({
      where: { id: entryId },
    });

    if (!entry) {
      throw new NotFoundException('Vault entry not found');
    }

    if (entry.userId !== userId) {
      throw new ForbiddenException('You can only update your own entries');
    }

    const updatedEntry = await this.prisma.brainVaultEntry.update({
      where: { id: entryId },
      data: { broadcastFlag: broadcast },
    });

    return updatedEntry;
  }

  async getBroadcastedEntries(userId: string) {
    const entries = await this.prisma.brainVaultEntry.findMany({
      where: {
        broadcastFlag: true,
        isPublic: true,
        userId: { not: userId },
      },
      include: {
        user: {
          select: { id: true, name: true, avatar: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    return entries;
  }
}
