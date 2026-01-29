import { IsString, IsUUID, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSparkDto {
  @ApiProperty({ example: 'uuid-of-user-to-spark' })
  @IsUUID()
  toUserId: string;

  @ApiProperty({ example: 'Hey! I saw your profile and would love to connect.' })
  @IsString()
  message: string;

  @ApiPropertyOptional()
  @IsOptional()
  context?: any;
}
