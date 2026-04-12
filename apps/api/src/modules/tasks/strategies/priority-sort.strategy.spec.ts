import { TaskPriority, TaskStatus } from '@ttms/shared';
import { PrioritySortStrategy } from './priority-sort.strategy';
import { TaskEntity } from '../task.entity';

const t = (id: string, priority: TaskPriority): TaskEntity => ({
  id,
  title: id,
  description: '',
  status: TaskStatus.Backlog,
  priority,
  teamId: 'team',
  assigneeId: null,
  reporterId: 'r',
  dueDate: null,
  tags: [],
  createdAt: new Date(),
  updatedAt: new Date(),
});

describe('PrioritySortStrategy', () => {
  const sorter = new PrioritySortStrategy();

  it('orders Critical → High → Medium → Low', () => {
    const out = sorter.sort([
      t('low', TaskPriority.Low),
      t('crit', TaskPriority.Critical),
      t('med', TaskPriority.Medium),
      t('high', TaskPriority.High),
    ]);
    expect(out.map((x) => x.id)).toEqual(['crit', 'high', 'med', 'low']);
  });

  it('does not mutate the input array', () => {
    const input = [t('a', TaskPriority.Low), t('b', TaskPriority.High)];
    const snapshot = input.map((x) => x.id);
    sorter.sort(input);
    expect(input.map((x) => x.id)).toEqual(snapshot);
  });
});
