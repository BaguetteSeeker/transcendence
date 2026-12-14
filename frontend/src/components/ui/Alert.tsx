import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon, type IconName } from './Icon';

type AlertTone = 'info' | 'success' | 'warning' | 'danger';

const tones: Record<AlertTone, { box: string; icon: IconName }> = {
  info: { box: 'border-brand-200 bg-brand-50 text-brand-800', icon: 'info' },
  success: { box: 'border-success-500/30 bg-success-50 text-success-700', icon: 'check-circle' },
  warning: { box: 'border-warning-500/30 bg-warning-50 text-warning-700', icon: 'alert' },
  danger: { box: 'border-danger-500/30 bg-danger-50 text-danger-700', icon: 'alert' },
};

type AlertProps = { tone?: AlertTone; title?: string; children?: ReactNode; className?: string };

export function Alert({ tone = 'info', title, children, className }: AlertProps) {
  const t = tones[tone];
  return (
    <div
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      className={cn('flex gap-3 rounded-control border p-4', t.box, className)}
    >
      <Icon name={t.icon} className="mt-0.5 shrink-0" />
      <div className="text-body">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className={cn(title && 'mt-1')}>{children}</div>}
      </div>
    </div>
  );
}
