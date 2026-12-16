import type { Metadata } from 'next';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Page not found — Finny',
  description: 'The page you requested could not be found on Finny.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="page-shell empty-wrap">
        <div className="og-empty-state">
          <img
            src="/mascot.webp"
            alt="Finny waving wallet mascot"
            width={140}
            height={140}
            className="hero-mascot"
          />
          <h1 className="og-empty-state__title">Page not found</h1>
          <p className="og-empty-state__description">
            That link does not exist on Finny. Head back to the home page to learn about the app or
            join early testing.
          </p>
          <div className="og-empty-state__actions">
            <a href="/" className="og-button og-button--primary">
              Back to Finny home
            </a>
            <a href="/privacy/" className="og-button og-button--ghost">
              Privacy policy
            </a>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
