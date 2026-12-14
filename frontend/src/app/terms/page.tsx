import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, type LegalSection } from '@/components/LegalPage';
import { CONTACT_EMAIL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Terms of Service – Transcendence',
  description: 'Rules for using Transcendence: accounts, buying, selling, escrow payments and moderation.',
};

const sections: LegalSection[] = [
  {
    id: 'about',
    title: 'About the service',
    content: (
      <>
        <p>
          Transcendence is a marketplace where users list products and buy them from each other. It is a student
          project built for the 42 school curriculum, provided free of charge and for educational purposes.
        </p>
        <p>By creating an account or using the platform, you accept these terms.</p>
      </>
    ),
  },
  {
    id: 'test-network',
    title: 'Test network only',
    content: (
      <>
        <p>
          All payments use a <strong>test blockchain network</strong> and test ETH, which has no monetary value.
          <strong> Never send real cryptocurrency</strong> to any address shown on the platform.
        </p>
        <p>
          No real product is sold or shipped: listings, orders and deliveries are simulations. Prices shown in ETH are
          test amounts only.
        </p>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'Your account',
    content: (
      <ul>
        <li>You must give a valid email address and keep your password secret.</li>
        <li>One person may hold only one account. Usernames must not impersonate someone else.</li>
        <li>You are responsible for the actions made from your account and from your API keys.</li>
        <li>You can delete your account at any time from your profile settings.</li>
      </ul>
    ),
  },
  {
    id: 'selling',
    title: 'Selling',
    content: (
      <>
        <p>Sellers must describe their products honestly: accurate title, description, photos, price and stock.</p>
        <p>It is forbidden to list:</p>
        <ul>
          <li>illegal, stolen, counterfeit or dangerous items;</li>
          <li>weapons, drugs, adult content or any content inciting hatred or violence;</li>
          <li>photos or texts you do not have the right to use.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'buying-escrow',
    title: 'Buying and escrow payments',
    content: (
      <>
        <p>Payments are protected by an escrow smart contract:</p>
        <ul>
          <li>When you buy, the price is locked in the smart contract. The seller does not receive it yet.</li>
          <li>Once you receive the product, you confirm delivery and the funds are released to the seller.</li>
          <li>If the seller cancels the sale, the funds are sent back to you.</li>
        </ul>
        <p>
          Transactions recorded on the blockchain are final and cannot be reversed by the Transcendence team. Check
          the order details before confirming a payment or a delivery.
        </p>
      </>
    ),
  },
  {
    id: 'behaviour',
    title: 'Acceptable behaviour',
    content: (
      <ul>
        <li>Be respectful in chat messages, profiles and listings. Harassment, spam and scams are forbidden.</li>
        <li>Do not try to access other accounts, attack the platform or overload it, including through the public API.</li>
        <li>Respect the rate limits of the public API and keep your API keys private.</li>
      </ul>
    ),
  },
  {
    id: 'moderation',
    title: 'Moderation',
    content: (
      <p>
        Administrators may remove listings, messages or profile content that break these terms, and may suspend or
        delete the accounts involved. In serious cases this can happen without notice.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Liability',
    content: (
      <p>
        The platform is provided &quot;as is&quot;, without any guarantee of availability. As an educational project,
        it may be interrupted, reset or shut down at any time, in particular at the end of the project. Transcendence
        is not a party to the sales between users and cannot be held responsible for the content they publish.
      </p>
    ),
  },
  {
    id: 'personal-data',
    title: 'Personal data',
    content: (
      <p>
        How we handle your personal data is described in our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: 'changes-contact',
    title: 'Changes and contact',
    content: (
      <p>
        We may update these terms; the date at the top of this page shows the latest version. For any question,
        contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={<p>These terms set the rules for using Transcendence, whether you buy, sell or simply browse.</p>}
      sections={sections}
    />
  );
}
