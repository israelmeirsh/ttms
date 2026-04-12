import { Injectable } from '@nestjs/common';
import { TaskStatus } from '@ttms/shared';
import { TasksRepository } from './tasks.repository';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskEntity } from './task.entity';
import { PrioritySortStrategy } from './strategies/priority-sort.strategy';

@Injectable()
export class TasksService {
  private readonly sorter = new PrioritySortStrategy();

  constructor(private readonly tasks: TasksRepository) {}

  async listByTeam(teamId: string): Promise<ReadonlyArray<TaskEntity>> {
    const found = await this.tasks.findByTeam(teamId);
    return this.sorter.sort(found);
  }

  create(dto: CreateTaskDto, reporterId: string): Promise<TaskEntity> {
    const now = new Date();
    return this.tasks.create({
      title: dto.title,
      description: dto.description,
      priority: dto.priority,
      status: dto.status ?? TaskStatus.Backlog,
      teamId: dto.teamId,
      assigneeId: dto.assigneeId ?? null,
      reporterId,
      dueDate: null,
      tags: dto.tags,
      createdAt: now,
      updatedAt: now,
    });
  }

  changeStatus(id: string, status: TaskStatus): Promise<TaskEntity> {
    return this.tasks.updateStatus(id, status);
  }

  remove(id: string): Promise<void> {
    return this.tasks.delete(id);
  }
}
