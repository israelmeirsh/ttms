import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskStatus, ITask } from '@ttms/shared';
import { TasksRepository } from './tasks.repository';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskEntity } from './task.entity';
import { PrioritySortStrategy } from './strategies/priority-sort.strategy';
import { TasksGateway } from './tasks.gateway';

@Injectable()
export class TasksService {
  private readonly sorter = new PrioritySortStrategy();

  constructor(
    private readonly tasks: TasksRepository,
    private readonly gateway: TasksGateway,
  ) {}

  async listByTeam(teamId: string): Promise<ReadonlyArray<TaskEntity>> {
    const found = await this.tasks.findByTeam(teamId);
    return this.sorter.sort(found);
  }

  async create(dto: CreateTaskDto, reporterId: string): Promise<TaskEntity> {
    const now = new Date();
    const created = await this.tasks.create({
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
    this.gateway.emitCreated(created as unknown as ITask);
    return created;
  }

  async changeStatus(id: string, status: TaskStatus): Promise<TaskEntity> {
    const updated = await this.tasks.updateStatus(id, status);
    this.gateway.emitUpdated(updated as unknown as ITask);
    return updated;
  }

  async remove(id: string): Promise<void> {
    const existing = await this.tasks.findById(id);
    if (!existing) throw new NotFoundException(`Task ${id} not found`);
    await this.tasks.delete(id);
    this.gateway.emitDeleted(existing as unknown as ITask);
  }
}
