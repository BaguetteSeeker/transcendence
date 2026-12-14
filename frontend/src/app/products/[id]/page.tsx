import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { api, ApiError, type ProductDetail, type ProductSummary } from '@/lib/api';
import { Alert, Avatar, Badge, Button, Card, CardBody, Icon, Price } from '@/components/ui';
import { ProductCard } from '@/components/ProductCard';
import { ProductGallery } from '@/components/ProductGallery';

// Rendered on the server at each request (SSR): good for SEO, always fresh stock.
export const dynamic = 'force-dynamic';

type Props = { params: { id: string } };

/** Loads the product once per request (shared by generateMetadata and the page), or shows the 404 page. */
const loadProduct = cache(async (rawId: string): Promise<ProductDetail> => {
  if (!/^\d{1,10}$/.test(rawId)) notFound();
  try {
    return await api.product(Number(rawId));
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 400)) notFound();
    throw err;
  }
});

const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleDateString('en-US', opts);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await loadProduct(params.id);
  return { title: `${product.title} – Transcendence`, description: product.description.slice(0, 160) };
}

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <Badge tone="danger">Sold out</Badge>;
  if (stock <= 2) return <Badge tone="warning">Only {stock} left</Badge>;
  return <Badge tone="success">In stock</Badge>;
}

export default async function ProductPage({ params }: Props) {
  const product = await loadProduct(params.id);

  // "More from this seller": optional, the page still works if it fails.
  let more: ProductSummary[] = [];
  try {
    const res = await api.products({ seller: product.seller.username, pageSize: 5 });
    more = res.items.filter((p) => p.id !== product.id).slice(0, 4);
  } catch {
    more = [];
  }

  const soldOut = product.stock === 0;

  return (
    <div className="space-y-10">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-caption text-ink-500">
          <li>
            <Link href="/" className="hover:text-brand-700 hover:underline">All products</Link>
          </li>
          <li aria-hidden><Icon name="chevron-right" size={14} /></li>
          <li>
            <Link href={`/?category=${encodeURIComponent(product.category)}`} className="hover:text-brand-700 hover:underline">
              {product.category}
            </Link>
          </li>
          <li aria-hidden><Icon name="chevron-right" size={14} /></li>
          <li aria-current="page" className="truncate text-ink-700">{product.title}</li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <ProductGallery images={product.images} title={product.title} />

        <div className="space-y-6">
          <div className="space-y-3">
            <Badge>{product.category}</Badge>
            <h1 className="break-words text-h1">{product.title}</h1>
            <div className="flex flex-wrap items-center gap-3">
              <Price wei={product.priceWei} size="lg" />
              <StockBadge stock={product.stock} />
            </div>
            <p className="text-caption text-ink-500">
              Listed on {formatDate(product.createdAt, { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          <Card>
            <CardBody className="space-y-3">
              <Button size="lg" icon="wallet" fullWidth disabled aria-describedby="buy-help">
                {soldOut ? 'Sold out' : 'Buy with wallet'}
              </Button>
              <p id="buy-help" className="text-caption text-ink-500">
                {soldOut
                  ? 'This product is no longer available.'
                  : 'Sign-in and wallet payments are coming soon.'}
              </p>
            </CardBody>
          </Card>

          <Alert title="Escrow payment">
            Your payment is locked in a smart contract and only released to the seller once you confirm delivery.
            Test network only: no real money is involved.
          </Alert>

          <Card>
            <CardBody className="flex items-center gap-4">
              <Avatar name={product.seller.username} src={product.seller.avatarUrl} size="lg" />
              <div className="min-w-0">
                <p className="text-caption text-ink-500">Sold by</p>
                <Link
                  href={`/users/${product.seller.username}`}
                  className="break-all text-h3 font-semibold text-ink-900 hover:text-brand-700 hover:underline"
                >
                  {product.seller.username}
                </Link>
                <p className="text-caption text-ink-500">
                  Member since {formatDate(product.seller.memberSince, { month: 'long', year: 'numeric' })}
                </p>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <section aria-labelledby="description-title" className="max-w-prose space-y-3">
        <h2 id="description-title">Description</h2>
        <p className="whitespace-pre-line break-words text-body text-ink-800">{product.description}</p>
      </section>

      {more.length > 0 && (
        <section aria-labelledby="more-title" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="more-title">More from {product.seller.username}</h2>
            <Link href={`/users/${product.seller.username}`} className="text-body font-medium text-brand-700 hover:underline">
              See all
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((p) => (
              <li key={p.id} className="flex">
                <div className="w-full">
                  <ProductCard product={p} showSeller={false} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
