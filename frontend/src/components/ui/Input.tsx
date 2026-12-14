'use client';

import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { Field, controlClass } from './Field';
import { Icon, type IconName } from './Icon';

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  icon?: IconName;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hideLabel, hint, error, icon, required, id, className, ...props },
  ref,
) {
  return (
    <Field label={label} hideLabel={hideLabel} hint={hint} error={error} required={required} id={id} className={className}>
      {({ id: fieldId, describedBy, invalid }) => (
        <div className="relative">
          {icon && (
            <Icon name={icon} size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          )}
          <input
            ref={ref}
            id={fieldId}
            required={required}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            className={cn(controlClass(invalid), 'h-10', icon && 'pl-10')}
            {...props}
          />
        </div>
      )}
    </Field>
  );
});
