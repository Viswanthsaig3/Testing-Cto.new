import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { SparkService } from './spark.service';
import { CreateSparkDto } from './dto/spark.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';

@ApiTags('spark')
@Controller('spark')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class SparkController {
  constructor(private readonly sparkService: SparkService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new spark (connection request)' })
  @ApiResponse({ status: 201, description: 'Spark created' })
  @ApiResponse({ status: 400, description: 'Invalid request' })
  async createSpark(@CurrentUser('id') userId: string, @Body() dto: CreateSparkDto) {
    return this.sparkService.createSpark(userId, dto);
  }

  @Get('incoming')
  @ApiOperation({ summary: 'Get incoming spark requests' })
  @ApiResponse({ status: 200, description: 'Incoming sparks retrieved' })
  async getIncomingSparks(@CurrentUser('id') userId: string) {
    return this.sparkService.getIncomingSparks(userId);
  }

  @Get('outgoing')
  @ApiOperation({ summary: 'Get outgoing spark requests' })
  @ApiResponse({ status: 200, description: 'Outgoing sparks retrieved' })
  async getOutgoingSparks(@CurrentUser('id') userId: string) {
    return this.sparkService.getOutgoingSparks(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get spark by ID' })
  @ApiResponse({ status: 200, description: 'Spark retrieved' })
  @ApiResponse({ status: 404, description: 'Spark not found' })
  @ApiParam({ name: 'id', description: 'Spark ID' })
  async getSpark(@CurrentUser('id') userId: string, @Param('id') sparkId: string) {
    return this.sparkService.getSparkById(sparkId, userId);
  }

  @Post(':id/accept')
  @ApiOperation({ summary: 'Accept a spark' })
  @ApiResponse({ status: 200, description: 'Spark accepted' })
  @ApiResponse({ status: 404, description: 'Spark not found' })
  @ApiParam({ name: 'id', description: 'Spark ID' })
  async acceptSpark(@CurrentUser('id') userId: string, @Param('id') sparkId: string) {
    return this.sparkService.acceptSpark(sparkId, userId);
  }

  @Post(':id/decline')
  @ApiOperation({ summary: 'Decline a spark' })
  @ApiResponse({ status: 200, description: 'Spark declined' })
  @ApiResponse({ status: 404, description: 'Spark not found' })
  @ApiParam({ name: 'id', description: 'Spark ID' })
  async declineSpark(@CurrentUser('id') userId: string, @Param('id') sparkId: string) {
    return this.sparkService.declineSpark(sparkId, userId);
  }
}
