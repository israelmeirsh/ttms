import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/repository/base.repository';
import { TeamEntity } from './team.entity';

@Injectable()
export class TeamsRepository extends BaseRepository<TeamEntity> {
  constructor(@InjectRepository(TeamEntity) repo: Repository<TeamEntity>) {
    super(repo);
  }
}
