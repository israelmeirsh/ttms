import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { TaskPriority, TaskStatus } from '@ttms/shared';

@Entity('tasks')
export class TaskEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column({ type: 'text', default: '' })
  description!: string;

  @Index()
  @Column({ type: 'varchar', length: 16, default: TaskStatus.Backlog })
  status!: TaskStatus;

  @Column({ type: 'varchar', length: 16, default: TaskPriority.Medium })
  priority!: TaskPriority;

  @Index()
  @Column('uuid')
  teamId!: string;

  @Column({ type: 'uuid', nullable: true })
  assigneeId!: string | null;

  @Column('uuid')
  reporterId!: string;

  @Column({ type: 'datetime', nullable: true })
  dueDate!: Date | null;

  @Column({ type: 'simple-array', default: '' })
  tags!: string[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
