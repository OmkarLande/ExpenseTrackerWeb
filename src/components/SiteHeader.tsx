import { ThemeToggle } from '@/components/ThemeToggle';

const NAV_LINKS = [
  { href: '/#features', label: 'Features' },
  { href: '/#mcp', label: 'AI & MCP' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/privacy/', label: 'Privacy' },
];

const MENU_ID = 'finny-mobile-nav';

export function SiteHeader() {
  return (
    <div className="page-shell nav-wrap">
      <header className="og-navbar og-navbar--sticky">
        <a className="og-navbar__brand" href="/">
          <span className="brand-lockup">
            <img
              src="/icon-192.png"
              alt=""
              width={32}
              height={32}
              className="brand-mark"
            />
            <span className="brand-wordmark">Finny</span>
          </span>
        </a>
        <nav className="og-navbar__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="og-navbar__link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="og-navbar__actions">
          <ThemeToggle />
          <a className="og-button og-button--primary og-button--sm nav-cta" href="/#waitlist">
            Join the early testers
          </a>
        </div>
        <button
          type="button"
          className="og-button og-button--icon og-navbar__toggle"
          data-og-open={MENU_ID}
          aria-label="Open menu"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 5h12M3 9h12M3 13h12" />
          </svg>
        </button>
      </header>

      <dialog id={MENU_ID} className="og-dialog og-drawer" aria-label="Site navigation">
        <header className="og-dialog__header">
          <div>
            <h2 className="og-dialog__title">Finny</h2>
            <p className="og-dialog__description">Personal expense tracker for Android</p>
          </div>
          <button
            type="button"
            className="og-dialog__close"
            data-og-close=""
            aria-label="Close menu"
          />
        </header>
        <div className="og-dialog__body">
          <nav className="drawer-nav" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="drawer-link"
                data-og-close=""
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#waitlist"
              className="og-button og-button--primary og-button--block"
              data-og-close=""
            >
              Join the early testers
            </a>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
