import { Card, CardBody, Skeleton } from '@/components/ui';

/** Announced once to screen readers; the skeletons themselves are aria-hidden. */
function LoadingStatus({ label }: { label: string }) {
  return (
    <p role="status" className="sr-only">
      {label}
    </p>
  );
}

export function ProductCardSkeleton() {
  return (
    <Card>
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <CardBody className="space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/3" />
        <div className="flex justify-between pt-2">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </CardBody>
    </Card>
  );
}

export function ProductGridSkeleton({ count = 6, className }: { count?: number; className?: string }) {
  return (
    <div className={className ?? 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3'}>
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function StorefrontSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <LoadingStatus label="Loading products…" />
      <div className="space-y-4">
        <Skeleton className="h-10 w-full lg:h-6 lg:w-24" />
        <div className="hidden space-y-4 lg:block">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
      <div className="space-y-6">
        <div className="flex justify-between">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-5 w-24" />
        </div>
        <ProductGridSkeleton />
      </div>
    </div>
  );
}

export function ProductPageSkeleton() {
  return (
    <div className="space-y-10">
      <LoadingStatus label="Loading product…" />
      <Skeleton className="h-4 w-64" />
      <div className="grid gap-8 lg:grid-cols-2">
        <Skeleton className="aspect-[4/3] w-full rounded-card" />
        <div className="space-y-4">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-28 w-full rounded-card" />
          <Skeleton className="h-24 w-full rounded-card" />
        </div>
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="space-y-8">
      <LoadingStatus label="Loading profile…" />
      <Card>
        <CardBody className="flex flex-col gap-6 sm:flex-row">
          <Skeleton className="h-24 w-24 rounded-full" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-10 w-56" />
            <Skeleton className="h-4 w-72 max-w-full" />
            <Skeleton className="h-4 w-full max-w-prose" />
          </div>
        </CardBody>
      </Card>
      <Skeleton className="h-8 w-48" />
      <ProductGridSkeleton count={4} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" />
    </div>
  );
}
