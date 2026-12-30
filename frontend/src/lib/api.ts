/**
 * Server-side API client: used by Server Components during SSR.
 * Calls go through the internal Docker network (never exposed to the browser).
 *
 * The NestJS backend has its own conventions (`name`, `price` in ETH with 2 decimals,
 * `avatarPath`, `createdAt`, validation errors as arrays). This file is the only place
 * that knows them: it maps every response to the types used by the components.
 */
import { parseEth } from '@/components/ui/Price';

const BASE = process.env.BACKEND_INTERNAL_URL ?? 'http://backend:3000';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

/** NestJS errors: `message` is a string, or an array of strings for validation errors. */
function errorMessage(body: unknown, fallback: string): string {
  const message = (body as { message?: unknown } | null)?.message;
  if (Array.isArray(message)) return message.join(', ');
  return typeof message === 'string' ? message : fallback;
}

type RequestOptions = { method?: 'GET' | 'POST'; body?: unknown; token?: string };

async function request<T>(path: string, { method = 'GET', body, token }: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(new URL(`/api${path}`, BASE), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(res.status, errorMessage(body, res.statusText));
  }
  return res.json() as Promise<T>;
}

function get<T>(path: string, params?: Record<string, string | number | undefined>, token?: string): Promise<T> {
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(params ?? {})) if (v !== undefined && v !== '') query.set(k, String(v));
  const qs = query.toString();
  return request<T>(qs ? `${path}?${qs}` : path, { token });
}

/** "0.05" (ETH, from the backend) -> "50000000000000000" (wei, used by <Price>). */
const toWei = (eth: string) => parseEth(eth) ?? '0';

// ---------- Types used by the components ----------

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
  /** Only the products of this seller (user id). */
  sellerId?: number;
  /** Amounts in ETH, at most 2 decimals (backend column: Decimal(10,2)). */
  minPrice?: string;
  maxPrice?: string;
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
  avatarUrl: string | null;
  isOnline: boolean;
  memberSince: string;
};

/** The signed-in user (GET /api/users/me). */
export type CurrentUser = PublicProfile & { email: string; walletAddress: string | null };

// ---------- Raw shapes returned by the NestJS backend ----------

type RawProductSummary = {
  id: number;
  name: string;
  category: string;
  price: string;
  stock: number;
  imageUrl: string | null;
  seller: { id: number; username: string };
};

type RawProductDetail = {
  id: number;
  name: string;
  description: string;
  category: string;
  price: string;
  stock: number;
  createdAt: string;
  images: Array<{ id: number; path: string }>;
  seller: { id: number; username: string; avatarPath: string | null; createdAt: string };
};

type RawPublicProfile = {
  id: number;
  username: string;
  role: Role;
  avatarPath: string | null;
  isOnline: boolean;
  createdAt: string;
};

type RawCurrentUser = RawPublicProfile & { email: string; walletAddress: string | null };

// ---------- Mapping ----------

const mapSummary = (p: RawProductSummary): ProductSummary => ({
  id: p.id,
  title: p.name,
  category: p.category,
  priceWei: toWei(p.price),
  stock: p.stock,
  imageUrl: p.imageUrl,
  seller: p.seller,
});

const mapDetail = (p: RawProductDetail): ProductDetail => ({
  id: p.id,
  title: p.name,
  description: p.description,
  category: p.category,
  priceWei: toWei(p.price),
  stock: p.stock,
  createdAt: p.createdAt,
  images: p.images.map((img) => ({ id: img.id, url: img.path })),
  seller: {
    id: p.seller.id,
    username: p.seller.username,
    avatarUrl: p.seller.avatarPath,
    memberSince: p.seller.createdAt,
  },
});

const mapProfile = (u: RawPublicProfile): PublicProfile => ({
  id: u.id,
  username: u.username,
  role: u.role,
  avatarUrl: u.avatarPath,
  isOnline: u.isOnline,
  memberSince: u.createdAt,
});

export const api = {
  products: async (s: ProductSearch): Promise<Page<ProductSummary>> => {
    const page = await get<Page<RawProductSummary>>('/products', s);
    return { ...page, items: page.items.map(mapSummary) };
  },
  categories: () => get<string[]>('/products/categories'),
  product: async (id: number) => mapDetail(await get<RawProductDetail>(`/products/${id}`)),
  user: async (id: number) => mapProfile(await get<RawPublicProfile>(`/users/${id}`)),

  // ----- Auth (called from server actions only: the token never reaches the browser) -----
  register: (body: { email: string; username: string; password: string }) =>
    request<{ id: number; username: string }>('/auth/register', { method: 'POST', body }),
  login: (body: { email: string; password: string }) =>
    request<{ accessToken: string }>('/auth/login', { method: 'POST', body }),
  me: async (token: string): Promise<CurrentUser> => {
    const u = await request<RawCurrentUser>('/users/me', { token });
    return { ...mapProfile(u), email: u.email, walletAddress: u.walletAddress };
  },
};
