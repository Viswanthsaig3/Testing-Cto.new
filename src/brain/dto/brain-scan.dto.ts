import { IsString, IsEnum, IsArray, IsNumber, Min, Max, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BrainType } from '@prisma/client';

export class BrainScanDto {
  @ApiProperty({ enum: BrainType, description: 'Brain type of the user' })
  @IsEnum(BrainType)
  brainType: BrainType;

  @ApiProperty({ example: 'Building AI-powered tools for startups', description: 'Current obsession' })
  @IsString()
  obsession: string;

  @ApiProperty({ example: 'Startups struggle with data analysis', description: 'Problem you want to solve' })
  @IsString()
  problem: string;

  @ApiProperty({ example: ['TypeScript', 'Python', 'Machine Learning', 'Product Design'], description: 'Skills' })
  @IsArray()
  @IsString({ each: true })
  skills: string[];

  @ApiProperty({ example: 7, description: 'Vibe Logic score (1-10)', minimum: 1, maximum: 10 })
  @IsNumber()
  @Min(1)
  @Max(10)
  vibeLogic: number;

  @ApiProperty({ example: 4, description: 'Vibe Solo score (1-10)', minimum: 1, maximum: 10 })
  @IsNumber()
  @Min(1)
  @Max(10)
  vibeSolo: number;

  @ApiProperty({ example: 8, description: 'Vibe Theory score (1-10)', minimum: 1, maximum: 10 })
  @IsNumber()
  @Min(1)
  @Max(10)
  vibeTheory: number;
}

export class UpdateBrainProfileDto {
  @ApiProperty({ enum: BrainType, required: false })
  @IsOptional()
  @IsEnum(BrainType)
  brainType?: BrainType;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  obsession?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  problem?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  skills?: string[];

  @ApiProperty({ required: false, minimum: 1, maximum: 10 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  vibeLogic?: number;

  @ApiProperty({ required: false, minimum: 1, maximum: 10 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  vibeSolo?: number;

  @ApiProperty({ required: false, minimum: 1, maximum: 10 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  vibeTheory?: number;
}
