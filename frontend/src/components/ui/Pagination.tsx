import Link from 'next/link';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

type PaginationProps = {
  page: number;
  totalPages: number;
  /** Builds the URL of a page, e.g. (p) => `/?q=shoes&page=${p}` - works with SSR. */
  hrefFor: (page: number) => string;
  className?: string;
};

/** Page numbers to display: 1 … 4 5 [6] 7 8 … 20 */
function pageList(page: number, total: number): Array<number | '…'> {
  const pages = new Set([1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total));
  const sorted = [...pages].sort((a, b) => a - b);
  const out: Array<number | '…'> = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1]! > 1) out.push('…');
    out.push(p);
  });
  return out;
}

const item = 'inline-flex h-9 min-w-9 items-center justify-center rounded-control px-2 text-body';

export function Pagination({ page, totalPages, hrefFor, className }: PaginationProps) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className={cn('flex items-center gap-1', className)}>
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className={cn(item, 'hover:bg-ink-100')} aria-label="Previous page">
          <Icon name="chevron-left" size={18} />
        </Link>
      ) : (
        <span className={cn(item, 'text-ink-300')} aria-hidden><Icon name="chevron-left" size={18} /></span>
      )}
      {pageList(page, totalPages).map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} className={cn(item, 'text-ink-400')} aria-hidden>…</span>
        ) : (
          <Link
            key={p}
            href={hrefFor(p)}
            aria-current={p === page ? 'page' : undefined}
            className={cn(item, p === page ? 'bg-brand-600 font-semibold text-white' : 'text-ink-700 hover:bg-ink-100')}
          >
            {p}
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} className={cn(item, 'hover:bg-ink-100')} aria-label="Next page">
          <Icon name="chevron-right" size={18} />
        </Link>
      ) : (
        <span className={cn(item, 'text-ink-300')} aria-hidden><Icon name="chevron-right" size={18} /></span>
      )}
    </nav>
  );
}
