import type { Metadata } from 'next';
import { LegalBreadcrumb } from '@/components/LandingWidgets';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
  title: 'Delete Your Finny Account',
  description:
    'How to permanently delete your Finny account and all stored expense data, categories, and report schedules.',
  alternates: {
    canonical: '/delete-account/',
  },
};

export default function DeleteAccountPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="page-shell legal-shell">
        <LegalBreadcrumb page="Delete account" />

        <div className="legal-banner">
          <img
            src="/icon-192.png"
            alt="Finny app icon"
            width={48}
            height={48}
            className="brand-mark"
          />
          <div>
            <span className="og-badge og-badge--accent">Account &amp; Data Deletion</span>
            <p className="calm-note">
              Package <code>{SITE.androidPackage}</code> · Permanent removal request
            </p>
          </div>
        </div>

        <article className="og-prose">
          <h1>Delete your Finny account and data</h1>
          <p>
            You can request permanent deletion of your Finny account (package{' '}
            <code>{SITE.androidPackage}</code>) and all data stored with it.
          </p>

          <div className="og-card" role="region" aria-label="How to request account deletion">
            <header className="og-card__header">
              <span className="og-badge og-badge--accent">Deletion request</span>
              <h2 className="og-card__title">Send a request from your registered email</h2>
            </header>
            <div className="og-card__body">
              <p>
                Send an email to{' '}
                <a
                  href={`mailto:${SITE.supportEmail}?subject=Delete%20my%20Finny%20account`}
                  className="og-link"
                >
                  {SITE.supportEmail}
                </a>{' '}
                from the email address linked to your Finny account with the subject{' '}
                <code>Delete my Finny account</code>.
              </p>
              <p>
                {/* TODO: add self-service in-app / web deletion flow once a DELETE /users/me endpoint is added to ExpenseTracker-Backend */}
                Self-service deletion inside the Android app is not yet available; requests are
                processed manually by email.
              </p>
            </div>
          </div>

          <h2>What is deleted</h2>
          <p>Once verified, we permanently remove the following records from our systems:</p>
          <ul>
            <li>Your user profile (name, email, bio, password hash) and active refresh sessions</li>
            <li>All logged transactions (expenses, income, descriptions, and drafts)</li>
            <li>All custom categories you created or modified</li>
            <li>All email report schedules configured for your account</li>
            <li>Your uploaded profile photo in Amazon S3, if one was saved</li>
          </ul>

          <h2>Disconnecting AI assistants immediately</h2>
          <p>
            If you connected Finny to Claude, ChatGPT, or another MCP client, you can revoke all
            active AI sessions at any time by asking your assistant to run the{' '}
            <code>sign_out_everywhere</code> tool.
          </p>

          <h2>Processing time &amp; backups</h2>
          <p>
            {/* TODO: confirm exact SLA (e.g. within 7 days) and backup expiry window */}
            <em>TODO:</em> confirm exact processing turnaround time and database backup retention
            window before Google Play publication. Local cached items on your device are removed when
            you log out or uninstall the Finny app.
          </p>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
