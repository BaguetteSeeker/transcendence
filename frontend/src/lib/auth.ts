import { cookies } from 'next/headers';

/**
 * The backend JWT is kept in an httpOnly cookie: page scripts cannot read it (XSS),
 * and Server Components can send it to the backend during SSR.
 * `__Host-` prefix: the browser only accepts it over HTTPS, on path /, with no Domain.
 */
const COOKIE = '__Host-session';

/** Same lifetime as the backend token (JwtModule signOptions.expiresIn: 1h). */
const MAX_AGE = 60 * 60;

const OPTIONS = { httpOnly: true, secure: true, sameSite: 'lax', path: '/' } as const;

export function setSessionToken(token: string) {
  cookies().set(COOKIE, token, { ...OPTIONS, maxAge: MAX_AGE });
}

export function clearSessionToken() {
  // Not cookies().delete(): without `Secure` the browser ignores the change to a __Host- cookie.
  cookies().set(COOKIE, '', { ...OPTIONS, maxAge: 0 });
}

export function getSessionToken(): string | undefined {
  return cookies().get(COOKIE)?.value;
}
