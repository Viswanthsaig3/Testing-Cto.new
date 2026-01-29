import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery, ApiParam } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { ManualMatchDto, ValidateMatchDto, BulkMatchDto, CurateMatchesDto } from './dto/admin.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/user.decorator';

@ApiTags('admin')
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('manual-match')
  @Roles('ADMIN', 'CURATOR')
  @ApiOperation({ summary: 'Manually create a match between two users' })
  @ApiResponse({ status: 201, description: 'Match created' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  async createManualMatch(@CurrentUser('id') userId: string, @Body() dto: ManualMatchDto) {
    return this.adminService.createManualMatch(userId, dto);
  }

  @Post('validate-match/:connectionId')
  @Roles('ADMIN', 'CURATOR')
  @ApiOperation({ summary: 'Validate a match (accept/reject)' })
  @ApiResponse({ status: 200, description: 'Match validated' })
  @ApiResponse({ status: 404, description: 'Connection not found' })
  @ApiParam({ name: 'connectionId', description: 'Connection ID' })
  async validateMatch(
    @CurrentUser('id') userId: string,
    @Param('connectionId') connectionId: string,
    @Body() dto: ValidateMatchDto,
  ) {
    return this.adminService.validateMatch(userId, connectionId, dto);
  }

  @Get('pending-matches')
  @Roles('ADMIN', 'CURATOR')
  @ApiOperation({ summary: 'Get all pending matches' })
  @ApiResponse({ status: 200, description: 'Pending matches retrieved' })
  async getPendingMatches(@CurrentUser('id') userId: string) {
    return this.adminService.getPendingMatches(userId);
  }

  @Get('curated-matches')
  @Roles('ADMIN', 'CURATOR')
  @ApiOperation({ summary: 'Get all curated matches' })
  @ApiResponse({ status: 200, description: 'Curated matches retrieved' })
  async getCuratedMatches(@CurrentUser('id') userId: string) {
    return this.adminService.getCuratedMatches(userId);
  }

  @Post('bulk-matches')
  @Roles('ADMIN', 'CURATOR')
  @ApiOperation({ summary: 'Create multiple matches at once' })
  @ApiResponse({ status: 201, description: 'Bulk matches created' })
  async createBulkMatches(@CurrentUser('id') userId: string, @Body() dto: BulkMatchDto) {
    return this.adminService.createBulkMatches(userId, dto);
  }

  @Post('curate-matches')
  @Roles('ADMIN', 'CURATOR')
  @ApiOperation({ summary: 'Curate multiple matches for a specific user' })
  @ApiResponse({ status: 201, description: 'Matches curated' })
  async curateMatchesForUser(@CurrentUser('id') userId: string, @Body() dto: CurateMatchesDto) {
    return this.adminService.curateMatchesForUser(userId, dto);
  }

  @Get('users/:userId/matches')
  @Roles('ADMIN', 'CURATOR')
  @ApiOperation({ summary: 'Get match history for a specific user' })
  @ApiResponse({ status: 200, description: 'Match history retrieved' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  async getUserMatchHistory(
    @CurrentUser('id') userId: string,
    @Param('userId') targetUserId: string,
  ) {
    return this.adminService.getUserMatchHistory(userId, targetUserId);
  }

  @Get('stats')
  @Roles('ADMIN', 'CURATOR')
  @ApiOperation({ summary: 'Get matching statistics' })
  @ApiResponse({ status: 200, description: 'Statistics retrieved' })
  async getMatchingStats(@CurrentUser('id') userId: string) {
    return this.adminService.getMatchingStats(userId);
  }

  @Get('users')
  @Roles('ADMIN', 'CURATOR')
  @ApiOperation({ summary: 'Get all users with pagination' })
  @ApiResponse({ status: 200, description: 'Users retrieved' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getAllUsers(
    @CurrentUser('id') userId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.adminService.getAllUsers(
      userId,
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 50,
    );
  }
}
