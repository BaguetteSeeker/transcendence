import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { SearchBar } from '@/components/SearchBar';
import { HeaderAvatar } from '@/components/HeaderAvatar';
import { WalletBalance } from '@/components/WalletBalance';
import { getCurrentUser, getWalletBalance } from '@/lib/session';
import { logoutAction } from '@/lib/auth-actions';
import './globals.css';

export const metadata: Metadata = {
  title: 'Transcendence',
  description: 'A marketplace with blockchain escrow payments',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [user, balanceWei] = await Promise.all([getCurrentUser(), getWalletBalance()]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <header className="border-b border-ink-200">
          <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 p-4 sm:gap-4">
            <HeaderAvatar user={user} />
            <Link href="/" className="text-h3 font-bold text-brand-600">
              Transcendence
            </Link>
            <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1">
              <SearchBar />
            </div>
            <div className="ml-auto flex items-center gap-2 sm:ml-0">
              <WalletBalance balanceWei={balanceWei} />
              {user ? (
                // A form: signing out also works without JavaScript
                <form action={logoutAction}>
                  <button type="submit" className="h-10 rounded-control px-3 text-body font-medium text-ink-700 hover:bg-ink-100">
                    Sign out
                  </button>
                </form>
              ) : (
                <Link href="/login" className="inline-flex h-10 items-center rounded-control bg-brand-600 px-4 text-body font-medium text-white hover:bg-brand-700">
                  Sign in
                </Link>
              )}
            </div>
          </nav>
        </header>
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 p-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
