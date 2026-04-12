import { Injectable, NotFoundException } from '@nestjs/common';
import { PublicUser } from '@ttms/shared';
import { UsersRepository } from './users.repository';
import { UserEntity } from './user.entity';

@Injectable()
export class UsersService {
  constructor(private readonly users: UsersRepository) {}

  private toPublic(u: UserEntity): PublicUser {
    const { passwordHash: _pw, ...rest } = u;
    return rest as PublicUser;
  }

  async findById(id: string): Promise<PublicUser> {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundException('User not found');
    return this.toPublic(user);
  }

  async list(): Promise<ReadonlyArray<PublicUser>> {
    const all = await this.users.findAll();
    return all.map((u) => this.toPublic(u));
  }
}
