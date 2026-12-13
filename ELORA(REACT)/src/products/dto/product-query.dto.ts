import { IsIn, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class ProductQueryDto {
  @IsOptional() @IsString() category?: string;      // e.g. "serums,moisturizers"
  @IsOptional() @IsString() skinConcern?: string;   // e.g. "hydration"
  @IsOptional() @IsNumber() @Min(0) minPrice?: number;
  @IsOptional() @IsNumber() @Min(0) maxPrice?: number;
  @IsOptional() @IsIn(['price_asc', 'price_desc', 'newest']) sort?: string;
  @IsOptional() @IsNumber() @Min(1) page?: number = 1;
  @IsOptional() @IsNumber() @Min(1) @Max(50) limit?: number = 12;
}
