import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, type LegalSection } from '@/components/LegalPage';
import { CONTACT_EMAIL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Privacy Policy – Transcendence',
  description: 'What personal data Transcendence collects, why, how long it is kept and how to exercise your rights.',
};

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const sections: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    content: (
      <>
        <p>
          Transcendence is a marketplace built by a team of four students as part of the 42 school curriculum.
          The team acts as the data controller for the personal data processed by the platform.
        </p>
        <p>For any question about this policy or your data, contact us at {mail}.</p>
      </>
    ),
  },
  {
    id: 'data-we-collect',
    title: 'Data we collect',
    content: (
      <>
        <p>We only collect the data needed to run the marketplace:</p>
        <ul>
          <li>
            <strong>Account data</strong>: email address, username and password. Passwords are never stored in
            clear text, only as a salted hash.
          </li>
          <li>
            <strong>Profile data</strong> you choose to add: an avatar picture. Your username, avatar, role, online
            status and registration date are public.
          </li>
          <li>
            <strong>Wallet address</strong>, if you connect a crypto wallet. We never ask for, receive or store your
            private key or recovery phrase.
          </li>
          <li>
            <strong>Marketplace activity</strong>: the products you list (title, description, price, photos), your
            orders and their status.
          </li>
          <li>
            <strong>Social data</strong>: friend requests, chat messages and notifications.
          </li>
          <li>
            <strong>API keys</strong> you create for the public API. Only a hash of each key is stored.
          </li>
          <li>
            <strong>Technical data</strong>: your online status and the server logs needed for security (for
            example, failed login attempts).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'why',
    title: 'Why we use your data',
    content: (
      <ul>
        <li>To create and secure your account, and let you log in (performance of our terms).</li>
        <li>To display products, process orders and show sellers and buyers to each other (performance of our terms).</li>
        <li>To provide chat, friends and notifications (performance of our terms).</li>
        <li>To prevent abuse, fraud and attacks against the platform (legitimate interest).</li>
      </ul>
    ),
  },
  {
    id: 'blockchain',
    title: 'Blockchain payments',
    content: (
      <>
        <p>
          Payments go through an escrow smart contract on a <strong>test blockchain network</strong>. No real money or
          real cryptocurrency is ever involved.
        </p>
        <p>
          When you pay, your wallet address, the seller&apos;s wallet address, the amount and the order number are
          written to the blockchain. This data is public by nature and <strong>cannot be modified or deleted</strong>,
          even if you delete your account. It does not contain your email, username or any other profile data.
        </p>
      </>
    ),
  },
  {
    id: 'ai-assistant',
    title: 'AI assistant',
    content: (
      <p>
        If you use the AI assistant, the text you send to it is forwarded to a third-party AI provider to generate an
        answer. Do not share sensitive personal information with the assistant. Using the assistant is optional.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'Who can see your data',
    content: (
      <>
        <ul>
          <li>Other users can see your public profile, the products you list and the messages you send them.</li>
          <li>Sellers see the username of the buyers of their products, so they can handle the order.</li>
          <li>Administrators can access account data to moderate the platform.</li>
        </ul>
        <p>We never sell your data and we do not use it for advertising.</p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    content: (
      <p>
        We only use cookies that are strictly necessary for the platform to work, such as the cookie that keeps you
        logged in. We use no advertising or analytics cookies, so no consent banner is required.
      </p>
    ),
  },
  {
    id: 'storage-security',
    title: 'Storage and security',
    content: (
      <ul>
        <li>Data is stored in a PostgreSQL database that is not reachable from the internet.</li>
        <li>Every connection to the platform is encrypted with HTTPS.</li>
        <li>Passwords and API keys are hashed; all user inputs are validated on the server.</li>
      </ul>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep your data',
    content: (
      <>
        <p>
          We keep your data as long as your account exists. When you delete your account, your profile, messages and
          API keys are deleted. Orders are kept anonymised so that the other party keeps a record of the sale.
        </p>
        <p>
          As this is a school project, all data stored in the database will be deleted at the end of the project.
          Blockchain data stays on the test network (see section 4).
        </p>
      </>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    content: (
      <>
        <p>Under the European General Data Protection Regulation (GDPR), you have the right to:</p>
        <ul>
          <li>access the data we hold about you and receive a copy of it;</li>
          <li>correct inaccurate data (most of it can be edited directly from your profile);</li>
          <li>delete your account and your data;</li>
          <li>object to or restrict some processing.</li>
        </ul>
        <p>
          To exercise these rights, write to {mail}. We answer within one month. If you think your rights are not
          respected, you can file a complaint with the CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>).
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    content: (
      <p>
        We may update this policy when the platform changes. The date at the top of this page shows the latest
        version. Please also read our <Link href="/terms">Terms of Service</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={<p>This policy explains what personal data Transcendence collects, why we need it and how you stay in control of it.</p>}
      sections={sections}
    />
  );
}
