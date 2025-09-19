import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'text', default: 'OPEN' })
  status: TaskStatus;

  @ManyToOne(() => User, (u) => u.tasks, { eager: true, nullable: true })
  assignee: User | null;
}
