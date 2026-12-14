/**
 * Server-side API client: used by Server Components during SSR.
 * Calls go through the internal Docker network (never exposed to the browser).
 */
const BASE = process.env.BACKEND_INTERNAL_URL ?? 'http://backend:3000';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function get<T>(path: string, params?: Record<string, string | undefined>): Promise<T> {
  const url = new URL(`/api${path}`, BASE);
  for (const [k, v] of Object.entries(params ?? {})) if (v) url.searchParams.set(k, v);

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(res.status, body?.message ?? res.statusText);
  }
  return res.json() as Promise<T>;
}

export type ProductSummary = {
  id: number;
  title: string;
  category: string;
  priceWei: string;
  stock: number;
  imageUrl: string | null;
  seller: { id: number; username: string };
};

export type Page<T> = { items: T[]; total: number; page: number; pageSize: number; totalPages: number };

export type ProductSort = 'newest' | 'price_asc' | 'price_desc';

export type ProductSearch = {
  q?: string;
  category?: string;
  /** Username: only the products of this seller. */
  seller?: string;
  minPriceWei?: string;
  maxPriceWei?: string;
  sort?: ProductSort;
  page?: number;
  pageSize?: number;
};

export type ProductDetail = {
  id: number;
  title: string;
  description: string;
  category: string;
  priceWei: string;
  stock: number;
  createdAt: string;
  images: Array<{ id: number; url: string }>;
  seller: { id: number; username: string; avatarUrl: string | null; memberSince: string };
};

export type Role = 'ADMIN' | 'SELLER' | 'BUYER';

export type PublicProfile = {
  id: number;
  username: string;
  role: Role;
  bio: string | null;
  avatarUrl: string | null;
  walletAddress: string | null;
  memberSince: string;
  productCount: number;
};

export const api = {
  products: (s: ProductSearch) =>
    get<Page<ProductSummary>>('/products', {
      ...s,
      page: s.page ? String(s.page) : undefined,
      pageSize: s.pageSize ? String(s.pageSize) : undefined,
    }),
  categories: () => get<string[]>('/products/categories'),
  product: (id: number) => get<ProductDetail>(`/products/${id}`),
  user: (username: string) => get<PublicProfile>(`/users/${encodeURIComponent(username)}`),
};
