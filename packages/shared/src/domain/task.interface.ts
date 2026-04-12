import { TaskPriority, TaskStatus } from './enums';
import { IAuditable, UUID } from './user.interface';

export interface ITask extends IAuditable {
  readonly id: UUID;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  teamId: UUID;
  assigneeId: UUID | null;
  reporterId: UUID;
  dueDate: Date | null;
  tags: ReadonlyArray<string>;
}

export type CreateTaskDto = Omit<ITask, 'id' | 'createdAt' | 'updatedAt' | 'status'> & {
  status?: TaskStatus;
};

export type UpdateTaskDto = Partial<Omit<ITask, 'id' | 'createdAt' | 'updatedAt' | 'reporterId' | 'teamId'>>;
