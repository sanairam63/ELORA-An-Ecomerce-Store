import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private readonly userRepo: Repository<User>) {}

  async getProfile(userId: string) {
    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const user = await this.getProfile(userId);
    Object.assign(user, dto);
    return this.userRepo.save(user);
  }

  findByEmail(email: string, withPassword = false) {
    const qb = this.userRepo.createQueryBuilder('u').where('u.email = :email', { email: email.toLowerCase() });
    if (withPassword) qb.addSelect('u.password'); // password column is select:false by default
    return qb.getOne();
  }

  create(data: Partial<User>) {
    return this.userRepo.save(this.userRepo.create(data));
  }
}
