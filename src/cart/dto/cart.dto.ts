import { IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class AddCartItemDto {
  @IsUUID() productId: string;
  @IsOptional() @IsInt() @Min(1) quantity?: number;
}

export class UpdateCartItemDto {
  @IsInt() @Min(1) quantity: number;
}

export class ApplyCouponDto {
  @IsString() @IsNotEmpty() code: string;
}
