import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { TaskStatus } from '@ttms/shared';
import { tasksApi } from '../api/tasks.api';

export const useTeamTasks = (teamId: string) =>
  useQuery({
    queryKey: ['tasks', teamId],
    queryFn: () => tasksApi.listByTeam(teamId),
    enabled: Boolean(teamId),
  });

export const useChangeTaskStatus = (teamId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: TaskStatus }) =>
      tasksApi.changeStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks', teamId] }),
  });
};
