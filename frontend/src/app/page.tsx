import type { Metadata } from 'next';
import { api, ApiError, type Page, type ProductSort, type ProductSummary } from '@/lib/api';
import { Alert, EmptyState, Pagination } from '@/components/ui';
import { ProductCard } from '@/components/ProductCard';
import { FiltersPanel } from '@/components/FiltersPanel';
import { ProductFilters, type FilterValues } from '@/components/ProductFilters';

// Rendered on the server at each request (SSR): results depend on the URL.
export const dynamic = 'force-dynamic';

type SearchParams = Record<string, string | string[] | undefined>;

const SORTS: ProductSort[] = ['newest', 'price_asc', 'price_desc'];

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

/** ETH amount accepted by the backend (Decimal(10,2)): "0.05" or "0,05" -> "0.05", otherwise undefined. */
function normalizeEth(value: string): string | undefined {
  const m = /^(\d{1,8})(?:[.,](\d{1,2}))?$/.exec(value);
  return m ? (m[2] ? `${m[1]}.${m[2]}` : m[1]) : undefined;
}

export function generateMetadata({ searchParams }: { searchParams: SearchParams }): Metadata {
  const q = first(searchParams.q);
  return { title: q ? `“${q}” – Transcendence` : 'Transcendence' };
}

export default async function StorefrontPage({ searchParams }: { searchParams: SearchParams }) {
  // --- Read and validate the URL (frontend-side validation; the API validates again) ---
  const values: FilterValues = {
    q: first(searchParams.q)?.slice(0, 100),
    category: first(searchParams.category),
    minPrice: first(searchParams.minPrice),
    maxPrice: first(searchParams.maxPrice),
    sort: SORTS.includes(first(searchParams.sort) as ProductSort) ? first(searchParams.sort)! : 'newest',
  };
  const errors: { minPrice?: string; maxPrice?: string } = {};
  const minPrice = values.minPrice ? normalizeEth(values.minPrice) : undefined;
  const maxPrice = values.maxPrice ? normalizeEth(values.maxPrice) : undefined;
  if (values.minPrice && !minPrice) errors.minPrice = 'Invalid amount (max 2 decimals)';
  if (values.maxPrice && !maxPrice) errors.maxPrice = 'Invalid amount (max 2 decimals)';
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) errors.maxPrice = 'Must be ≥ min';
  const activeFilters = [values.category, values.minPrice, values.maxPrice].filter(Boolean).length + (values.sort !== 'newest' ? 1 : 0);
  const pageNum = Math.max(1, Math.min(10_000, Number.parseInt(first(searchParams.page) ?? '1', 10) || 1));

  // --- Fetch data ---
  let result: Page<ProductSummary> | null = null;
  let categories: string[] = [];
  let loadError: string | null = null;
  try {
    [result, categories] = await Promise.all([
      api.products({
        q: values.q,
        category: values.category,
        minPrice: errors.minPrice ? undefined : minPrice,
        maxPrice: errors.maxPrice ? undefined : maxPrice,
        sort: values.sort as ProductSort,
        page: pageNum,
      }),
      api.categories(),
    ]);
  } catch (err) {
    loadError = err instanceof ApiError && err.status === 400 ? err.message : 'The catalogue is unavailable right now. Please try again later.';
  }

  const hrefFor = (p: number) => {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(values)) if (v && !(k === 'sort' && v === 'newest')) params.set(k, v);
    if (p > 1) params.set('page', String(p));
    const qs = params.toString();
    return qs ? `/?${qs}` : '/';
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside className="lg:sticky lg:top-4 lg:self-start">
        <FiltersPanel activeCount={activeFilters} defaultOpen={Boolean(errors.minPrice || errors.maxPrice)}>
          <ProductFilters values={values} categories={categories} errors={errors} />
        </FiltersPanel>
      </aside>

      <section aria-labelledby="results-title" className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 id="results-title" className="text-h2">
            {values.q ? <>Results for “{values.q}”</> : 'All products'}
          </h1>
          {result && (
            <p className="text-body text-ink-500" aria-live="polite">
              {result.total} {result.total === 1 ? 'product' : 'products'}
            </p>
          )}
        </div>

        {loadError && <Alert tone="danger" title="Could not load products">{loadError}</Alert>}

        {result && result.items.length === 0 && (
          <EmptyState
            icon="search"
            title="No products found"
            description="Try another search or remove some filters."
          />
        )}

        {result && result.items.length > 0 && (
          <>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((p) => (
                <li key={p.id} className="flex">
                  <div className="w-full"><ProductCard product={p} /></div>
                </li>
              ))}
            </ul>
            <Pagination page={result.page} totalPages={result.totalPages} hrefFor={hrefFor} className="justify-center" />
          </>
        )}
      </section>
    </div>
  );
}
