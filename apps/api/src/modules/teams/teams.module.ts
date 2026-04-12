import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TeamEntity } from './team.entity';
import { TeamsRepository } from './teams.repository';
import { TeamsService } from './teams.service';
import { TeamsController } from './teams.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TeamEntity])],
  providers: [TeamsRepository, TeamsService],
  controllers: [TeamsController],
  exports: [TeamsRepository],
})
export class TeamsModule {}
