import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class ShippingRatesDto {
  @IsNumber() @Min(0) total: number;
  @IsOptional() @IsString() region?: string;
}
