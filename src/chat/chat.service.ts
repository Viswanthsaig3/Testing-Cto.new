import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SendMessageDto, CreateChatDto } from './dto/chat.dto';
import { MessageType } from '@prisma/client';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(private prisma: PrismaService) {}

  async createChat(userId: string, dto: CreateChatDto) {
    const chat = await this.prisma.chat.create({
      data: {
        name: dto.name,
        isGroup: dto.isGroup || false,
        type: dto.type || 'direct',
        relatedId: dto.relatedId,
        members: {
          create: [
            { userId },
            ...(dto.memberIds || []).map((memberId) => ({ userId: memberId })),
          ],
        },
      },
      include: {
        members: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true, email: true },
            },
          },
        },
      },
    });

    return chat;
  }

  async getChats(userId: string) {
    const chats = await this.prisma.chat.findMany({
      where: {
        members: {
          some: { userId },
        },
      },
      include: {
        members: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          include: {
            sender: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
        _count: {
          select: { messages: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return chats;
  }

  async getChatById(chatId: string, userId: string) {
    const chat = await this.prisma.chat.findUnique({
      where: { id: chatId },
      include: {
        members: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true, email: true },
            },
          },
        },
      },
    });

    if (!chat) {
      throw new NotFoundException('Chat not found');
    }

    const isMember = chat.members.some((m) => m.userId === userId);
    if (!isMember) {
      throw new ForbiddenException('You are not a member of this chat');
    }

    return chat;
  }

  async getMessages(chatId: string, userId: string, page: number = 1, limit: number = 50) {
    const chat = await this.prisma.chat.findUnique({
      where: { id: chatId },
      include: { members: true },
    });

    if (!chat) {
      throw new NotFoundException('Chat not found');
    }

    const isMember = chat.members.some((m) => m.userId === userId);
    if (!isMember) {
      throw new ForbiddenException('You are not a member of this chat');
    }

    const skip = (page - 1) * limit;

    const [messages, total] = await Promise.all([
      this.prisma.message.findMany({
        where: { chatId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          sender: {
            select: { id: true, name: true, avatar: true },
          },
        },
      }),
      this.prisma.message.count({ where: { chatId } }),
    ]);

    return {
      messages: messages.reverse(),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async sendMessage(userId: string, chatId: string, dto: SendMessageDto) {
    const chat = await this.prisma.chat.findUnique({
      where: { id: chatId },
      include: { members: true },
    });

    if (!chat) {
      throw new NotFoundException('Chat not found');
    }

    const isMember = chat.members.some((m) => m.userId === userId);
    if (!isMember) {
      throw new ForbiddenException('You are not a member of this chat');
    }

    const message = await this.prisma.message.create({
      data: {
        chatId,
        senderId: userId,
        content: dto.content,
        type: (dto.type as any) || MessageType.TEXT,
        metadata: dto.metadata,
      },
      include: {
        sender: {
          select: { id: true, name: true, avatar: true },
        },
        chat: {
          select: { id: true },
        },
      },
    });

    await this.prisma.chat.update({
      where: { id: chatId },
      data: { updatedAt: new Date() },
    });

    return message;
  }

  async markAsRead(chatId: string, userId: string) {
    const member = await this.prisma.chatMember.findUnique({
      where: {
        chatId_userId: { chatId, userId },
      },
    });

    if (!member) {
      throw new ForbiddenException('You are not a member of this chat');
    }

    await this.prisma.chatMember.update({
      where: { id: member.id },
      data: { lastReadAt: new Date() },
    });

    return { message: 'Chat marked as read' };
  }

  async getUnreadCount(userId: string) {
    const members = await this.prisma.chatMember.findMany({
      where: { userId },
      include: {
        chat: {
          include: {
            messages: {
              orderBy: { createdAt: 'desc' },
              take: 1,
            },
          },
        },
      },
    });

    let unreadCount = 0;

    for (const member of members) {
      if (!member.lastReadAt || member.chat.messages.length === 0) {
        continue;
      }

      const lastMessage = member.chat.messages[0];
      if (lastMessage.createdAt > member.lastReadAt && lastMessage.senderId !== userId) {
        unreadCount++;
      }
    }

    return { unreadCount };
  }

  async addMemberToChat(chatId: string, userId: string, newMemberId: string) {
    const chat = await this.prisma.chat.findUnique({
      where: { id: chatId },
    });

    if (!chat) {
      throw new NotFoundException('Chat not found');
    }

    const member = await this.prisma.chatMember.findUnique({
      where: {
        chatId_userId: { chatId, userId },
      },
    });

    if (!member) {
      throw new ForbiddenException('You are not a member of this chat');
    }

    const existingMember = await this.prisma.chatMember.findUnique({
      where: {
        chatId_userId: { chatId, userId: newMemberId },
      },
    });

    if (existingMember) {
      throw new ForbiddenException('User is already a member of this chat');
    }

    const newMember = await this.prisma.chatMember.create({
      data: {
        chatId,
        userId: newMemberId,
      },
      include: {
        user: {
          select: { id: true, name: true, avatar: true, email: true },
        },
      },
    });

    return newMember;
  }

  async removeMemberFromChat(chatId: string, userId: string, memberToRemoveId: string) {
    const chat = await this.prisma.chat.findUnique({
      where: { id: chatId },
    });

    if (!chat) {
      throw new NotFoundException('Chat not found');
    }

    const member = await this.prisma.chatMember.findUnique({
      where: {
        chatId_userId: { chatId, userId },
      },
    });

    if (!member) {
      throw new ForbiddenException('You are not a member of this chat');
    }

    if (chat.isGroup === false && (userId !== memberToRemoveId)) {
      throw new ForbiddenException('Cannot remove members from direct chats');
    }

    await this.prisma.chatMember.delete({
      where: {
        chatId_userId: { chatId, userId: memberToRemoveId },
      },
    });

    return { message: 'Member removed successfully' };
  }
}
