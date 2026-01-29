import { Controller, Post, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AiService } from './ai.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';
import { IsString, IsOptional, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';

class ThinkDto {
  @ApiProperty({ example: 'How can I validate my startup idea quickly?' })
  @IsString()
  problem: string;

  @ApiPropertyOptional({ enum: ['founder', 'engineer', 'marketer', 'researcher'] })
  @IsOptional()
  @IsEnum(['founder', 'engineer', 'marketer', 'researcher'])
  persona?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  context?: string;
}

@ApiTags('ai')
@Controller('ai')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('think')
  @ApiOperation({ summary: 'Get AI response as a thinking partner' })
  @ApiResponse({ status: 200, description: 'AI response generated' })
  async think(@Body() dto: ThinkDto) {
    const persona = dto.persona as any || 'founder';
    const response = await this.aiService.thinkAsPersona(dto.problem, persona, dto.context);
    
    return {
      persona,
      response,
    };
  }

  @Post('think/all-perspectives')
  @ApiOperation({ summary: 'Get AI responses from all personas' })
  @ApiResponse({ status: 200, description: 'All perspectives generated' })
  async getAllPerspectives(@Body() dto: { problem: string; context?: string }) {
    return this.aiService.getAllPerspectives(dto.problem, dto.context);
  }

  @Post('generate-embedding')
  @ApiOperation({ summary: 'Generate embedding for text' })
  @ApiResponse({ status: 200, description: 'Embedding generated' })
  async generateEmbedding(@Body() dto: { text: string }) {
    const embedding = await this.aiService.generateEmbedding(dto.text);
    return { embedding, dimension: embedding.length };
  }
}
