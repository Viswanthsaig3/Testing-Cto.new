import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSparkDto } from './dto/spark.dto';
import { SparkStatus } from '@prisma/client';

@Injectable()
export class SparkService {
  private readonly logger = new Logger(SparkService.name);

  constructor(private prisma: PrismaService) {}

  async createSpark(userId: string, dto: CreateSparkDto) {
    if (userId === dto.toUserId) {
      throw new ForbiddenException('Cannot spark yourself');
    }

    const existingSpark = await this.prisma.spark.findFirst({
      where: {
        fromUserId: userId,
        toUserId: dto.toUserId,
        status: { in: [SparkStatus.PENDING, SparkStatus.ACCEPTED] },
      },
    });

    if (existingSpark) {
      throw new ConflictException('A spark already exists or was accepted');
    }

    const spark = await this.prisma.spark.create({
      data: {
        fromUserId: userId,
        toUserId: dto.toUserId,
        message: dto.message,
        context: dto.context,
        status: SparkStatus.PENDING,
      },
      include: {
        fromUser: {
          select: { id: true, name: true, avatar: true },
        },
        toUser: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });

    return spark;
  }

  async getIncomingSparks(userId: string) {
    const sparks = await this.prisma.spark.findMany({
      where: {
        toUserId: userId,
        status: SparkStatus.PENDING,
      },
      include: {
        fromUser: {
          select: { id: true, name: true, avatar: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return sparks;
  }

  async getOutgoingSparks(userId: string) {
    const sparks = await this.prisma.spark.findMany({
      where: {
        fromUserId: userId,
      },
      include: {
        toUser: {
          select: { id: true, name: true, avatar: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return sparks;
  }

  async acceptSpark(sparkId: string, userId: string) {
    const spark = await this.prisma.spark.findUnique({
      where: { id: sparkId },
    });

    if (!spark) {
      throw new NotFoundException('Spark not found');
    }

    if (spark.toUserId !== userId) {
      throw new ForbiddenException('You can only accept sparks sent to you');
    }

    if (spark.status !== SparkStatus.PENDING) {
      throw new ConflictException('This spark has already been processed');
    }

    const updatedSpark = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.spark.update({
        where: { id: sparkId },
        data: { status: SparkStatus.ACCEPTED },
      });

      await tx.connection.create({
        data: {
          fromUserId: spark.fromUserId,
          toUserId: spark.toUserId,
          status: 'ACCEPTED',
          similarityScore: 1.0,
        },
      });

      return updated;
    });

    return updatedSpark;
  }

  async declineSpark(sparkId: string, userId: string) {
    const spark = await this.prisma.spark.findUnique({
      where: { id: sparkId },
    });

    if (!spark) {
      throw new NotFoundException('Spark not found');
    }

    if (spark.toUserId !== userId && spark.fromUserId !== userId) {
      throw new ForbiddenException('You can only decline sparks involving you');
    }

    const updatedSpark = await this.prisma.spark.update({
      where: { id: sparkId },
      data: { status: SparkStatus.DECLINED },
    });

    return updatedSpark;
  }

  async getSparkById(sparkId: string, userId: string) {
    const spark = await this.prisma.spark.findUnique({
      where: { id: sparkId },
      include: {
        fromUser: {
          select: { id: true, name: true, avatar: true, email: true },
        },
        toUser: {
          select: { id: true, name: true, avatar: true, email: true },
        },
      },
    });

    if (!spark) {
      throw new NotFoundException('Spark not found');
    }

    if (spark.fromUserId !== userId && spark.toUserId !== userId) {
      throw new ForbiddenException('You do not have access to this spark');
    }

    return spark;
  }
}
