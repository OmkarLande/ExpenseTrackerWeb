import type { Metadata } from 'next';
import { LegalBreadcrumb } from '@/components/LandingWidgets';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
  title: 'Finny Privacy Policy',
  description:
    'How Finny collects, stores, and protects your expense data, email reports, and AI assistant access.',
  alternates: {
    canonical: '/privacy/',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="page-shell legal-shell">
        <LegalBreadcrumb page="Privacy policy" />

        <div className="legal-banner">
          <img
            src="/icon-192.png"
            alt="Finny app icon"
            width={48}
            height={48}
            className="brand-mark"
          />
          <div>
            <span className="og-badge og-badge--accent">Google Play &amp; App Privacy</span>
            <p className="calm-note">
              Package <code>{SITE.androidPackage}</code> · Last updated 16 December 2026
            </p>
          </div>
        </div>

        <article className="og-prose">
          <h1>Finny Privacy Policy</h1>
          <p>
            Finny is a personal expense tracker for Android (package{' '}
            <code>{SITE.androidPackage}</code>). This policy describes what the Finny Android app
            and backend store based on the application and server code, how that data is used, and
            how you can remove it.
          </p>

          <h2>1. Information we store when you use the app</h2>
          <ul>
            <li>
              <strong>Account details:</strong> your name, email address, email-verification status,
              optional bio, and your password stored as a one-way bcrypt hash. We never store your
              plain-text password.
            </li>
            <li>
              <strong>Transactions and categories:</strong> the amount, currency, type (expense or
              income), category, optional description/note, and date for items you log, plus any
              custom categories (name, icon, colour, or emoji) you create.
            </li>
            <li>
              <strong>Email report preferences:</strong> the report schedules you configure
              (frequency, enabled status, and next run time) so scheduled summary emails can be
              sent to your address.
            </li>
            <li>
              <strong>Profile photo (optional):</strong> if you upload a profile picture, the image
              file is stored in Amazon S3 and linked to your profile.
            </li>
            <li>
              <strong>Sign-in sessions and on-device cache:</strong> refresh sessions (stored hashed
              with device name and IP address) keep you signed in. On your phone, Finny caches
              recent transactions, categories, and configuration in local SQLite/storage so the app
              still opens when offline.
            </li>
            <li>
              <strong>Usage analytics in the app:</strong> the Android app logs basic screen-view
              and action events through Firebase Analytics with your user ID. Sensitive fields such
              as emails, passwords, notes, and transaction descriptions are explicitly stripped
              before events are logged.
            </li>
          </ul>
          <p>
            This website (<code>{SITE.domain}</code>) uses no cookies, no advertising SDKs, and no
            third-party analytics scripts.
          </p>

          <h2>2. Permissions and data Finny does not access</h2>
          <ul>
            <li>
              <strong>No bank credentials:</strong> Finny does not connect to your bank account or
              ask for banking passwords or PINs.
            </li>
            <li>
              <strong>No inbox SMS reading:</strong> Android&apos;s <code>READ_SMS</code>{' '}
              permission is explicitly blocked in the app configuration, so Finny cannot read
              existing SMS messages on your phone.
            </li>
            <li>
              {/* TODO: confirm before Play Store submission whether RECEIVE_SMS / Pending Alerts is enabled or removed in the published AAB */}
              <strong>Optional incoming bank-alert drafts (TODO — verify release config):</strong>{' '}
              if incoming alert detection is enabled in a build, only an explicit in-app disclosure
              dialog allows checking new incoming bank alert SMS locally on the phone to save a draft
              (amount, date, type, and reference number) without storing OTPs or personal chats.
            </li>
          </ul>

          <h2>3. Services that process your data</h2>
          <ul>
            <li>
              <strong>Backend server &amp; PostgreSQL database:</strong> stores your account,
              transactions, categories, sessions, and report schedules.
            </li>
            <li>
              <strong>Amazon S3:</strong> stores optional profile pictures uploaded by you.
            </li>
            <li>
              <strong>SMTP email service:</strong> delivers verification emails, password-reset
              OTPs, and the scheduled or on-demand expense report emails you request.
            </li>
            <li>
              <strong>Firebase Analytics:</strong> receives pseudonymous app usage events (without
              descriptions, notes, emails, or passwords).
            </li>
            <li>
              <strong>AI assistants via MCP (only if you connect one):</strong> if you sign an
              external AI client (such as Claude or ChatGPT) into Finny&apos;s MCP server using
              OAuth 2.1, that assistant can read and modify the data your account can access until
              you revoke it with <code>sign_out_everywhere</code>.
            </li>
          </ul>

          <h2>4. Data retention and deletion</h2>
          <p>
            Your data is kept while your account is active. You can request permanent deletion of
            your account and associated data at any time on the{' '}
            <a href="/delete-account/" className="og-link">
              account deletion page
            </a>
            .
          </p>
          <p>
            {/* TODO: fill in exact database backup retention period once production backup policy is finalized */}
            <em>TODO:</em> confirm the server backup retention window after account deletion before
            Google Play submission.
          </p>

          <h2>5. Children&apos;s privacy</h2>
          <p>
            Finny is not directed at children under 13, and we do not knowingly collect personal
            information from children.
          </p>

          <h2>6. Contact</h2>
          <p>
            For privacy questions or data requests, email{' '}
            <a href={`mailto:${SITE.supportEmail}`} className="og-link">
              {SITE.supportEmail}
            </a>
            .{/* TODO: replace SITE.supportEmail placeholder with the final Play Store support address */}
          </p>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
