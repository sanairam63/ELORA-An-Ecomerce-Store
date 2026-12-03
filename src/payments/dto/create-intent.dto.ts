import { IsIn, IsOptional } from 'class-validator';

export class CreateIntentDto {
  @IsOptional() @IsIn(['standard', 'express', 'pickup']) shippingMethod?: string;
}
