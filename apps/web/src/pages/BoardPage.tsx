import { useMemo, type FC } from 'react';
import { useParams } from 'react-router-dom';
import { TaskStatus } from '@ttms/shared';
import { KanbanColumn } from '../components/KanbanColumn';
import { useChangeTaskStatus, useTeamTasks } from '../hooks/useTasks';
import { useTaskSocket } from '../hooks/useTaskSocket';

const COLUMNS: ReadonlyArray<{ title: string; status: TaskStatus }> = [
  { title: 'Backlog', status: TaskStatus.Backlog },
  { title: 'To Do', status: TaskStatus.Todo },
  { title: 'In Progress', status: TaskStatus.InProgress },
  { title: 'Review', status: TaskStatus.Review },
  { title: 'Done', status: TaskStatus.Done },
];

export const BoardPage: FC = () => {
  const { teamId = '' } = useParams<{ teamId: string }>();
  const { data: tasks = [], isLoading, isError } = useTeamTasks(teamId);
  const changeStatus = useChangeTaskStatus(teamId);
  useTaskSocket(teamId);

  const grouped = useMemo(() => {
    const map = new Map<TaskStatus, typeof tasks>();
    COLUMNS.forEach((c) => map.set(c.status, []));
    tasks.forEach((t) => map.get(t.status)?.push(t));
    return map;
  }, [tasks]);

  if (isLoading) return <p className="p-6 text-slate-500">Loading board…</p>;
  if (isError) return <p className="p-6 text-red-600">Failed to load tasks.</p>;

  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Team Board</h1>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.status}
            title={col.title}
            status={col.status}
            tasks={grouped.get(col.status) ?? []}
            onDrop={(id, status) => changeStatus.mutate({ id, status })}
          />
        ))}
      </div>
    </main>
  );
};
