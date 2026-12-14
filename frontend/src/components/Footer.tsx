import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-ink-200">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 p-4 text-caption text-ink-500">
        <p>Transcendence · 42 school project · Test network only, no real money</p>
        <nav aria-label="Legal" className="flex gap-4">
          <Link href="/privacy" className="hover:text-brand-700 hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-brand-700 hover:underline">
            Terms of Service
          </Link>
        </nav>
      </div>
    </footer>
  );
}
