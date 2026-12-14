import { badRequest } from '../http';
import { USERNAME } from '../users/users.service';

export const SORTS = ['newest', 'price_asc', 'price_desc'] as const;
export type Sort = (typeof SORTS)[number];

export type ProductQuery = {
  q?: string;
  category?: string;
  /** Username of the seller (profile page). */
  seller?: string;
  minPriceWei?: string;
  maxPriceWei?: string;
  sort: Sort;
  page: number;
  pageSize: number;
};

const WEI = /^\d{1,78}$/;

function int(value: string | undefined, name: string, def: number, min: number, max: number): number {
  if (value === undefined || value === '') return def;
  const n = Number(value);
  if (!Number.isInteger(n) || n < min || n > max) {
    throw badRequest(`${name} must be an integer between ${min} and ${max}`);
  }
  return n;
}

function text(value: string | undefined, name: string, maxLen: number): string | undefined {
  const v = value?.trim();
  if (!v) return undefined;
  if (v.length > maxLen) throw badRequest(`${name} is too long (max ${maxLen})`);
  return v;
}

function wei(value: string | undefined, name: string): string | undefined {
  if (value === undefined || value === '') return undefined;
  if (!WEI.test(value)) throw badRequest(`${name} must be a positive integer amount in wei`);
  return value;
}

/** Validates and normalises the query string of GET /api/products. */
export function parseProductQuery(raw: Record<string, string | undefined>): ProductQuery {
  const sort = (raw.sort || 'newest') as Sort;
  if (!SORTS.includes(sort)) throw badRequest(`sort must be one of: ${SORTS.join(', ')}`);

  const query: ProductQuery = {
    q: text(raw.q, 'q', 100),
    category: text(raw.category, 'category', 50),
    seller: text(raw.seller, 'seller', 30),
    minPriceWei: wei(raw.minPriceWei, 'minPriceWei'),
    maxPriceWei: wei(raw.maxPriceWei, 'maxPriceWei'),
    sort,
    page: int(raw.page, 'page', 1, 1, 10_000),
    pageSize: int(raw.pageSize, 'pageSize', 12, 1, 48),
  };

  if (query.seller && !USERNAME.test(query.seller)) throw badRequest('seller must be a valid username');
  if (query.minPriceWei && query.maxPriceWei && BigInt(query.minPriceWei) > BigInt(query.maxPriceWei)) {
    throw badRequest('minPriceWei must be lower than maxPriceWei');
  }
  return query;
}
