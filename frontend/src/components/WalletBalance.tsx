import { Icon, formatEth } from '@/components/ui';
import { cn } from '@/lib/cn';

/** Wallet balance at the top right of the header. `balanceWei` is null when no wallet is connected. */
export function WalletBalance({ balanceWei, className }: { balanceWei: string | null; className?: string }) {
  const connected = balanceWei !== null;
  const label = connected ? `Wallet balance: ${formatEth(balanceWei)} ETH (test network)` : 'Wallet not connected';

  return (
    <div
      title={label}
      className={cn(
        'inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-ink-200 bg-white pl-1 pr-3',
        className,
      )}
    >
      <span
        className={cn(
          'inline-flex h-8 w-8 items-center justify-center rounded-full',
          connected ? 'bg-brand-600 text-white' : 'bg-ink-100 text-ink-400',
        )}
      >
        <Icon name="eth" size={18} />
      </span>
      <span className="sr-only">{label}</span>
      <span aria-hidden className="font-mono text-body font-semibold tabular-nums text-ink-900">
        {connected ? formatEth(balanceWei) : '—'}
        <span className="ml-1 font-sans text-caption font-medium text-ink-500">ETH</span>
      </span>
    </div>
  );
}
