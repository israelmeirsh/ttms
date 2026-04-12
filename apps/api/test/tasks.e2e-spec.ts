import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { TaskPriority, TaskStatus } from '@ttms/shared';
import { createTestApp } from './setup-app';

describe('Tasks (e2e)', () => {
  let app: INestApplication;
  let token: string;
  const teamId = '11111111-1111-4111-8111-111111111111';

  beforeAll(async () => {
    app = await createTestApp();
    const res = await request(app.getHttpServer())
      .post('/api/v1/auth/register')
      .send({ email: 'bob@test.io', fullName: 'Bob', password: 'password123' });
    token = res.body.accessToken;
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /tasks → 401 without token', async () => {
    await request(app.getHttpServer()).get('/api/v1/tasks').query({ teamId }).expect(401);
  });

  it('POST /tasks → 201 creates task', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/v1/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Write E2E tests',
        description: 'Cover auth + tasks',
        priority: TaskPriority.High,
        teamId,
        tags: ['testing'],
      })
      .expect(201);

    expect(res.body.id).toEqual(expect.any(String));
    expect(res.body.status).toBe(TaskStatus.Backlog);
    expect(res.body.priority).toBe(TaskPriority.High);
  });

  it('GET /tasks?teamId → returns created tasks', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/v1/tasks')
      .query({ teamId })
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('PATCH /tasks/:id/status → updates status', async () => {
    const create = await request(app.getHttpServer())
      .post('/api/v1/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Move me',
        description: '',
        priority: TaskPriority.Medium,
        teamId,
        tags: [],
      });

    const res = await request(app.getHttpServer())
      .patch(`/api/v1/tasks/${create.body.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: TaskStatus.InProgress })
      .expect(200);

    expect(res.body.status).toBe(TaskStatus.InProgress);
  });

  it('POST /tasks → 400 on invalid payload', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'no priority', description: '', teamId, tags: [] })
      .expect(400);
  });
});
