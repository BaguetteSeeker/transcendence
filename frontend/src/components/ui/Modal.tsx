'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

/**
 * Accessible modal built on the native <dialog> element:
 * focus trap, Escape to close and inert background come for free.
 */
export function Modal({ open, onClose, title, children, footer, className }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()} // click on backdrop
      className={cn(
        'w-[calc(100%-2rem)] max-w-lg rounded-card bg-white p-0 text-ink-900 shadow-overlay',
        'backdrop:bg-ink-900/50',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-ink-200 px-5 py-4">
        <h2 id={titleId} className="text-h3 font-semibold">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-control p-1 text-ink-500 hover:bg-ink-100 hover:text-ink-900"
          aria-label="Close"
        >
          <Icon name="close" />
        </button>
      </div>
      <div className="px-5 py-4">{children}</div>
      {footer && <div className="flex justify-end gap-2 border-t border-ink-200 px-5 py-3">{footer}</div>}
    </dialog>
  );
}
