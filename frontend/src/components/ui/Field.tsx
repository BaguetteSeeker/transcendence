'use client';

import { useId, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Shared styles for every text-like control (Input, Textarea, Select). */
export const controlClass = (invalid?: boolean) =>
  cn(
    'w-full rounded-control border bg-white px-3 text-body text-ink-900 placeholder:text-ink-400',
    'transition-colors disabled:cursor-not-allowed disabled:bg-ink-100 disabled:text-ink-500',
    'focus:outline-none focus:ring-2 focus:ring-offset-0',
    invalid
      ? 'border-danger-500 focus:ring-danger-500/30'
      : 'border-ink-300 hover:border-ink-400 focus:border-brand-500 focus:ring-brand-500/30',
  );

type FieldRenderProps = { id: string; describedBy?: string; invalid: boolean };

type FieldProps = {
  label: string;
  /** Keeps the label for screen readers but hides it visually (e.g. header search bar). */
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  required?: boolean;
  id?: string;
  className?: string;
  children: (props: FieldRenderProps) => ReactNode;
};

/** Label + control + hint/error, wired together with ids for screen readers. */
export function Field({ label, hideLabel, hint, error, required, id, className, children }: FieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={fieldId} className={cn('text-caption font-medium text-ink-700', hideLabel && 'sr-only')}>
        {label}
        {required && <span className="ml-0.5 text-danger-500" aria-hidden>*</span>}
      </label>
      {children({ id: fieldId, describedBy, invalid: Boolean(error) })}
      {hint && !error && <p id={hintId} className="text-caption text-ink-500">{hint}</p>}
      {error && <p id={errorId} role="alert" className="text-caption text-danger-700">{error}</p>}
    </div>
  );
}
