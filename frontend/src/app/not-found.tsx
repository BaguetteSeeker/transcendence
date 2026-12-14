import Link from 'next/link';
import { EmptyState } from '@/components/ui';

export default function NotFound() {
  return (
    <EmptyState
      icon="search"
      title="Page not found"
      description="The page you are looking for does not exist or has been removed."
      action={
        <Link href="/" className="font-medium text-brand-700 underline-offset-2 hover:underline">
          Back to the storefront
        </Link>
      }
    />
  );
}
