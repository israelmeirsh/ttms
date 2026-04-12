import type { FC } from 'react';
import type { ITask, TaskStatus } from '@ttms/shared';
import { TaskCard } from './TaskCard';

interface Props {
  title: string;
  status: TaskStatus;
  tasks: ReadonlyArray<ITask>;
  onDrop: (taskId: string, status: TaskStatus) => void;
}

export const KanbanColumn: FC<Props> = ({ title, status, tasks, onDrop }) => (
  <div
    onDragOver={(e) => e.preventDefault()}
    onDrop={(e) => {
      const id = e.dataTransfer.getData('text/task-id');
      if (id) onDrop(id, status);
    }}
    className="flex min-h-[400px] w-72 flex-col gap-3 rounded-xl bg-slate-100 p-3"
  >
    <header className="flex items-center justify-between">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">{title}</h3>
      <span className="rounded-full bg-white px-2 text-xs text-slate-500">{tasks.length}</span>
    </header>
    <div className="flex flex-col gap-2">
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} />
      ))}
    </div>
  </div>
);
