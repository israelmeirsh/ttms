import { ITask } from '../domain/task.interface';

export const TASK_EVENTS = {
  Created: 'task.created',
  Updated: 'task.updated',
  Deleted: 'task.deleted',
} as const;

export type TaskEventName = (typeof TASK_EVENTS)[keyof typeof TASK_EVENTS];

export interface TaskEventPayload {
  event: TaskEventName;
  teamId: string;
  task: ITask;
  at: string;
}
