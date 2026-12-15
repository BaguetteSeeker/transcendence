import type { MenuUser } from '@/components/UserMenu';

/**
 * Returns the signed-in user, or null.
 * TODO(auth): read the session cookie and call the backend once login exists.
 */
export async function getCurrentUser(): Promise<MenuUser | null> {
  return null;
}

/**
 * Balance (in wei, as a string) of the signed-in user's wallet, or null if none is connected.
 * TODO(wallet): ask the blockchain node (eth_getBalance on the user's walletAddress).
 */
export async function getWalletBalance(): Promise<string | null> {
  return null;
}
