import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subscriber } from './entities/subscriber.entity';

@Injectable()
export class NewsletterService {
  constructor(@InjectRepository(Subscriber) private readonly repo: Repository<Subscriber>) {}

  async subscribe(email: string) {
    email = email.toLowerCase();
    if (await this.repo.findOneBy({ email })) throw new ConflictException('Already subscribed');
    await this.repo.save(this.repo.create({ email }));
    return { success: true, message: 'Thanks for subscribing to ELORA!' };
  }
}
