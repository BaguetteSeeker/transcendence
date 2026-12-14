import { cn } from '@/lib/cn';

type SpinnerProps = { size?: 'sm' | 'md' | 'lg'; label?: string; className?: string };

const sizes = { sm: 'h-4 w-4 border-2', md: 'h-6 w-6 border-2', lg: 'h-10 w-10 border-[3px]' };

export function Spinner({ size = 'md', label = 'Loading', className }: SpinnerProps) {
  return (
    <span role="status" className={cn('inline-flex', className)}>
      <span
        aria-hidden
        className={cn('animate-spin rounded-full border-current border-r-transparent', sizes[size])}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
