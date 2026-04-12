import { UserRole } from './enums';

export type UUID = string;

export interface IAuditable {
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface IUser extends IAuditable {
  readonly id: UUID;
  email: string;
  fullName: string;
  passwordHash: string;
  role: UserRole;
  teamIds: ReadonlyArray<UUID>;
  isActive: boolean;
}

export type PublicUser = Omit<IUser, 'passwordHash'>;
