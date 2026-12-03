import { Type } from 'class-transformer';
import { IsDefined, IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';

export class ShippingAddressDto {
  @IsString() @IsNotEmpty() firstName: string;
  @IsString() @IsNotEmpty() lastName: string;
  @IsEmail() email: string;
  @IsString() @IsNotEmpty() phone: string;
  @IsString() @IsNotEmpty() address: string;
  @IsOptional() @IsString() address2?: string;
  @IsString() @IsNotEmpty() city: string;
  @IsString() @IsNotEmpty() postal: string;
  @IsString() @IsNotEmpty() province: string;
  @IsString() @IsNotEmpty() country: string;
}

export class CheckoutDto {
  @IsDefined({ message: 'shippingAddress is required' }) @ValidateNested() @Type(() => ShippingAddressDto) shippingAddress: ShippingAddressDto;
  @IsOptional() @IsIn(['standard', 'express', 'pickup']) shippingMethod?: string;
  @IsIn(['card', 'cod', 'jazzcash', 'paypal']) paymentMethod: string;
}
