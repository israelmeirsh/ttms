import { Injectable } from '@nestjs/common';
import { TeamsRepository } from './teams.repository';
import { CreateTeamDto } from './dto/create-team.dto';
import { TeamEntity } from './team.entity';

@Injectable()
export class TeamsService {
  constructor(private readonly teams: TeamsRepository) {}

  list(): Promise<ReadonlyArray<TeamEntity>> {
    return this.teams.findAll();
  }

  create(dto: CreateTeamDto, ownerId: string): Promise<TeamEntity> {
    return this.teams.create({
      name: dto.name,
      description: dto.description,
      ownerId,
      memberIds: [ownerId],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
}
