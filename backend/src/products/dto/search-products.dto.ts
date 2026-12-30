import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min } from 'class-validator';

export const SORTS = ['newest', 'price_asc', 'price_desc'] as const;
export type Sort = (typeof SORTS)[number];

/** Price in ETH, matching the Decimal(10,2) column of the schema. */
const PRICE = /^\d{1,8}(\.\d{1,2})?$/;

/** Query string of GET /api/products */
export class SearchProductsDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  q?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  category?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  sellerId?: number;

  @IsOptional()
  @Matches(PRICE, { message: 'minPrice must be an amount in ETH with at most 2 decimals' })
  minPrice?: string;

  @IsOptional()
  @Matches(PRICE, { message: 'maxPrice must be an amount in ETH with at most 2 decimals' })
  maxPrice?: string;

  @IsOptional()
  @IsIn(SORTS)
  sort: Sort = 'newest';

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(10_000)
  page = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(48)
  pageSize = 12;
}
