import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { BrainstormService } from './brainstorm.service';
import { CreateBrainstormDto, ConvertToTeamDto } from './dto/brainstorm.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';

@ApiTags('brainstorm')
@Controller('brainstorm')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BrainstormController {
  constructor(private readonly brainstormService: BrainstormService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new brainstorm session' })
  @ApiResponse({ status: 201, description: 'Brainstorm created' })
  async createBrainstorm(@CurrentUser('id') userId: string, @Body() dto: CreateBrainstormDto) {
    return this.brainstormService.createBrainstorm(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all brainstorms for current user' })
  @ApiResponse({ status: 200, description: 'Brainstorms retrieved' })
  async getMyBrainstorms(@CurrentUser('id') userId: string) {
    return this.brainstormService.getMyBrainstorms(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get brainstorm by ID' })
  @ApiResponse({ status: 200, description: 'Brainstorm retrieved' })
  @ApiResponse({ status: 404, description: 'Brainstorm not found' })
  @ApiParam({ name: 'id', description: 'Brainstorm ID' })
  async getBrainstorm(@Param('id') brainstormId: string) {
    return this.brainstormService.getBrainstormById(brainstormId);
  }

  @Post(':id/join')
  @ApiOperation({ summary: 'Join a brainstorm' })
  @ApiResponse({ status: 200, description: 'Joined brainstorm' })
  @ApiResponse({ status: 404, description: 'Brainstorm not found' })
  @ApiParam({ name: 'id', description: 'Brainstorm ID' })
  async joinBrainstorm(@CurrentUser('id') userId: string, @Param('id') brainstormId: string) {
    return this.brainstormService.joinBrainstorm(userId, brainstormId);
  }

  @Post(':id/leave')
  @ApiOperation({ summary: 'Leave a brainstorm' })
  @ApiResponse({ status: 200, description: 'Left brainstorm' })
  @ApiResponse({ status: 404, description: 'Brainstorm not found' })
  @ApiParam({ name: 'id', description: 'Brainstorm ID' })
  async leaveBrainstorm(@CurrentUser('id') userId: string, @Param('id') brainstormId: string) {
    return this.brainstormService.leaveBrainstorm(userId, brainstormId);
  }

  @Post(':id/invite')
  @ApiOperation({ summary: 'Invite users to a brainstorm' })
  @ApiResponse({ status: 200, description: 'Users invited' })
  @ApiResponse({ status: 404, description: 'Brainstorm not found' })
  @ApiParam({ name: 'id', description: 'Brainstorm ID' })
  async inviteUsers(
    @CurrentUser('id') userId: string,
    @Param('id') brainstormId: string,
    @Body() body: { userIds: string[] },
  ) {
    return this.brainstormService.inviteUsersToBrainstorm(userId, brainstormId, body.userIds);
  }

  @Post(':id/auto-invite')
  @ApiOperation({ summary: 'Auto-invite similar users based on radar' })
  @ApiResponse({ status: 200, description: 'Similar users invited' })
  @ApiResponse({ status: 404, description: 'Brainstorm not found' })
  @ApiParam({ name: 'id', description: 'Brainstorm ID' })
  async autoInviteSimilar(
    @CurrentUser('id') userId: string,
    @Param('id') brainstormId: string,
    @Body() body?: { limit?: number },
  ) {
    return this.brainstormService.autoInviteSimilarUsers(userId, brainstormId, body?.limit);
  }

  @Post(':id/convert-to-team')
  @ApiOperation({ summary: 'Convert brainstorm to a persistent team' })
  @ApiResponse({ status: 200, description: 'Team created' })
  @ApiResponse({ status: 404, description: 'Brainstorm not found' })
  @ApiParam({ name: 'id', description: 'Brainstorm ID' })
  async convertToTeam(
    @CurrentUser('id') userId: string,
    @Param('id') brainstormId: string,
    @Body() dto: ConvertToTeamDto,
  ) {
    return this.brainstormService.convertToTeam(userId, brainstormId, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a brainstorm' })
  @ApiResponse({ status: 200, description: 'Brainstorm deleted' })
  @ApiResponse({ status: 404, description: 'Brainstorm not found' })
  @ApiParam({ name: 'id', description: 'Brainstorm ID' })
  async deleteBrainstorm(@CurrentUser('id') userId: string, @Param('id') brainstormId: string) {
    return this.brainstormService.deleteBrainstorm(userId, brainstormId);
  }
}
