'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import { UserMenu } from '@/components/UserMenu';

/** Header account menu with a fake signed-in user (real session comes with auth). */
export function UserMenuDemo() {
  const [signedOut, setSignedOut] = useState(false);

  if (signedOut) {
    return (
      <div className="flex items-center gap-3">
        <p className="text-body text-ink-600">Signed out (demo).</p>
        <Button size="sm" variant="secondary" onClick={() => setSignedOut(false)}>
          Reset demo
        </Button>
      </div>
    );
  }

  return (
    <div className="flex justify-start pb-40">
      <UserMenu
        user={{ username: 'demo_seller', avatarUrl: null }}
        links={[
          { href: '/users/demo_seller', label: 'My profile', icon: 'user' },
          { href: '/', label: 'Storefront', icon: 'package' },
          { href: '/privacy', label: 'Privacy Policy', icon: 'info' },
        ]}
        onSignOut={() => setSignedOut(true)}
      />
    </div>
  );
}
