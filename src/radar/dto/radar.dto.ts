import { IsOptional, IsInt, Min, Max, IsEnum, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MatchStatus } from '@prisma/client';

export class GetRadarDto {
  @ApiPropertyOptional({ default: 5, minimum: 1, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10)
  limit?: number = 5;
}

export class CreateConnectionDto {
  @ApiProperty({ example: 'uuid-of-user-to-connect' })
  @IsUUID()
  toUserId: string;
}

export class UpdateConnectionDto {
  @ApiProperty({ enum: MatchStatus, example: 'ACCEPTED' })
  @IsEnum(MatchStatus)
  status: MatchStatus;
}
