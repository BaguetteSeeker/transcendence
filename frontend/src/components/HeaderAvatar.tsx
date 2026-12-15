import Link from 'next/link';
import { Avatar, Icon } from '@/components/ui';
import type { MenuUser } from '@/components/UserMenu';

/**
 * Profile picture at the top left of the header.
 * Signed in: links to the user's profile. Signed out: neutral placeholder.
 */
export function HeaderAvatar({ user }: { user: MenuUser | null }) {
  if (!user) {
    return (
      <span
        role="img"
        aria-label="Not signed in"
        title="Not signed in"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-400"
      >
        <Icon name="user" size={20} />
      </span>
    );
  }

  return (
    <Link
      href={`/users/${user.username}`}
      aria-label={`My profile (${user.username})`}
      title="My profile"
      className="shrink-0 rounded-full ring-offset-2 hover:ring-2 hover:ring-brand-300"
    >
      <Avatar name={user.username} src={user.avatarUrl} size="md" />
    </Link>
  );
}
