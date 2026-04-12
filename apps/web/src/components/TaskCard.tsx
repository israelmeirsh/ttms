import type { FC } from 'react';
import { TaskPriority, type ITask } from '@ttms/shared';

interface Props {
  task: ITask;
}

const PRIORITY_STYLES: Readonly<Record<TaskPriority, string>> = {
  [TaskPriority.Critical]: 'bg-red-100 text-red-700',
  [TaskPriority.High]: 'bg-orange-100 text-orange-700',
  [TaskPriority.Medium]: 'bg-amber-100 text-amber-700',
  [TaskPriority.Low]: 'bg-emerald-100 text-emerald-700',
};

export const TaskCard: FC<Props> = ({ task }) => (
  <article
    draggable
    onDragStart={(e) => e.dataTransfer.setData('text/task-id', task.id)}
    className="cursor-grab rounded-lg bg-white p-3 shadow-sm ring-1 ring-slate-200 hover:shadow-md"
  >
    <h4 className="text-sm font-medium text-slate-900">{task.title}</h4>
    {task.description && (
      <p className="mt-1 line-clamp-2 text-xs text-slate-500">{task.description}</p>
    )}
    <div className="mt-2 flex items-center gap-2">
      <span className={`rounded px-2 py-0.5 text-[10px] font-semibold ${PRIORITY_STYLES[task.priority]}`}>
        {task.priority}
      </span>
      {task.tags.slice(0, 2).map((tag) => (
        <span key={tag} className="rounded bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">
          #{tag}
        </span>
      ))}
    </div>
  </article>
);
