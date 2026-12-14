import { cn } from '@/lib/cn';

const WEI_PER_ETH = 10n ** 18n;

/** Formats a wei amount (string from the API, since it can exceed JS numbers) as ETH. */
export function formatEth(wei: string | bigint, maxDecimals = 4): string {
  const value = typeof wei === 'bigint' ? wei : BigInt(wei);
  const whole = value / WEI_PER_ETH;
  const fraction = (value % WEI_PER_ETH).toString().padStart(18, '0').slice(0, maxDecimals).replace(/0+$/, '');
  return fraction ? `${whole}.${fraction}` : whole.toString();
}

/** Parses a user-typed ETH amount ("0.05") to wei. Returns undefined if invalid. */
export function parseEth(eth: string): string | undefined {
  const m = /^(\d{1,12})(?:[.,](\d{1,18}))?$/.exec(eth.trim());
  if (!m) return undefined;
  return (BigInt(m[1]!) * WEI_PER_ETH + BigInt((m[2] ?? '').padEnd(18, '0'))).toString();
}

type PriceProps = { wei: string | bigint; size?: 'sm' | 'md' | 'lg'; className?: string };

const sizes = { sm: 'text-body', md: 'text-h3', lg: 'text-h1' };

export function Price({ wei, size = 'md', className }: PriceProps) {
  return (
    <span className={cn('font-bold tabular-nums text-ink-900', sizes[size], className)}>
      {formatEth(wei)} <span className="text-[0.65em] font-semibold text-ink-500">ETH</span>
    </span>
  );
}
