import { IsEnum } from 'class-validator';
import { TaskStatus } from '@ttms/shared';

export class UpdateTaskStatusDto {
  @IsEnum(TaskStatus)
  status!: TaskStatus;
}
