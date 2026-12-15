import { StorefrontSkeleton } from '@/components/PageSkeletons';

// Shown instantly while the storefront is rendered on the server.
export default function Loading() {
  return <StorefrontSkeleton />;
}
