'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Avatar, Icon, type IconName } from '@/components/ui';
import { cn } from '@/lib/cn';

export type MenuUser = { id: number; username: string; avatarUrl: string | null };
export type MenuLink = { href: string; label: string; icon: IconName };

type UserMenuProps = {
  user: MenuUser;
  /** Only pass links to pages that exist (links are prefetched when the menu opens). */
  links: MenuLink[];
  onSignOut?: () => void;
};

const itemClass =
  'flex w-full items-center gap-3 rounded-control px-3 py-2 text-left text-body text-ink-700 hover:bg-ink-100 focus-visible:bg-ink-100 focus-visible:ring-0 focus-visible:ring-offset-0';

/**
 * Account dropdown of the header (WAI-ARIA menu button pattern):
 * Enter/Space/ArrowDown opens it, arrows move, Escape closes and returns focus.
 */
export function UserMenu({ user, links, onSignOut }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const items = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
  const focusItem = (index: number) => {
    const list = items();
    list[(index + list.length) % list.length]?.focus();
  };

  // Focus the first item when the menu opens
  useEffect(() => {
    if (open) focusItem(0);
  }, [open]);

  // Close on click outside
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  const onButtonKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
    }
  };

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const list = items();
    const current = list.indexOf(document.activeElement as HTMLElement);
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        focusItem(current + 1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        focusItem(current - 1);
        break;
      case 'Home':
        e.preventDefault();
        focusItem(0);
        break;
      case 'End':
        e.preventDefault();
        focusItem(list.length - 1);
        break;
      case 'Escape':
        e.preventDefault();
        close();
        break;
      case 'Tab':
        close(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKeyDown}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 text-body font-medium text-ink-800 hover:bg-ink-100"
      >
        <Avatar name={user.username} src={user.avatarUrl} size="sm" />
        <span className="hidden max-w-[10rem] truncate sm:inline">{user.username}</span>
        <Icon name="chevron-down" size={16} className={cn('transition-transform', open && 'rotate-180')} />
        <span className="sr-only">Account menu</span>
      </button>

      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label="Account"
          onKeyDown={onMenuKeyDown}
          className="absolute right-0 z-40 mt-2 w-56 rounded-card border border-ink-200 bg-white p-1.5 shadow-overlay"
        >
          <p className="truncate px-3 pb-2 pt-1 text-caption text-ink-500" role="none">
            Signed in as <span className="font-semibold text-ink-800">{user.username}</span>
          </p>
          <div role="none" className="border-t border-ink-100 pt-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                role="menuitem"
                tabIndex={-1}
                onClick={() => setOpen(false)}
                className={itemClass}
              >
                <Icon name={link.icon} size={18} className="text-ink-500" />
                {link.label}
              </Link>
            ))}
          </div>
          {onSignOut && (
            <div role="none" className="mt-1 border-t border-ink-100 pt-1">
              <button
                type="button"
                role="menuitem"
                tabIndex={-1}
                onClick={() => {
                  close(false);
                  onSignOut();
                }}
                className={cn(itemClass, 'text-danger-700 hover:bg-danger-50 focus-visible:bg-danger-50')}
              >
                <Icon name="chevron-right" size={18} />
                Sign out
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
