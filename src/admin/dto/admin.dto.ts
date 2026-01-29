import { IsString, IsUUID, IsOptional, IsNumber, Min, Max, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MatchStatus } from '@prisma/client';

export class ManualMatchDto {
  @ApiProperty({ example: 'uuid-of-user-1' })
  @IsUUID()
  fromUserId: string;

  @ApiProperty({ example: 'uuid-of-user-2' })
  @IsUUID()
  toUserId: string;

  @ApiPropertyOptional({ default: 0.8, minimum: 0, maximum: 1 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  similarityScore?: number;

  @ApiPropertyOptional()
  @IsOptional()
  matchExplanation?: any;

  @ApiProperty({ example: 'Great technical and strategic fit' })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class ValidateMatchDto {
  @ApiProperty({ enum: MatchStatus, example: 'ACCEPTED' })
  @IsEnum(MatchStatus)
  status: MatchStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}

export class BulkMatchDto {
  @ApiProperty({ type: [ManualMatchDto] })
  matches: ManualMatchDto[];
}

export class CurateMatchesDto {
  @ApiProperty({ example: 'uuid-of-user' })
  @IsUUID()
  userId: string;

  @ApiProperty({ type: [String], example: ['uuid1', 'uuid2', 'uuid3'] })
  @IsString({ each: true })
  matchUserIds: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}
