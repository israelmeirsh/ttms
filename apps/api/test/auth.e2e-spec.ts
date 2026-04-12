import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from './setup-app';

describe('Auth (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createTestApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /auth/register → 201 with token + user', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/v1/auth/register')
      .send({ email: 'alice@test.io', fullName: 'Alice', password: 'password123' })
      .expect(201);

    expect(res.body.accessToken).toEqual(expect.any(String));
    expect(res.body.user.email).toBe('alice@test.io');
    expect(res.body.user.passwordHash).toBeUndefined();
  });

  it('POST /auth/register → 409 on duplicate email', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/auth/register')
      .send({ email: 'alice@test.io', fullName: 'Alice', password: 'password123' })
      .expect(409);
  });

  it('POST /auth/login → 200 with valid credentials', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ email: 'alice@test.io', password: 'password123' })
      .expect(201);
    expect(res.body.accessToken).toEqual(expect.any(String));
  });

  it('POST /auth/login → 401 with wrong password', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ email: 'alice@test.io', password: 'wrong-password' })
      .expect(401);
  });

  it('POST /auth/register → 400 on validation failure', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/auth/register')
      .send({ email: 'not-an-email', fullName: 'X', password: 'short' })
      .expect(400);
  });
});
