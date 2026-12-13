import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactMessage } from './entities/contact-message.entity';
import { ContactDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(@InjectRepository(ContactMessage) private readonly repo: Repository<ContactMessage>) {}

  async submit(dto: ContactDto) {
    await this.repo.save(this.repo.create(dto));
    return { success: true, message: 'Message received. We will get back to you soon.' };
  }
}
