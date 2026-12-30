'use server';

import { redirect } from 'next/navigation';
import { api, ApiError } from './api';
import { clearSessionToken, setSessionToken } from './auth';
import { safeNext, validateEmail, validateNewPassword, validateUsername, PASSWORD, type FieldErrors } from './validation';

/** Returned to the form when something is wrong (the password is never sent back). */
export type AuthFormState = {
  errors?: FieldErrors;
  formError?: string;
  values?: { email?: string; username?: string };
};

const text = (data: FormData, key: string) => {
  const v = data.get(key);
  return typeof v === 'string' ? v : '';
};

const UNAVAILABLE = 'The service is unavailable right now. Please try again later.';

export async function loginAction(_prev: AuthFormState, data: FormData): Promise<AuthFormState> {
  const email = text(data, 'email').trim().toLowerCase();
  const password = text(data, 'password');
  const values = { email };

  const errors: FieldErrors = {
    email: validateEmail(email),
    password: !password ? 'Password is required' : password.length > PASSWORD.max ? 'Password is too long' : undefined,
  };
  if (errors.email || errors.password) return { errors, values };

  try {
    const { accessToken } = await api.login({ email, password });
    setSessionToken(accessToken);
  } catch (err) {
    // Same message for an unknown email and a wrong password: do not reveal which accounts exist.
    if (err instanceof ApiError && (err.status === 401 || err.status === 400))
      return { formError: 'Incorrect email or password.', values };
    return { formError: UNAVAILABLE, values };
  }

  redirect(safeNext(data.get('next')));
}

export async function registerAction(_prev: AuthFormState, data: FormData): Promise<AuthFormState> {
  const email = text(data, 'email').trim().toLowerCase();
  const username = text(data, 'username').trim();
  const password = text(data, 'password');
  const confirm = text(data, 'confirm');
  const values = { email, username };

  const errors: FieldErrors = {
    email: validateEmail(email),
    username: validateUsername(username),
    password: validateNewPassword(password),
    confirm: password !== confirm ? 'Passwords do not match' : undefined,
  };
  if (Object.values(errors).some(Boolean)) return { errors, values };

  try {
    await api.register({ email, username, password });
    // Signed in right after the account is created
    const { accessToken } = await api.login({ email, password });
    setSessionToken(accessToken);
  } catch (err) {
    if (err instanceof ApiError && err.status === 409)
      return { formError: 'This email or username is already taken.', values };
    if (err instanceof ApiError && err.status === 400)
      return { formError: 'Please check the information you entered.', values };
    return { formError: UNAVAILABLE, values };
  }

  redirect(safeNext(data.get('next')));
}

export async function logoutAction() {
  // The backend has no logout route (stateless JWT): removing the cookie signs the user out.
  clearSessionToken();
  redirect('/');
}
