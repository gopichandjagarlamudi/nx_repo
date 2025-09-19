import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, Role } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async seed() {
    const count = await this.repo.count();
    if (count > 0) return;

    const users = [
      { email: 'admin@demo.io', password: 'Admin@123', role: 'ADMIN' as Role },
      { email: 'manager@demo.io', password: 'Manager@123', role: 'MANAGER' as Role },
      { email: 'user@demo.io', password: 'User@123', role: 'USER' as Role },
    ];
    for (const u of users) {
      const passwordHash = await bcrypt.hash(u.password, 10);
      await this.repo.save({ email: u.email, passwordHash, role: u.role });
    }
  }

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }
}
