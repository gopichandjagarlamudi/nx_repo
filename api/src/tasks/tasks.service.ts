import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private repo: Repository<Task>,
    private users: UsersService
  ) {}

  async listFor(user: { userId: number; role: string }) {
    if (user.role === 'ADMIN' || user.role === 'MANAGER') {
      return this.repo.find({ order: { id: 'DESC' } });
    }
    // USER only: tasks assigned to them
    return this.repo.find({ where: { assignee: { id: user.userId } }, order: { id: 'DESC' } });
  }

  async create(dto: any, actor: { role: string }) {
    if (!(actor.role === 'ADMIN' || actor.role === 'MANAGER')) {
      throw new ForbiddenException('Insufficient role');
    }
    const task = this.repo.create({
      title: dto.title,
      description: dto.description ?? null,
      status: dto.status ?? 'OPEN',
    });
    if (dto.assigneeId) {
      const u = await this.users.findById(dto.assigneeId);
      if (u) (task as any).assignee = u;
    }
    return this.repo.save(task);
  }

  async update(id: number, dto: any, actor: { userId: number; role: string }) {
    const task = await this.repo.findOne({ where: { id } });
    if (!task) throw new NotFoundException('Task not found');

    const isOwner = task.assignee?.id === actor.userId;
    const isManagerOrAdmin = actor.role === 'ADMIN' || actor.role === 'MANAGER';

    if (!(isManagerOrAdmin || isOwner)) {
      throw new ForbiddenException('Insufficient permissions');
    }

    if (dto.title !== undefined) task.title = dto.title;
    if (dto.description !== undefined) task.description = dto.description;
    if (dto.status !== undefined) task.status = dto.status;
    if (dto.assigneeId !== undefined) {
      if (!isManagerOrAdmin) throw new ForbiddenException('Only manager/admin can reassign');
      const u = await this.users.findById(dto.assigneeId);
      (task as any).assignee = u ?? null;
    }
    return this.repo.save(task);
  }

  async delete(id: number, actor: { role: string }) {
    if (actor.role !== 'ADMIN') throw new ForbiddenException('Only admin can delete');
    await this.repo.delete(id);
    return { deleted: true };
  }
}
