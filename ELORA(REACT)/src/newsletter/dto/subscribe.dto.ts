import { IsEmail } from 'class-validator';

export class SubscribeDto {
  @IsEmail({}, { message: 'A valid email is required' }) email: string;
}
