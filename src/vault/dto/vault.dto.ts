import { IsString, IsOptional, IsBoolean, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateVaultEntryDto {
  @ApiProperty({ example: 'AI-powered expense tracker for freelancers', description: 'Raw idea text' })
  @IsString()
  rawIdea: string;

  @ApiPropertyOptional({ default: false, description: 'Broadcast to radar' })
  @IsOptional()
  @IsBoolean()
  broadcastFlag?: boolean;

  @ApiPropertyOptional({ default: false, description: 'Make public' })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;
}

export class UpdateVaultEntryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  rawIdea?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  broadcastFlag?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;
}

export class BroadcastVaultDto {
  @ApiProperty({ default: true })
  @IsBoolean()
  broadcast: boolean;
}
