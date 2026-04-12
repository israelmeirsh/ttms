import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRole } from '@ttms/shared';
import { AuthService } from './auth.service';
import { UsersRepository } from '../users/users.repository';
import { UserEntity } from '../users/user.entity';

const makeUser = (overrides: Partial<UserEntity> = {}): UserEntity => ({
  id: 'u1',
  email: 'a@b.com',
  fullName: 'Alice',
  passwordHash: 'hashed',
  role: UserRole.Member,
  teamIds: [],
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});

describe('AuthService', () => {
  let users: jest.Mocked<UsersRepository>;
  let jwt: jest.Mocked<JwtService>;
  let service: AuthService;

  beforeEach(() => {
    users = {
      findByEmail: jest.fn(),
      create: jest.fn(),
    } as unknown as jest.Mocked<UsersRepository>;
    jwt = { sign: jest.fn().mockReturnValue('signed.jwt.token') } as unknown as jest.Mocked<JwtService>;
    service = new AuthService(users, jwt);
  });

  describe('register', () => {
    it('rejects duplicate emails', async () => {
      users.findByEmail.mockResolvedValue(makeUser());
      await expect(
        service.register({ email: 'a@b.com', fullName: 'Alice', password: 'password123' }),
      ).rejects.toBeInstanceOf(ConflictException);
    });

    it('hashes the password and returns token + public user', async () => {
      users.findByEmail.mockResolvedValue(null);
      users.create.mockImplementation(async (input) => makeUser({ ...input } as UserEntity));

      const result = await service.register({
        email: 'new@b.com',
        fullName: 'New',
        password: 'password123',
      });

      expect(result.accessToken).toBe('signed.jwt.token');
      expect(result.user).not.toHaveProperty('passwordHash');
      const passedHash = (users.create.mock.calls[0]?.[0] as { passwordHash: string }).passwordHash;
      expect(passedHash).not.toBe('password123');
      expect(await bcrypt.compare('password123', passedHash)).toBe(true);
    });
  });

  describe('login', () => {
    it('rejects unknown emails', async () => {
      users.findByEmail.mockResolvedValue(null);
      await expect(service.login({ email: 'x@y.com', password: 'whatever1' })).rejects.toBeInstanceOf(
        UnauthorizedException,
      );
    });

    it('rejects wrong passwords', async () => {
      const hash = await bcrypt.hash('correct-password', 12);
      users.findByEmail.mockResolvedValue(makeUser({ passwordHash: hash }));
      await expect(service.login({ email: 'a@b.com', password: 'wrong-password' })).rejects.toBeInstanceOf(
        UnauthorizedException,
      );
    });

    it('returns token + sanitized user on success', async () => {
      const hash = await bcrypt.hash('correct-password', 12);
      users.findByEmail.mockResolvedValue(makeUser({ passwordHash: hash }));
      const result = await service.login({ email: 'a@b.com', password: 'correct-password' });
      expect(result.accessToken).toBe('signed.jwt.token');
      expect(result.user).not.toHaveProperty('passwordHash');
    });
  });
});
