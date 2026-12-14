import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type BadgeTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'accent';

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-ink-100 text-ink-700',
  brand: 'bg-brand-50 text-brand-700',
  success: 'bg-success-50 text-success-700',
  warning: 'bg-warning-50 text-warning-700',
  danger: 'bg-danger-50 text-danger-700',
  accent: 'bg-accent-50 text-accent-700',
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone; dot?: boolean };

export function Badge({ tone = 'neutral', dot, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-caption font-medium', tones[tone], className)}
      {...props}
    >
      {dot && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/** Order status -> badge, matches the OrderStatus enum of the Prisma schema. */
const orderStatus: Record<string, { tone: BadgeTone; label: string }> = {
  PENDING_PAYMENT: { tone: 'warning', label: 'Pending payment' },
  PAID: { tone: 'brand', label: 'Paid (in escrow)' },
  SHIPPED: { tone: 'accent', label: 'Shipped' },
  DELIVERED: { tone: 'success', label: 'Delivered' },
  REFUNDED: { tone: 'neutral', label: 'Refunded' },
  CANCELLED: { tone: 'danger', label: 'Cancelled' },
};

export function OrderStatusBadge({ status }: { status: string }) {
  const s = orderStatus[status] ?? { tone: 'neutral' as const, label: status };
  return <Badge tone={s.tone} dot>{s.label}</Badge>;
}
