import { TaskPriority, TaskStatus } from '@ttms/shared';
import { TasksService } from './tasks.service';
import { TasksRepository } from './tasks.repository';
import { TasksGateway } from './tasks.gateway';
import { TaskEntity } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';

const makeTask = (overrides: Partial<TaskEntity> = {}): TaskEntity => ({
  id: 't1',
  title: 'demo',
  description: '',
  status: TaskStatus.Backlog,
  priority: TaskPriority.Medium,
  teamId: 'team-1',
  assigneeId: null,
  reporterId: 'user-1',
  dueDate: null,
  tags: [],
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});

describe('TasksService', () => {
  let repo: jest.Mocked<TasksRepository>;
  let gateway: jest.Mocked<TasksGateway>;
  let service: TasksService;

  beforeEach(() => {
    repo = {
      findByTeam: jest.fn(),
      create: jest.fn(),
      updateStatus: jest.fn(),
      findById: jest.fn(),
      delete: jest.fn(),
    } as unknown as jest.Mocked<TasksRepository>;
    gateway = {
      emitCreated: jest.fn(),
      emitUpdated: jest.fn(),
      emitDeleted: jest.fn(),
    } as unknown as jest.Mocked<TasksGateway>;
    service = new TasksService(repo, gateway);
  });

  it('listByTeam returns tasks sorted by priority (Critical > High > Medium > Low)', async () => {
    repo.findByTeam.mockResolvedValue([
      makeTask({ id: 'a', priority: TaskPriority.Low }),
      makeTask({ id: 'b', priority: TaskPriority.Critical }),
      makeTask({ id: 'c', priority: TaskPriority.Medium }),
      makeTask({ id: 'd', priority: TaskPriority.High }),
    ]);
    const result = await service.listByTeam('team-1');
    expect(result.map((t) => t.id)).toEqual(['b', 'd', 'c', 'a']);
  });

  it('create persists the task and broadcasts a created event', async () => {
    const dto: CreateTaskDto = {
      title: 'New',
      description: 'desc',
      priority: TaskPriority.High,
      teamId: 'team-1',
      tags: ['x'],
    };
    const created = makeTask({ id: 'new', title: 'New', priority: TaskPriority.High });
    repo.create.mockResolvedValue(created);

    const result = await service.create(dto, 'reporter-1');

    expect(repo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'New',
        priority: TaskPriority.High,
        status: TaskStatus.Backlog,
        reporterId: 'reporter-1',
      }),
    );
    expect(gateway.emitCreated).toHaveBeenCalledWith(created);
    expect(result).toBe(created);
  });

  it('changeStatus updates the task and broadcasts an updated event', async () => {
    const updated = makeTask({ status: TaskStatus.Done });
    repo.updateStatus.mockResolvedValue(updated);

    await service.changeStatus('t1', TaskStatus.Done);

    expect(repo.updateStatus).toHaveBeenCalledWith('t1', TaskStatus.Done);
    expect(gateway.emitUpdated).toHaveBeenCalledWith(updated);
  });

  it('remove throws NotFound when the task does not exist', async () => {
    repo.findById.mockResolvedValue(null);
    await expect(service.remove('missing')).rejects.toThrow(/not found/i);
    expect(repo.delete).not.toHaveBeenCalled();
    expect(gateway.emitDeleted).not.toHaveBeenCalled();
  });

  it('remove deletes the task and broadcasts a deleted event', async () => {
    const existing = makeTask();
    repo.findById.mockResolvedValue(existing);
    repo.delete.mockResolvedValue(undefined);

    await service.remove('t1');

    expect(repo.delete).toHaveBeenCalledWith('t1');
    expect(gateway.emitDeleted).toHaveBeenCalledWith(existing);
  });
});
