import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon, type IconName } from './Icon';

type EmptyStateProps = {
  icon?: IconName;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

/** Shown when a list is empty: no search results, no orders yet... */
export function EmptyState({ icon = 'package', title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center rounded-card border border-dashed border-ink-300 px-6 py-12 text-center', className)}>
      <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink-100 text-ink-500">
        <Icon name={icon} size={24} />
      </span>
      <p className="text-h3 font-semibold text-ink-900">{title}</p>
      {description && <p className="mt-1 max-w-sm text-body text-ink-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
