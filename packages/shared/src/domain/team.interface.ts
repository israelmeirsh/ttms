import { IAuditable, UUID } from './user.interface';

export interface ITeam extends IAuditable {
  readonly id: UUID;
  name: string;
  description: string;
  ownerId: UUID;
  memberIds: ReadonlyArray<UUID>;
}
