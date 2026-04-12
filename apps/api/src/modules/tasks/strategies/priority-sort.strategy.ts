import { TaskPriority } from '@ttms/shared';
import { TaskEntity } from '../task.entity';

export interface ITaskSortStrategy {
  sort(tasks: ReadonlyArray<TaskEntity>): ReadonlyArray<TaskEntity>;
}

const WEIGHT: Readonly<Record<TaskPriority, number>> = {
  [TaskPriority.Critical]: 4,
  [TaskPriority.High]: 3,
  [TaskPriority.Medium]: 2,
  [TaskPriority.Low]: 1,
};

export class PrioritySortStrategy implements ITaskSortStrategy {
  sort(tasks: ReadonlyArray<TaskEntity>): ReadonlyArray<TaskEntity> {
    return [...tasks].sort((a, b) => WEIGHT[b.priority] - WEIGHT[a.priority]);
  }
}
