import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { SearchProductsDto, Sort } from './dto/search-products.dto';

const orderBy: Record<Sort, Prisma.ProductOrderByWithRelationInput[]> = {
  newest: [{ createdAt: 'desc' }, { id: 'desc' }],
  price_asc: [{ price: 'asc' }, { id: 'asc' }],
  price_desc: [{ price: 'desc' }, { id: 'desc' }],
};

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  /** Search, filters, sort and pagination for the storefront and the profile pages. */
  async search(query: SearchProductsDto) {
    const { q, category, sellerId, minPrice, maxPrice, sort, page, pageSize } = query;
    if (minPrice && maxPrice && new Prisma.Decimal(minPrice).gt(maxPrice)) {
      throw new BadRequestException('minPrice must be lower than maxPrice');
    }

    const price: Prisma.DecimalFilter = {};
    if (minPrice) price.gte = new Prisma.Decimal(minPrice);
    if (maxPrice) price.lte = new Prisma.Decimal(maxPrice);

    const where: Prisma.ProductWhereInput = {
      ...(q && {
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
        ],
      }),
      ...(category && { category }),
      ...(sellerId && { sellerId }),
      ...(Object.keys(price).length > 0 && { price }),
    };

    const [total, products] = await this.prisma.$transaction([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        orderBy: orderBy[sort],
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: {
          seller: { select: { id: true, username: true } },
          images: { orderBy: { position: 'asc' }, take: 1 },
        },
      }),
    ]);

    return {
      items: products.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        price: p.price.toFixed(2),
        stock: p.stock,
        imageUrl: p.images[0]?.path ?? null,
        seller: p.seller,
      })),
      total,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    };
  }

  async categories(): Promise<string[]> {
    const rows = await this.prisma.product.findMany({
      distinct: ['category'],
      select: { category: true },
      orderBy: { category: 'asc' },
    });
    return rows.map((r) => r.category);
  }

  async findOne(id: number) {
    // Ids are Postgres INT4: anything larger would crash the query instead of a clean 404.
    if (id > 2_147_483_647) throw new NotFoundException('Produit introuvable');
    const p = await this.prisma.product.findUnique({
      where: { id },
      include: {
        seller: { select: { id: true, username: true, avatarPath: true, createdAt: true } },
        images: { orderBy: { position: 'asc' } },
      },
    });
    if (!p) throw new NotFoundException('Produit introuvable');

    return {
      id: p.id,
      name: p.name,
      description: p.description,
      category: p.category,
      price: p.price.toFixed(2),
      stock: p.stock,
      createdAt: p.createdAt,
      images: p.images.map((img) => ({ id: img.id, path: img.path })),
      seller: {
        id: p.seller.id,
        username: p.seller.username,
        avatarPath: p.seller.avatarPath ?? '/api/public/default-avatar.svg',
        createdAt: p.seller.createdAt,
      },
    };
  }
}
