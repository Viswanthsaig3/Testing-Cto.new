import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { SendMessageDto, CreateChatDto } from './dto/chat.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';

@ApiTags('chat')
@Controller('chat')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new chat' })
  @ApiResponse({ status: 201, description: 'Chat created' })
  async createChat(@CurrentUser('id') userId: string, @Body() dto: CreateChatDto) {
    return this.chatService.createChat(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all chats for current user' })
  @ApiResponse({ status: 200, description: 'Chats retrieved' })
  async getChats(@CurrentUser('id') userId: string) {
    return this.chatService.getChats(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get chat by ID' })
  @ApiResponse({ status: 200, description: 'Chat retrieved' })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  @ApiParam({ name: 'id', description: 'Chat ID' })
  async getChat(@CurrentUser('id') userId: string, @Param('id') chatId: string) {
    return this.chatService.getChatById(chatId, userId);
  }

  @Get(':id/messages')
  @ApiOperation({ summary: 'Get messages for a chat' })
  @ApiResponse({ status: 200, description: 'Messages retrieved' })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  @ApiParam({ name: 'id', description: 'Chat ID' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getMessages(
    @CurrentUser('id') userId: string,
    @Param('id') chatId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.chatService.getMessages(
      chatId,
      userId,
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 50,
    );
  }

  @Post(':id/messages')
  @ApiOperation({ summary: 'Send a message to a chat' })
  @ApiResponse({ status: 201, description: 'Message sent' })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  @ApiParam({ name: 'id', description: 'Chat ID' })
  async sendMessage(
    @CurrentUser('id') userId: string,
    @Param('id') chatId: string,
    @Body() dto: SendMessageDto,
  ) {
    return this.chatService.sendMessage(userId, chatId, dto);
  }

  @Put(':id/read')
  @ApiOperation({ summary: 'Mark chat as read' })
  @ApiResponse({ status: 200, description: 'Chat marked as read' })
  @ApiParam({ name: 'id', description: 'Chat ID' })
  async markAsRead(@CurrentUser('id') userId: string, @Param('id') chatId: string) {
    return this.chatService.markAsRead(chatId, userId);
  }

  @Get('unread/count')
  @ApiOperation({ summary: 'Get unread message count' })
  @ApiResponse({ status: 200, description: 'Unread count retrieved' })
  async getUnreadCount(@CurrentUser('id') userId: string) {
    return this.chatService.getUnreadCount(userId);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Add member to chat' })
  @ApiResponse({ status: 200, description: 'Member added' })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  @ApiParam({ name: 'id', description: 'Chat ID' })
  async addMember(
    @CurrentUser('id') userId: string,
    @Param('id') chatId: string,
    @Body() body: { memberId: string },
  ) {
    return this.chatService.addMemberToChat(chatId, userId, body.memberId);
  }

  @Delete(':id/members/:memberId')
  @ApiOperation({ summary: 'Remove member from chat' })
  @ApiResponse({ status: 200, description: 'Member removed' })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  @ApiParam({ name: 'id', description: 'Chat ID' })
  @ApiParam({ name: 'memberId', description: 'Member user ID' })
  async removeMember(
    @CurrentUser('id') userId: string,
    @Param('id') chatId: string,
    @Param('memberId') memberId: string,
  ) {
    return this.chatService.removeMemberFromChat(chatId, userId, memberId);
  }
}
