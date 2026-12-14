import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { api, ApiError, type Page, type ProductSummary, type PublicProfile, type Role } from '@/lib/api';
import { Alert, Avatar, Badge, Card, CardBody, EmptyState, Icon, Pagination } from '@/components/ui';
import { ProductCard } from '@/components/ProductCard';

// Rendered on the server at each request (SSR).
export const dynamic = 'force-dynamic';

type Props = {
  params: { username: string };
  searchParams: Record<string, string | string[] | undefined>;
};

const roleBadge: Record<Role, { label: string; tone: 'brand' | 'accent' | 'neutral' }> = {
  ADMIN: { label: 'Admin', tone: 'accent' },
  SELLER: { label: 'Seller', tone: 'brand' },
  BUYER: { label: 'Buyer', tone: 'neutral' },
};

/** Loads the profile, or shows the 404 page if it does not exist. */
async function loadProfile(username: string): Promise<PublicProfile> {
  try {
    return await api.user(username);
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 400)) notFound();
    throw err;
  }
}

const shortAddress = (a: string) => `${a.slice(0, 6)}…${a.slice(-4)}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${decodeURIComponent(params.username)} – Transcendence` };
}

export default async function ProfilePage({ params, searchParams }: Props) {
  const username = decodeURIComponent(params.username);
  const profile = await loadProfile(username);

  const rawPage = Array.isArray(searchParams.page) ? searchParams.page[0] : searchParams.page;
  const pageNum = Math.max(1, Math.min(10_000, Number.parseInt(rawPage ?? '1', 10) || 1));

  let products: Page<ProductSummary> | null = null;
  let loadError = false;
  try {
    products = await api.products({ seller: profile.username, page: pageNum });
  } catch {
    loadError = true;
  }

  const role = roleBadge[profile.role];
  const memberSince = new Date(profile.memberSince).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const hrefFor = (p: number) => (p > 1 ? `/users/${profile.username}?page=${p}` : `/users/${profile.username}`);

  return (
    <div className="space-y-8">
      <Card>
        <CardBody className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <Avatar name={profile.username} src={profile.avatarUrl} size="xl" />
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="break-all text-h1">{profile.username}</h1>
              <Badge tone={role.tone}>{role.label}</Badge>
            </div>

            <dl className="flex flex-wrap gap-x-6 gap-y-2 text-body text-ink-600">
              <div className="flex items-center gap-1.5">
                <Icon name="user" size={16} />
                <dt className="sr-only">Member since</dt>
                <dd>Member since {memberSince}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <Icon name="package" size={16} />
                <dt className="sr-only">Products</dt>
                <dd>
                  {profile.productCount} {profile.productCount === 1 ? 'product' : 'products'} listed
                </dd>
              </div>
              {profile.walletAddress && (
                <div className="flex items-center gap-1.5">
                  <Icon name="wallet" size={16} />
                  <dt className="sr-only">Wallet</dt>
                  <dd className="font-mono" title={profile.walletAddress}>
                    {shortAddress(profile.walletAddress)}
                  </dd>
                </div>
              )}
            </dl>

            {profile.bio ? (
              <p className="max-w-prose whitespace-pre-line text-body text-ink-800">{profile.bio}</p>
            ) : (
              <p className="text-body italic text-ink-500">This user has not written a bio yet.</p>
            )}
          </div>
        </CardBody>
      </Card>

      <section aria-labelledby="products-title" className="space-y-6">
        <h2 id="products-title">Products for sale</h2>

        {loadError && (
          <Alert tone="danger" title="Could not load products">
            The catalogue is unavailable right now. Please try again later.
          </Alert>
        )}

        {products && products.items.length === 0 && (
          <EmptyState icon="package" title="No products for sale" description={`${profile.username} is not selling anything right now.`} />
        )}

        {products && products.items.length > 0 && (
          <>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.items.map((p) => (
                <li key={p.id} className="flex">
                  <div className="w-full">
                    <ProductCard product={p} showSeller={false} />
                  </div>
                </li>
              ))}
            </ul>
            <Pagination page={products.page} totalPages={products.totalPages} hrefFor={hrefFor} className="justify-center" />
          </>
        )}
      </section>
    </div>
  );
}
