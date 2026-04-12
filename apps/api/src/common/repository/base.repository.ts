import { NotFoundException } from '@nestjs/common';
import { DeepPartial, ObjectLiteral, Repository } from 'typeorm';
import { IRepository } from '@ttms/shared';

export abstract class BaseRepository<TEntity extends ObjectLiteral & { id: string }>
  implements IRepository<TEntity, string>
{
  protected constructor(protected readonly repo: Repository<TEntity>) {}

  async findById(id: string): Promise<TEntity | null> {
    return this.repo.findOne({ where: { id } as never });
  }

  async findAll(): Promise<ReadonlyArray<TEntity>> {
    return this.repo.find();
  }

  async create(entity: Omit<TEntity, 'id'>): Promise<TEntity> {
    const created = this.repo.create(entity as DeepPartial<TEntity>);
    return this.repo.save(created);
  }

  async update(id: string, patch: Partial<TEntity>): Promise<TEntity> {
    const existing = await this.findById(id);
    if (!existing) throw new NotFoundException(`Entity ${id} not found`);
    const merged = this.repo.merge(existing, patch as DeepPartial<TEntity>);
    return this.repo.save(merged);
  }

  async delete(id: string): Promise<void> {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException(`Entity ${id} not found`);
  }
}
