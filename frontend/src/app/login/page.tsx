import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Card, CardBody } from '@/components/ui';
import { LoginForm } from '@/components/AuthForms';
import { getCurrentUser } from '@/lib/session';
import { safeNext } from '@/lib/validation';

export const metadata: Metadata = { title: 'Sign in – Transcendence' };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: { next?: string | string[] } }) {
  const next = safeNext(searchParams.next);
  // Already signed in: nothing to do here
  if (await getCurrentUser()) redirect(next);

  return (
    <div className="mx-auto max-w-md py-8">
      <Card>
        <CardBody className="space-y-6 p-6 sm:p-8">
          <div className="space-y-1 text-center">
            <h1 className="text-h2">Sign in</h1>
            <p className="text-body text-ink-600">Welcome back to Transcendence.</p>
          </div>
          <LoginForm next={next} />
        </CardBody>
      </Card>
    </div>
  );
}
