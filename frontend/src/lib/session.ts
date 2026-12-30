import { cache } from 'react';
import type { MenuUser } from '@/components/UserMenu';
import { api, ApiError } from './api';
import { getSessionToken } from './auth';

/**
 * Returns the signed-in user, or null (no cookie, or expired/invalid token).
 * Cached for the request: the layout and the page can both call it.
 */
export const getCurrentUser = cache(async (): Promise<MenuUser | null> => {
  const token = getSessionToken();
  if (!token) return null;
  try {
    const me = await api.me(token);
    return { id: me.id, username: me.username, avatarUrl: me.avatarUrl };
  } catch (err) {
    // 401: token expired or invalid -> signed out. 404: the account was deleted.
    if (err instanceof ApiError && (err.status === 401 || err.status === 404)) return null;
    throw err;
  }
});

/**
 * Balance (in wei, as a string) of the signed-in user's wallet, or null if none is connected.
 * TODO(wallet): ask the blockchain node (eth_getBalance on the user's walletAddress).
 */
export async function getWalletBalance(): Promise<string | null> {
  return null;
}
