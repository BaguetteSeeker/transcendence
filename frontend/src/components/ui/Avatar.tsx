import { cn } from '@/lib/cn';

type AvatarProps = {
  name: string;
  src?: string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Shows the online-status dot (User management module). */
  online?: boolean;
  className?: string;
};

const sizes = { sm: 'h-8 w-8 text-caption', md: 'h-10 w-10 text-body', lg: 'h-16 w-16 text-h3', xl: 'h-24 w-24 text-h2' };
const dotSizes = { sm: 'h-2.5 w-2.5', md: 'h-3 w-3', lg: 'h-4 w-4', xl: 'h-5 w-5' };

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}

export function Avatar({ name, src, size = 'md', online, className }: AvatarProps) {
  return (
    <span className={cn('relative inline-flex shrink-0', className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className={cn('rounded-full object-cover', sizes[size])} />
      ) : (
        <span
          role="img"
          aria-label={name}
          className={cn('inline-flex items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-700', sizes[size])}
        >
          {initials(name)}
        </span>
      )}
      {online !== undefined && (
        <span
          title={online ? 'Online' : 'Offline'}
          className={cn(
            'absolute bottom-0 right-0 rounded-full ring-2 ring-white',
            dotSizes[size],
            online ? 'bg-success-500' : 'bg-ink-300',
          )}
        >
          <span className="sr-only">{online ? 'Online' : 'Offline'}</span>
        </span>
      )}
    </span>
  );
}
