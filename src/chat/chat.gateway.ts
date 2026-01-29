import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { SendMessageDto } from './dto/chat.dto';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private connectedUsers = new Map<string, Set<string>>();

  constructor(private chatService: ChatService) {}

  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;
    
    if (userId) {
      if (!this.connectedUsers.has(userId)) {
        this.connectedUsers.set(userId, new Set());
      }
      this.connectedUsers.get(userId)!.add(client.id);
      
      client.data.userId = userId;
      
      this.server.emit('user:online', { userId, status: 'online' });
    }
  }

  handleDisconnect(client: Socket) {
    const userId = client.data.userId;

    if (userId && this.connectedUsers.has(userId)) {
      const userSockets = this.connectedUsers.get(userId)!;
      userSockets.delete(client.id);

      if (userSockets.size === 0) {
        this.connectedUsers.delete(userId);
        this.server.emit('user:offline', { userId, status: 'offline' });
      }
    }
  }

  @SubscribeMessage('join:chat')
  async handleJoinChat(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { chatId: string; userId: string },
  ) {
    client.join(`chat:${data.chatId}`);
    client.data.currentChatId = data.chatId;

    await this.chatService.markAsRead(data.chatId, data.userId);

    const unreadCount = await this.chatService.getUnreadCount(data.userId);
    client.emit('unread:count', unreadCount);

    return { event: 'joined:chat', data: { chatId: data.chatId } };
  }

  @SubscribeMessage('leave:chat')
  handleLeaveChat(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { chatId: string },
  ) {
    client.leave(`chat:${data.chatId}`);
    client.data.currentChatId = null;

    return { event: 'left:chat', data: { chatId: data.chatId } };
  }

  @SubscribeMessage('send:message')
  async handleSendMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { chatId: string; userId: string; dto: SendMessageDto },
  ) {
    try {
      const message = await this.chatService.sendMessage(data.userId, data.chatId, data.dto);

      this.server.to(`chat:${data.chatId}`).emit('new:message', message);

      const chatMembers = await this.chatService.getChatById(data.chatId, data.userId);
      
      for (const member of chatMembers.members) {
        if (member.userId !== data.userId) {
          const userSockets = this.connectedUsers.get(member.userId);
          if (userSockets) {
            for (const socketId of userSockets) {
              this.server.to(socketId).emit('notification:new_message', {
                chatId: data.chatId,
                message,
                senderId: data.userId,
              });
            }
          }
        }
      }

      return { event: 'message:sent', data: message };
    } catch (error) {
      client.emit('error', { message: error.message });
      return { event: 'error', data: { message: error.message } };
    }
  }

  @SubscribeMessage('typing:start')
  handleTypingStart(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { chatId: string; userId: string; userName: string },
  ) {
    client.to(`chat:${data.chatId}`).emit('user:typing', {
      chatId: data.chatId,
      userId: data.userId,
      userName: data.userName,
      isTyping: true,
    });
  }

  @SubscribeMessage('typing:stop')
  handleTypingStop(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { chatId: string; userId: string; userName: string },
  ) {
    client.to(`chat:${data.chatId}`).emit('user:typing', {
      chatId: data.chatId,
      userId: data.userId,
      userName: data.userName,
      isTyping: false,
    });
  }
}
