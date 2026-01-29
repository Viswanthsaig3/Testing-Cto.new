import { Controller, Get, Post, Put, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { RadarService } from './radar.service';
import { GetRadarDto, CreateConnectionDto } from './dto/radar.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';

@ApiTags('radar')
@Controller('radar')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class RadarController {
  constructor(private readonly radarService: RadarService) {}

  @Get()
  @ApiOperation({ summary: 'Get radar matches for current user' })
  @ApiResponse({ status: 200, description: 'Matches retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Brain vector not found' })
  async getRadar(
    @CurrentUser('id') userId: string,
    @Query() query: GetRadarDto,
  ) {
    return this.radarService.getRadar(userId, query.limit);
  }

  @Get('matches')
  @ApiOperation({ summary: 'Get all connections for current user' })
  @ApiResponse({ status: 200, description: 'Connections retrieved successfully' })
  async getMatches(
    @CurrentUser('id') userId: string,
    @Query('status') status?: string,
  ) {
    return this.radarService.getMatches(userId, status as any);
  }

  @Post('connect')
  @ApiOperation({ summary: 'Create a new connection request' })
  @ApiResponse({ status: 201, description: 'Connection created' })
  @ApiResponse({ status: 400, description: 'Invalid request' })
  async createConnection(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateConnectionDto,
  ) {
    return this.radarService.createConnection(userId, dto.toUserId);
  }

  @Put('connections/:id/accept')
  @ApiOperation({ summary: 'Accept a connection request' })
  @ApiResponse({ status: 200, description: 'Connection accepted' })
  @ApiResponse({ status: 404, description: 'Connection not found' })
  @ApiParam({ name: 'id', description: 'Connection ID' })
  async acceptConnection(
    @CurrentUser('id') userId: string,
    @Param('id') connectionId: string,
  ) {
    return this.radarService.acceptConnection(connectionId, userId);
  }

  @Put('connections/:id/reject')
  @ApiOperation({ summary: 'Reject a connection request' })
  @ApiResponse({ status: 200, description: 'Connection rejected' })
  @ApiResponse({ status: 404, description: 'Connection not found' })
  @ApiParam({ name: 'id', description: 'Connection ID' })
  async rejectConnection(
    @CurrentUser('id') userId: string,
    @Param('id') connectionId: string,
  ) {
    return this.radarService.rejectConnection(connectionId, userId);
  }
}
