import { SITE } from '@/config/site';

export function SiteFooter() {
  return (
    <div className="page-shell">
      <footer className="og-footer">
        <div className="og-footer__brand">
          <strong>
            <span className="brand-lockup">
              <img
                src="/icon-192.png"
                alt=""
                width={28}
                height={28}
                className="brand-mark"
              />
              <span className="brand-wordmark">Finny</span>
            </span>
          </strong>
          <p>
            Log an expense in seconds. Know where it went. Built for quick daily tracking, inbox
            reports, and AI assistants.
          </p>
        </div>

        <nav className="og-footer__group" aria-label="App">
          <h2 className="og-footer__heading">App</h2>
          <a className="og-footer__link" href="/#features">
            Features
          </a>
          <a className="og-footer__link" href="/#how-it-works">
            How it works
          </a>
          <a className="og-footer__link" href="/#faq">
            FAQ
          </a>
          <a className="og-footer__link" href="/#waitlist">
            Early testers
          </a>
        </nav>

        <nav className="og-footer__group" aria-label="Privacy and account">
          <h2 className="og-footer__heading">Privacy &amp; account</h2>
          <a className="og-footer__link" href="/privacy/">
            Privacy policy
          </a>
          <a className="og-footer__link" href="/delete-account/">
            Delete account
          </a>
          <a className="og-footer__link" href={SITE.ogomUrl}>
            OGOM apps
          </a>
        </nav>

        <p className="og-footer__legal">
          Finny for Android · Early testing · No cookies, no ads, no website trackers. Built by{' '}
          <a className="og-link" href="https://about.ogom.in" target="_blank" rel="noopener noreferrer author">
            Omkar Lande
          </a>
          . Powered by{' '}
          <a className="og-link" href="https://veronica.ogom.in" target="_blank" rel="noopener noreferrer">
            Veronica
          </a>
          . Designed by{' '}
          <a className="og-link" href="https://ui.ogom.in" target="_blank" rel="noopener noreferrer">
            OG UI
          </a>
          .
        </p>
      </footer>
    </div>
  );
}
