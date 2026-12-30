'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Alert, Button, Input } from '@/components/ui';
import { loginAction, registerAction, type AuthFormState } from '@/lib/auth-actions';
import { PASSWORD, USERNAME } from '@/lib/validation';

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" loading={pending} fullWidth size="lg">
      {children}
    </Button>
  );
}

/** After a failed submit, moves the focus to the first invalid field (or the error message). */
function useFocusFirstError(state: AuthFormState) {
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const form = formRef.current;
    if (!form || (!state.errors && !state.formError)) return;
    const target = form.querySelector<HTMLElement>('[aria-invalid="true"]') ?? form.querySelector<HTMLElement>('[data-form-error]');
    target?.focus();
  }, [state]);
  return formRef;
}

function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div tabIndex={-1} data-form-error className="focus:outline-none">
      <Alert tone="danger">{message}</Alert>
    </div>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useFormState(loginAction, {});
  const formRef = useFocusFirstError(state);
  const nextQuery = next !== '/' ? `?next=${encodeURIComponent(next)}` : '';

  return (
    <form ref={formRef} action={action} noValidate className="space-y-5">
      <FormError message={state.formError} />
      <input type="hidden" name="next" value={next} />
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.errors?.email}
      />
      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        maxLength={PASSWORD.max}
        error={state.errors?.password}
      />
      <SubmitButton>Sign in</SubmitButton>
      <p className="text-center text-body text-ink-600">
        No account yet?{' '}
        <Link href={`/register${nextQuery}`} className="font-medium text-brand-700 hover:underline">
          Create one
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm({ next }: { next: string }) {
  const [state, action] = useFormState(registerAction, {});
  const formRef = useFocusFirstError(state);
  const nextQuery = next !== '/' ? `?next=${encodeURIComponent(next)}` : '';

  return (
    <form ref={formRef} action={action} noValidate className="space-y-5">
      <FormError message={state.formError} />
      <input type="hidden" name="next" value={next} />
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.errors?.email}
      />
      <Input
        label="Username"
        name="username"
        autoComplete="username"
        required
        minLength={USERNAME.min}
        maxLength={USERNAME.max}
        pattern={USERNAME.pattern}
        hint={`${USERNAME.min}–${USERNAME.max} characters: letters, numbers and _. Shown publicly.`}
        defaultValue={state.values?.username}
        error={state.errors?.username}
      />
      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={PASSWORD.min}
        maxLength={PASSWORD.max}
        hint={`At least ${PASSWORD.min} characters.`}
        error={state.errors?.password}
      />
      <Input
        label="Confirm password"
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
        maxLength={PASSWORD.max}
        error={state.errors?.confirm}
      />
      <p className="text-caption text-ink-500">
        By creating an account you accept the{' '}
        <Link href="/terms" className="text-brand-700 hover:underline">Terms of Service</Link> and the{' '}
        <Link href="/privacy" className="text-brand-700 hover:underline">Privacy Policy</Link>.
      </p>
      <SubmitButton>Create account</SubmitButton>
      <p className="text-center text-body text-ink-600">
        Already have an account?{' '}
        <Link href={`/login${nextQuery}`} className="font-medium text-brand-700 hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
