import { IsNotEmpty, IsString, IsEnum, IsOptional, IsArray, IsNumber } from 'class-validator';

export enum PatrolStatus {
  SCHEDULED = 'scheduled',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export class CreatePatrolScheduleDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  scheduledDate: Date;

  @IsNotEmpty()
  @IsArray()
  members: string[];

  @IsOptional()
  @IsString()
  area?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdatePatrolScheduleDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  area?: string;

  @IsOptional()
  @IsEnum(PatrolStatus)
  status?: PatrolStatus;

  @IsOptional()
  @IsArray()
  members?: string[];
}

export class CreateCheckpointDto {
  @IsNotEmpty()
  @IsString()
  patrolId: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  latitude: number;

  @IsNotEmpty()
  longitude: number;

  @IsOptional()
  @IsString()
  description?: string;
}

export class CreateScanDto {
  @IsNotEmpty()
  @IsString()
  checkpointId: string;

  @IsNotEmpty()
  @IsString()
  memberId: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsArray()
  photos?: string[];
}

export class SearchPatrolDto {
  @IsOptional()
  @IsEnum(PatrolStatus)
  status?: PatrolStatus;

  @IsOptional()
  @IsString()
  area?: string;

  @IsOptional()
  page: number = 1;

  @IsOptional()
  limit: number = 10;
}
