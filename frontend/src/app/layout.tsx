import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { SearchBar } from '@/components/SearchBar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Transcendence',
  description: 'A marketplace with blockchain escrow payments',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <header className="border-b border-ink-200">
          <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
            <Link href="/" className="text-h3 font-bold text-brand-600">
              Transcendence
            </Link>
            <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1">
              <SearchBar />
            </div>
          </nav>
        </header>
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 p-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
