import { IsString, IsArray, IsUUID, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTeamDto {
  @ApiProperty({ example: 'AI Startup Team' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Building the next generation of AI tools' })
  @IsString()
  goal: string;

  @ApiPropertyOptional({ example: 'A team dedicated to...' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: ['uuid1', 'uuid2'] })
  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  memberIds?: string[];
}

export class UpdateTeamDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  goal?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;
}

export class AddMemberDto {
  @ApiProperty({ example: 'uuid-of-user-to-add' })
  @IsUUID()
  userId: string;

  @ApiPropertyOptional({ example: 'admin' })
  @IsOptional()
  @IsString()
  role?: string;
}

export class UpdateMemberRoleDto {
  @ApiProperty({ example: 'admin' })
  @IsString()
  role: string;
}
