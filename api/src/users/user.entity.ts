import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Task } from '../tasks/task.entity';

export type Role = 'ADMIN' | 'MANAGER' | 'USER';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column({ type: 'text' })
  role: Role;

  @OneToMany(() => Task, (t) => t.assignee)
  tasks: Task[];
}
