import { IsString, IsArray, IsUUID, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateBrainstormDto {
  @ApiProperty({ example: 'AI-powered idea for healthcare startup' })
  @IsString()
  topic: string;

  @ApiPropertyOptional({ example: 'Exploring ways to use AI in healthcare diagnostics' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '2024-01-30T00:00:00Z' })
  @IsDateString()
  endsAt: string;

  @ApiPropertyOptional({ example: ['uuid1', 'uuid2'] })
  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  memberIds?: string[];
}

export class JoinBrainstormDto {
  @ApiProperty({ example: 'uuid-of-brainstorm' })
  @IsUUID()
  brainstormId: string;
}

export class ConvertToTeamDto {
  @ApiProperty({ example: 'Team Name' })
  @IsString()
  teamName: string;

  @ApiPropertyOptional({ example: 'Our team goal is to...' })
  @IsOptional()
  @IsString()
  goal?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;
}
