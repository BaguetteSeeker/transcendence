import Link from 'next/link';
import { Button, Input, Select } from '@/components/ui';

export type FilterValues = {
  q?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  sort: string;
};

type Props = {
  values: FilterValues;
  categories: string[];
  errors: { minPrice?: string; maxPrice?: string };
};

const sortOptions = [
  { value: 'newest', label: 'Newest first' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
];

/** Filters + sort as a GET form: the URL holds the state, so results are server-rendered and shareable. */
export function ProductFilters({ values, categories, errors }: Props) {
  return (
    <form action="/" method="get" className="flex flex-col gap-4" aria-label="Filter products">
      {values.q && <input type="hidden" name="q" value={values.q} />}
      <Select
        name="category"
        label="Category"
        placeholder="All categories"
        defaultValue={values.category ?? ''}
        options={categories.map((c) => ({ value: c, label: c }))}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          name="minPrice"
          label="Min (ETH)"
          inputMode="decimal"
          pattern="\d{1,8}([.,]\d{1,2})?"
          title="An amount in ETH with at most 2 decimals, e.g. 0.05"
          placeholder="0"
          defaultValue={values.minPrice}
          error={errors.minPrice}
        />
        <Input
          name="maxPrice"
          label="Max (ETH)"
          inputMode="decimal"
          pattern="\d{1,8}([.,]\d{1,2})?"
          title="An amount in ETH with at most 2 decimals, e.g. 0.05"
          placeholder="Any"
          defaultValue={values.maxPrice}
          error={errors.maxPrice}
        />
      </div>
      <Select name="sort" label="Sort by" defaultValue={values.sort} options={sortOptions} />
      <div className="flex gap-2">
        <Button type="submit" className="flex-1">Apply</Button>
        <Link
          href={values.q ? `/?q=${encodeURIComponent(values.q)}` : '/'}
          className="inline-flex h-10 items-center rounded-control px-4 text-body font-medium text-ink-700 hover:bg-ink-100"
        >
          Reset
        </Link>
      </div>
    </form>
  );
}
