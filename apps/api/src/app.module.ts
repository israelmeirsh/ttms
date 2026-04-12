import { Module } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TeamsModule } from './modules/teams/teams.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { UserEntity } from './modules/users/user.entity';
import { TeamEntity } from './modules/teams/team.entity';
import { TaskEntity } from './modules/tasks/task.entity';

const buildDbOptions = (): TypeOrmModuleOptions => {
  const entities = [UserEntity, TeamEntity, TaskEntity];
  if (process.env.DB_DRIVER === 'sqljs') {
    // sql.js v1.10+ exports default; TypeORM expects the initSqlJs function directly
    const sqlJs = require('sql.js');
    return {
      type: 'sqljs',
      driver: sqlJs.default ?? sqlJs,
      autoSave: false,
      synchronize: true,
      entities,
    };
  }
  return {
    type: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USER ?? 'postgres',
    password: process.env.DB_PASS ?? 'postgres',
    database: process.env.DB_NAME ?? 'ttms',
    entities,
    synchronize: process.env.NODE_ENV !== 'production',
  };
};

@Module({
  imports: [
    TypeOrmModule.forRoot(buildDbOptions()),
    AuthModule,
    UsersModule,
    TeamsModule,
    TasksModule,
  ],
})
export class AppModule {}
