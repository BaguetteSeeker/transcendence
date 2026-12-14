'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui';

function SearchForm({ defaultValue }: { defaultValue?: string }) {
  return (
    <form action="/" method="get" role="search" className="w-full max-w-md">
      <Input
        key={defaultValue}
        type="search"
        name="q"
        label="Search products"
        hideLabel
        icon="search"
        placeholder="Search products…"
        defaultValue={defaultValue}
        maxLength={100}
      />
    </form>
  );
}

function SearchFormWithParams() {
  const q = useSearchParams().get('q') ?? undefined;
  return <SearchForm defaultValue={q} />;
}

/** Header search bar: a plain GET form to the storefront, works without JavaScript. */
export function SearchBar() {
  return (
    <Suspense fallback={<SearchForm />}>
      <SearchFormWithParams />
    </Suspense>
  );
}
