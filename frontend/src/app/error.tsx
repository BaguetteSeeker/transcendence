'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { startTransition, useEffect, useRef } from 'react';
import { Button, Icon } from '@/components/ui';

type ErrorPageProps = { error: Error & { digest?: string }; reset: () => void };

/** Shown instead of a page when its rendering fails (e.g. the API is down). */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const router = useRouter();

  // Move focus to the message so keyboard and screen-reader users notice the change.
  useEffect(() => {
    document.title = 'Error – Transcendence';
    headingRef.current?.focus();
  }, []);

  // Server Component errors need a new server render: refresh, then reset the boundary.
  const retry = () =>
    startTransition(() => {
      router.refresh();
      reset();
    });

  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
      <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-danger-50 text-danger-700">
        <Icon name="alert" size={24} />
      </span>
      <h1 ref={headingRef} tabIndex={-1} className="text-h2 outline-none">
        Something went wrong
      </h1>
      <p className="mt-2 text-body text-ink-600">
        This page could not be loaded. The service may be temporarily unavailable, please try again.
      </p>
      {error.digest && <p className="mt-2 font-mono text-caption text-ink-400">Error reference: {error.digest}</p>}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button icon="chevron-left" variant="secondary" onClick={() => history.back()}>
          Go back
        </Button>
        <Button onClick={retry}>Try again</Button>
      </div>
      <Link href="/" className="mt-4 text-body font-medium text-brand-700 hover:underline">
        Back to the storefront
      </Link>
    </div>
  );
}
