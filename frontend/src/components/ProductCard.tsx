import Link from 'next/link';
import type { ProductSummary } from '@/lib/api';
import { Badge, Card, CardBody, Icon, Price } from '@/components/ui';

type ProductCardProps = {
  product: ProductSummary;
  /** Hide the seller line (e.g. on the seller's own profile). */
  showSeller?: boolean;
};

export function ProductCard({ product, showSeller = true }: ProductCardProps) {
  return (
    <Card interactive className="group relative flex flex-col">
      <div className="flex aspect-[4/3] items-center justify-center bg-ink-100 text-ink-400">
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.imageUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <Icon name="image" size={40} />
        )}
      </div>
      <CardBody className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-body font-semibold leading-snug text-ink-900">
            {/* The link covers the whole card (::after) but stays a single, well-named tab stop */}
            <Link href={`/products/${product.id}`} className="after:absolute after:inset-0 group-hover:text-brand-700">
              {product.title}
            </Link>
          </h2>
          <Badge className="shrink-0">{product.category}</Badge>
        </div>
        {showSeller && (
          <p className="text-caption text-ink-500">
            by{' '}
            {/* relative z-10: stays clickable above the card-wide product link */}
            <Link href={`/users/${product.seller.username}`} className="relative z-10 font-medium text-ink-700 underline-offset-2 hover:text-brand-700 hover:underline">
              {product.seller.username}
            </Link>
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-2">
          <Price wei={product.priceWei} />
          {product.stock <= 2 ? (
            <Badge tone="warning">Only {product.stock} left</Badge>
          ) : (
            <Badge tone="success">In stock</Badge>
          )}
        </div>
      </CardBody>
    </Card>
  );
}
