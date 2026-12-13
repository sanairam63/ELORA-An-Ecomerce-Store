import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { BlacklistedToken } from './entities/blacklisted-token.entity';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    @InjectRepository(BlacklistedToken) private readonly blacklistRepo: Repository<BlacklistedToken>,
  ) {}

  async signup(dto: SignupDto) {
    if (dto.confirmPassword !== undefined && dto.password !== dto.confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }
    if (await this.usersService.findByEmail(dto.email)) throw new ConflictException('Email already registered');

    const hashed = await bcrypt.hash(dto.password, 12);
    const user = await this.usersService.create({
      fullName: dto.fullName, email: dto.email.toLowerCase(), password: hashed, newsletter: !!dto.newsletter,
    });
    const { password, ...data } = user;
    return { success: true, token: this.signToken(user.id), data };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email, true);
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { password, ...data } = user;
    return { success: true, token: this.signToken(user.id), data };
  }

  async logout(token: string, exp: number) {
    await this.blacklistRepo.delete({ expiresAt: LessThan(new Date()) }); // clean up expired rows
    await this.blacklistRepo.save({ token, expiresAt: new Date(exp * 1000) });
    return { success: true, message: 'Logged out' };
  }

  // used by JwtAuthGuard
  async verifyToken(token: string): Promise<{ id: string; exp: number }> {
    if (await this.blacklistRepo.findOneBy({ token })) throw new UnauthorizedException('Token has been logged out');
    try {
      return await this.jwtService.verifyAsync(token);
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  private signToken(id: string) {
    return this.jwtService.sign({ id });
  }
}
