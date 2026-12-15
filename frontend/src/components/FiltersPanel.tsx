'use client';

import { useId, useState, type ReactNode } from 'react';
import { Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

type FiltersPanelProps = {
  /** Number of filters currently applied, shown on the mobile button. */
  activeCount: number;
  /** Open by default on mobile (e.g. when a field has an error to show). */
  defaultOpen?: boolean;
  children: ReactNode;
};

/**
 * Filters sidebar: always visible on large screens, collapsed behind a
 * "Filters" button on small screens so products appear on the first screen.
 */
export function FiltersPanel({ activeCount, defaultOpen = false, children }: FiltersPanelProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div>
      <h2 className="mb-4 hidden text-h3 lg:block">Filters</h2>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 w-full items-center justify-between rounded-control border border-ink-300 bg-white px-4 text-body font-medium text-ink-800 hover:bg-ink-50 lg:hidden"
      >
        <span className="flex items-center gap-2">
          Filters &amp; sort
          {activeCount > 0 && (
            <span className="rounded-full bg-brand-600 px-2 text-caption font-semibold text-white">
              {activeCount}
              <span className="sr-only"> active</span>
            </span>
          )}
        </span>
        <Icon name="chevron-down" size={18} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      <div id={panelId} className={cn('mt-4 lg:mt-0 lg:block', !open && 'hidden')}>
        {children}
      </div>
    </div>
  );
}
