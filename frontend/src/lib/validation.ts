/**
 * Same rules as the backend DTOs (RegisterDto / LoginDto), checked before calling the API
 * so the user gets clear messages, in English, on the right field.
 */
export const USERNAME = { min: 3, max: 20, pattern: '[a-zA-Z0-9_]+' };
export const PASSWORD = { min: 8, max: 128 };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FieldErrors = Partial<Record<'email' | 'username' | 'password' | 'confirm', string>>;

export function validateEmail(email: string): string | undefined {
  if (!email) return 'Email is required';
  if (email.length > 254 || !EMAIL_RE.test(email)) return 'Enter a valid email address';
}

export function validateUsername(username: string): string | undefined {
  if (!username) return 'Username is required';
  if (username.length < USERNAME.min || username.length > USERNAME.max)
    return `Between ${USERNAME.min} and ${USERNAME.max} characters`;
  if (!new RegExp(`^${USERNAME.pattern}$`).test(username)) return 'Only letters, numbers and _';
}

export function validateNewPassword(password: string): string | undefined {
  if (password.length < PASSWORD.min) return `At least ${PASSWORD.min} characters`;
  if (password.length > PASSWORD.max) return `At most ${PASSWORD.max} characters`;
}

/** Only redirects to a page of this site ("/x", not "//evil.com" or "https://..."). */
export function safeNext(next: unknown): string {
  return typeof next === 'string' && /^\/(?![/\\])/.test(next) ? next : '/';
}
