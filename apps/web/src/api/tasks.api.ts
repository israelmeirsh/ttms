import type { ITask, TaskStatus } from '@ttms/shared';
import { http } from '../lib/http';

export const tasksApi = {
  listByTeam: async (teamId: string): Promise<ITask[]> => {
    const { data } = await http.get<ITask[]>('/tasks', { params: { teamId } });
    return data;
  },
  create: async (payload: Partial<ITask>): Promise<ITask> => {
    const { data } = await http.post<ITask>('/tasks', payload);
    return data;
  },
  changeStatus: async (id: string, status: TaskStatus): Promise<ITask> => {
    const { data } = await http.patch<ITask>(`/tasks/${id}/status`, { status });
    return data;
  },
};
