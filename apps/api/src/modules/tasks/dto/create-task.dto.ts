import { IsArray, IsEnum, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { TaskPriority, TaskStatus } from '@ttms/shared';

export class CreateTaskDto {
  @IsString()
  @MaxLength(140)
  title!: string;

  @IsString()
  @MaxLength(2000)
  description!: string;

  @IsEnum(TaskPriority)
  priority!: TaskPriority;

  @IsUUID()
  teamId!: string;

  @IsOptional()
  @IsUUID()
  assigneeId?: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsArray()
  @IsString({ each: true })
  tags!: string[];
}
