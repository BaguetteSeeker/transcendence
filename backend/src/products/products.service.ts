import { Prisma } from '@prisma/client';
import { notFound } from '../http';
import { prisma } from '../prisma';
import type { ProductQuery } from './products.query';

const orderBy: Record<ProductQuery['sort'], Prisma.ProductOrderByWithRelationInput[]> = {
  newest: [{ createdAt: 'desc' }, { id: 'desc' }],
  price_asc: [{ priceWei: 'asc' }, { id: 'asc' }],
  price_desc: [{ priceWei: 'desc' }, { id: 'desc' }],
};

export async function searchProducts(query: ProductQuery) {
  const priceWei: Prisma.DecimalFilter = {};
  if (query.minPriceWei) priceWei.gte = new Prisma.Decimal(query.minPriceWei);
  if (query.maxPriceWei) priceWei.lte = new Prisma.Decimal(query.maxPriceWei);

  const where: Prisma.ProductWhereInput = {
    ...(query.q && {
      OR: [
        { title: { contains: query.q, mode: 'insensitive' } },
        { description: { contains: query.q, mode: 'insensitive' } },
      ],
    }),
    ...(query.category && { category: query.category }),
    ...(query.seller && { seller: { username: query.seller } }),
    ...(Object.keys(priceWei).length > 0 && { priceWei }),
  };

  const [total, products] = await prisma.$transaction([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      orderBy: orderBy[query.sort],
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
      include: {
        seller: { select: { id: true, username: true } },
        images: { orderBy: { position: 'asc' }, take: 1 },
      },
    }),
  ]);

  return {
    items: products.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      priceWei: p.priceWei.toFixed(), // string: wei amounts do not fit in a JS number
      stock: p.stock,
      imageUrl: p.images[0] ? `/api/uploads/${p.images[0].path}` : null,
      seller: p.seller,
    })),
    total,
    page: query.page,
    pageSize: query.pageSize,
    totalPages: Math.max(1, Math.ceil(total / query.pageSize)),
  };
}

/** Full product for the product page. */
export async function findProduct(id: number) {
  // Ids are Postgres INT4: anything outside would crash the query instead of a clean 404.
  if (id < 1 || id > 2_147_483_647) throw notFound('Product not found');
  const p = await prisma.product.findUnique({
    where: { id },
    include: {
      seller: { select: { id: true, username: true, avatarPath: true, createdAt: true } },
      images: { orderBy: { position: 'asc' } },
    },
  });
  if (!p) throw notFound('Product not found');

  return {
    id: p.id,
    title: p.title,
    description: p.description,
    category: p.category,
    priceWei: p.priceWei.toFixed(),
    stock: p.stock,
    createdAt: p.createdAt.toISOString(),
    images: p.images.map((img) => ({ id: img.id, url: `/api/uploads/${img.path}` })),
    seller: {
      id: p.seller.id,
      username: p.seller.username,
      avatarUrl: p.seller.avatarPath ? `/api/uploads/${p.seller.avatarPath}` : null,
      memberSince: p.seller.createdAt.toISOString(),
    },
  };
}

export async function listCategories(): Promise<string[]> {
  const rows = await prisma.product.findMany({
    distinct: ['category'],
    select: { category: true },
    orderBy: { category: 'asc' },
  });
  return rows.map((r) => r.category);
}
