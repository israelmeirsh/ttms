import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PublicUser, UserRole } from '@ttms/shared';
import { UsersRepository } from '../users/users.repository';
import { UserEntity } from '../users/user.entity';
import { LoginDto, RegisterDto } from './dto/auth.dto';

export interface AuthResult {
  accessToken: string;
  user: PublicUser;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersRepository,
    private readonly jwt: JwtService,
  ) {}

  private toPublic(u: UserEntity): PublicUser {
    const { passwordHash: _pw, ...rest } = u;
    return rest as PublicUser;
  }

  async register(dto: RegisterDto): Promise<AuthResult> {
    const existing = await this.users.findByEmail(dto.email);
    if (existing) throw new ConflictException('Email already registered');
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const now = new Date();
    const user = await this.users.create({
      email: dto.email,
      fullName: dto.fullName,
      passwordHash,
      role: UserRole.Member,
      teamIds: [],
      isActive: true,
      createdAt: now,
      updatedAt: now,
    });
    return this.issue(user);
  }

  async login(dto: LoginDto): Promise<AuthResult> {
    const user = await this.users.findByEmail(dto.email);
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.issue(user);
  }

  private issue(user: UserEntity): AuthResult {
    const accessToken = this.jwt.sign({ sub: user.id, role: user.role });
    return { accessToken, user: this.toPublic(user) };
  }
}
