import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskStatus } from '@ttms/shared';
import { BaseRepository } from '../../common/repository/base.repository';
import { TaskEntity } from './task.entity';

@Injectable()
export class TasksRepository extends BaseRepository<TaskEntity> {
  constructor(@InjectRepository(TaskEntity) repo: Repository<TaskEntity>) {
    super(repo);
  }

  findByTeam(teamId: string): Promise<TaskEntity[]> {
    return this.repo.find({ where: { teamId }, order: { updatedAt: 'DESC' } });
  }

  updateStatus(id: string, status: TaskStatus): Promise<TaskEntity> {
    return this.update(id, { status } as Partial<TaskEntity>);
  }
}
