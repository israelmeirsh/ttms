import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { io, Socket } from 'socket.io-client';
import { TASK_EVENTS, TaskEventPayload } from '@ttms/shared';

let socket: Socket | null = null;

const getSocket = (): Socket => {
  if (!socket) {
    socket = io('/tasks', { path: '/socket.io', transports: ['websocket'] });
  }
  return socket;
};

export const useTaskSocket = (teamId: string): void => {
  const qc = useQueryClient();

  useEffect(() => {
    if (!teamId) return;
    const s = getSocket();
    s.emit('join:team', teamId);

    const invalidate = (_: TaskEventPayload): void => {
      void qc.invalidateQueries({ queryKey: ['tasks', teamId] });
    };

    s.on(TASK_EVENTS.Created, invalidate);
    s.on(TASK_EVENTS.Updated, invalidate);
    s.on(TASK_EVENTS.Deleted, invalidate);

    return () => {
      s.emit('leave:team', teamId);
      s.off(TASK_EVENTS.Created, invalidate);
      s.off(TASK_EVENTS.Updated, invalidate);
      s.off(TASK_EVENTS.Deleted, invalidate);
    };
  }, [teamId, qc]);
};
