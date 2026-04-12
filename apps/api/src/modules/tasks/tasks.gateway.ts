import { Injectable, Logger } from '@nestjs/common';
import {
  OnGatewayConnection,
  OnGatewayDisconnection,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { TASK_EVENTS, TaskEventPayload, ITask, TaskEventName } from '@ttms/shared';

@Injectable()
@WebSocketGateway({ cors: { origin: '*' }, namespace: '/tasks' })
export class TasksGateway implements OnGatewayConnection, OnGatewayDisconnection {
  private readonly logger = new Logger(TasksGateway.name);

  @WebSocketServer()
  server!: Server;

  handleConnection(client: Socket): void {
    this.logger.log(`client connected: ${client.id}`);
  }

  handleDisconnection(client: Socket): void {
    this.logger.log(`client disconnected: ${client.id}`);
  }

  @SubscribeMessage('join:team')
  joinTeam(@MessageBody() teamId: string, @ConnectedSocket() client: Socket): void {
    void client.join(`team:${teamId}`);
  }

  @SubscribeMessage('leave:team')
  leaveTeam(@MessageBody() teamId: string, @ConnectedSocket() client: Socket): void {
    void client.leave(`team:${teamId}`);
  }

  emit(event: TaskEventName, task: ITask): void {
    const payload: TaskEventPayload = {
      event,
      teamId: task.teamId,
      task,
      at: new Date().toISOString(),
    };
    this.server.to(`team:${task.teamId}`).emit(event, payload);
  }

  emitCreated(task: ITask): void {
    this.emit(TASK_EVENTS.Created, task);
  }

  emitUpdated(task: ITask): void {
    this.emit(TASK_EVENTS.Updated, task);
  }

  emitDeleted(task: ITask): void {
    this.emit(TASK_EVENTS.Deleted, task);
  }
}
