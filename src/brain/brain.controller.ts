import { Controller, Post, Get, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { BrainService } from './brain.service';
import { BrainScanDto, UpdateBrainProfileDto } from './dto/brain-scan.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';

@ApiTags('brain')
@Controller('brain')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BrainController {
  constructor(private readonly brainService: BrainService) {}

  @Post('scan')
  @ApiOperation({ summary: 'Perform a brain scan - create/update profile and generate embeddings' })
  @ApiResponse({ status: 201, description: 'Brain scan completed' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async performBrainScan(@CurrentUser('id') userId: string, @Body() dto: BrainScanDto) {
    return this.brainService.performBrainScan(userId, dto);
  }

  @Get('profile')
  @ApiOperation({ summary: 'Get current user brain profile' })
  @ApiResponse({ status: 200, description: 'Brain profile retrieved' })
  @ApiResponse({ status: 404, description: 'Brain profile not found' })
  async getMyProfile(@CurrentUser('id') userId: string) {
    return this.brainService.getBrainProfile(userId);
  }

  @Get('profile/:userId')
  @ApiOperation({ summary: 'Get brain profile by user ID' })
  @ApiResponse({ status: 200, description: 'Brain profile retrieved' })
  @ApiResponse({ status: 404, description: 'Brain profile not found' })
  async getProfile(@Param('userId') userId: string) {
    return this.brainService.getBrainProfile(userId);
  }

  @Put('profile')
  @ApiOperation({ summary: 'Update current user brain profile' })
  @ApiResponse({ status: 200, description: 'Brain profile updated' })
  @ApiResponse({ status: 404, description: 'Brain profile not found' })
  async updateProfile(@CurrentUser('id') userId: string, @Body() dto: UpdateBrainProfileDto) {
    return this.brainService.updateBrainProfile(userId, dto);
  }

  @Delete('profile')
  @ApiOperation({ summary: 'Delete current user brain profile' })
  @ApiResponse({ status: 200, description: 'Brain profile deleted' })
  async deleteProfile(@CurrentUser('id') userId: string) {
    return this.brainService.deleteBrainProfile(userId);
  }
}
