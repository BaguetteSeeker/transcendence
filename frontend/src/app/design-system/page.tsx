import type { ReactNode } from 'react';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  EmptyState,
  Icon,
  OrderStatusBadge,
  Pagination,
  Price,
  Skeleton,
  Spinner,
  iconNames,
} from '@/components/ui';
import { InteractiveDemo } from './InteractiveDemo';
import { ProductGallery } from '@/components/ProductGallery';
import { ProductGridSkeleton } from '@/components/PageSkeletons';
import { UserMenuDemo } from './UserMenuDemo';
import { api } from '@/lib/api';
import type { MenuUser } from '@/components/UserMenu';
import { HeaderAvatar } from '@/components/HeaderAvatar';
import { WalletBalance } from '@/components/WalletBalance';

export const metadata = { title: 'Design system' };

// Reads the demo seller from the API so the demo links point to a real profile.
export const dynamic = 'force-dynamic';

async function demoUser(): Promise<MenuUser | null> {
  try {
    const { items } = await api.products({ pageSize: 1 });
    const seller = items[0]?.seller;
    return seller ? { id: seller.id, username: seller.username, avatarUrl: null } : null;
  } catch {
    return null;
  }
}

const palettes: Array<{ name: string; shades: Array<[string, string]> }> = [
  { name: 'brand', shades: [['50', 'bg-brand-50'], ['100', 'bg-brand-100'], ['300', 'bg-brand-300'], ['500', 'bg-brand-500'], ['600', 'bg-brand-600'], ['700', 'bg-brand-700'], ['900', 'bg-brand-900']] },
  { name: 'accent', shades: [['50', 'bg-accent-50'], ['100', 'bg-accent-100'], ['300', 'bg-accent-300'], ['500', 'bg-accent-500'], ['700', 'bg-accent-700']] },
  { name: 'ink', shades: [['50', 'bg-ink-50'], ['100', 'bg-ink-100'], ['200', 'bg-ink-200'], ['400', 'bg-ink-400'], ['600', 'bg-ink-600'], ['800', 'bg-ink-800'], ['900', 'bg-ink-900']] },
  { name: 'status', shades: [['success', 'bg-success-500'], ['warning', 'bg-warning-500'], ['danger', 'bg-danger-500']] },
];

// Generated placeholder photos (no network request needed for the demo)
const demoPhoto = (bg: string, label: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${bg}"/><text x="200" y="165" font-family="sans-serif" font-size="40" fill="white" text-anchor="middle">${label}</text></svg>`,
  )}`;
const demoPhotos = [
  { id: 1, url: demoPhoto('#4f46e5', 'Front') },
  { id: 2, url: demoPhoto('#0f766e', 'Side') },
  { id: 3, url: demoPhoto('#b45309', 'Back') },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4 border-t border-ink-200 pt-8">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default async function DesignSystemPage() {
  const user = await demoUser();

  return (
    <div className="space-y-10 pb-16">
      <header className="space-y-2">
        <h1>Design system</h1>
        <p className="text-lead text-ink-600">
          Tokens and reusable components used across the marketplace. Source: <code className="font-mono text-body">src/components/ui</code>.
        </p>
      </header>

      <Section title="Colors">
        <div className="space-y-4">
          {palettes.map((p) => (
            <div key={p.name}>
              <p className="mb-2 text-caption font-semibold uppercase tracking-wide text-ink-500">{p.name}</p>
              <div className="flex flex-wrap gap-2">
                {p.shades.map(([label, cls]) => (
                  <div key={label} className="w-20">
                    <div className={`h-12 rounded-control border border-ink-200 ${cls}`} />
                    <p className="mt-1 text-caption text-ink-600">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Typography">
        <div className="space-y-2">
          <p className="text-display font-bold tracking-tight">Display 48</p>
          <p className="text-h1 font-bold">Heading 1 · 36</p>
          <p className="text-h2 font-semibold">Heading 2 · 24</p>
          <p className="text-h3 font-semibold">Heading 3 · 20</p>
          <p className="text-lead">Lead · 18 — introduction paragraphs.</p>
          <p className="text-body">Body · 15 — default text of the application.</p>
          <p className="text-caption text-ink-500">Caption · 12 — labels, metadata.</p>
          <p className="font-mono text-body">Mono · 0x5FbDB2315678afecb367f032d93F642f64180aa3</p>
        </div>
      </Section>

      <Section title={`Icons (${iconNames.length})`}>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-8">
          {iconNames.map((name) => (
            <div key={name} className="flex flex-col items-center gap-2 rounded-control border border-ink-200 p-3 text-ink-700">
              <Icon name={name} size={24} />
              <span className="text-caption text-ink-500">{name}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button icon="cart">Add to cart</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </Section>

      <Section title="Form controls & modal">
        <InteractiveDemo />
      </Section>

      <Section title="Badges">
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge tone="brand">Brand</Badge>
          <Badge tone="accent">New</Badge>
          <Badge tone="success">In stock</Badge>
          <Badge tone="warning">Low stock</Badge>
          <Badge tone="danger">Sold out</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          {['PENDING_PAYMENT', 'PAID', 'SHIPPED', 'DELIVERED', 'REFUNDED', 'CANCELLED'].map((s) => (
            <OrderStatusBadge key={s} status={s} />
          ))}
        </div>
      </Section>

      <Section title="Avatars">
        <div className="flex items-center gap-4">
          <Avatar name="Alice Martin" size="sm" online />
          <Avatar name="Bob Durand" online={false} />
          <Avatar name="Chloé" size="lg" online />
          <Avatar name="No status" />
        </div>
      </Section>

      <Section title="Price">
        <div className="flex flex-wrap items-baseline gap-6">
          <Price wei="1500000000000000000" size="lg" />
          <Price wei="25000000000000000" />
          <Price wei="123456789000000" size="sm" />
        </div>
      </Section>

      <Section title="Cards">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card interactive>
            <div className="flex aspect-[4/3] items-center justify-center bg-ink-100 text-ink-400">
              <Icon name="image" size={40} />
            </div>
            <CardBody className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-semibold">Vintage camera</p>
                <Badge tone="success">In stock</Badge>
              </div>
              <Price wei="80000000000000000" />
            </CardBody>
          </Card>
          <Card>
            <CardHeader><h3>Order #1042</h3></CardHeader>
            <CardBody className="space-y-2">
              <OrderStatusBadge status="PAID" />
              <p className="text-body text-ink-600">Funds are held in escrow until you confirm delivery.</p>
            </CardBody>
            <CardFooter>
              <Button size="sm" icon="check">Confirm delivery</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardBody className="space-y-3">
              <Skeleton className="aspect-[4/3] w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/3" />
            </CardBody>
          </Card>
        </div>
      </Section>

      <Section title="Product gallery">
        <div className="grid gap-6 sm:grid-cols-2">
          <ProductGallery images={demoPhotos} title="Vintage camera" />
          <ProductGallery images={[]} title="No photo" />
        </div>
      </Section>

      <Section title="Header: profile picture & wallet balance">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-caption font-semibold uppercase tracking-wide text-ink-500">Signed in, wallet connected</p>
            <div className="flex items-center justify-between rounded-card border border-ink-200 p-3">
              <HeaderAvatar user={user} />
              <WalletBalance balanceWei="1234567800000000000" />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-caption font-semibold uppercase tracking-wide text-ink-500">Signed out, no wallet</p>
            <div className="flex items-center justify-between rounded-card border border-ink-200 p-3">
              <HeaderAvatar user={null} />
              <WalletBalance balanceWei={null} />
            </div>
          </div>
        </div>
      </Section>

      <Section title="User menu">
        <p className="text-body text-ink-600">Header account menu. Keyboard: Enter or ↓ to open, ↑ ↓ Home End to move, Escape to close.</p>
        {user ? <UserMenuDemo user={user} /> : <p className="text-body text-ink-500">Start the backend to see the menu with the demo account.</p>}
      </Section>

      <Section title="Loading skeletons">
        <ProductGridSkeleton count={3} />
      </Section>

      <Section title="Alerts">
        <div className="grid gap-3">
          <Alert title="Test network only">Payments use test ETH. No real money is involved.</Alert>
          <Alert tone="success" title="Payment confirmed" />
          <Alert tone="warning" title="Wallet not connected">Connect your wallet to buy this product.</Alert>
          <Alert tone="danger" title="Transaction failed">The transaction was rejected.</Alert>
        </div>
      </Section>

      <Section title="Feedback">
        <div className="flex items-center gap-6 text-brand-600">
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" />
        </div>
        <EmptyState
          icon="search"
          title="No products found"
          description="Try another search or remove some filters."
          action={<Button variant="secondary">Clear filters</Button>}
        />
      </Section>

      <Section title="Pagination">
        <Pagination page={6} totalPages={20} hrefFor={(p) => `/design-system?page=${p}`} />
      </Section>
    </div>
  );
}
