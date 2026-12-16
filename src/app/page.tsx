import {
  CapabilityMarquee,
  FaqAccordion,
  FinnyMcpShowcase,
} from '@/components/LandingWidgets';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { WaitlistForm } from '@/components/WaitlistForm';
import { SITE } from '@/config/site';
import { FAQ_ITEMS } from '@/data/faq';

const SOFTWARE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Finny',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Android',
  url: SITE.url,
  description:
    'Log an expense in seconds, track monthly spending by category, receive scheduled email reports, and connect your AI assistant over MCP.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const STEPS = [
  {
    num: '01',
    badge: 'Capture',
    title: 'Add an expense in seconds',
    body: 'Tap the Quick Add home-screen widget, use the + button in the app, or tell your AI assistant.',
  },
  {
    num: '02',
    badge: 'Clarity',
    title: 'See where the month went',
    body: 'View your Total Balance card, recent items, custom categories, and weekly, monthly, or yearly trends.',
  },
  {
    num: '03',
    badge: 'Automate',
    title: 'Get reports in your inbox',
    body: 'Set automatic weekly, monthly, or yearly email summaries, or send one for any custom date range.',
  },
];

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="trust-icon"
    >
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

export default function FinnyLandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      <SiteHeader />

      <main id="main" className="page-shell">
        {/* Asymmetric Split Fintech Hero */}
        <section className="hero-canvas" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-brand-badge">
                <img
                  src="/icon-192.png"
                  alt=""
                  width={36}
                  height={36}
                  className="brand-mark"
                />
                <span className="og-status og-status--accent og-status--pill">
                  <span className="og-status__dot" aria-hidden="true" />
                  <span className="og-status__label">Android, in early testing</span>
                </span>
              </div>

              <h1 id="hero-title" className="hero-title-finny">
                Log an expense in seconds.{' '}
                <span className="accent-phrase">Know where it went.</span>
              </h1>

              <p className="hero-lead">
                Quick add from your home screen, clear monthly tracking, scheduled reports in your
                inbox, and an AI assistant that answers questions about your spending.
              </p>

              <WaitlistForm variant="hero" />

              <div className="hero-secondary-row">
                <a href="#how-it-works" className="og-button og-button--ghost og-button--sm">
                  See how it works
                </a>
                <ul className="trust-strip" aria-label="Privacy and platform assurances">
                  <li className="trust-item">
                    <CheckIcon />
                    <span>No bank login needed</span>
                  </li>
                  <li className="trust-item">
                    <CheckIcon />
                    <span>READ_SMS blocked</span>
                  </li>
                  <li className="trust-item">
                    <CheckIcon />
                    <span>No ads on site</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="hero-visual">
              <div className="og-surface og-surface--overlay float-chip float-chip--top">
                <img
                  src="/icon-192.png"
                  alt=""
                  width={28}
                  height={28}
                  className="brand-mark"
                />
                <div>
                  <p className="float-chip__title">Home-screen widgets</p>
                  <p className="float-chip__meta">Quick Add + Monthly Spend</p>
                </div>
              </div>

              <div className="hero-stage">
                <img
                  src="/mascot.webp"
                  alt="Finny, the waving wallet mascot"
                  width={512}
                  height={512}
                  className="hero-mascot"
                  fetchPriority="high"
                />
                <figure className="og-frame og-frame--phone hero-phone-tilt">
                  <img
                    src="/screens/hero-dashboard.png"
                    alt="Finny dashboard showing total balance, income, expense, and recent transactions"
                    width={540}
                    height={1170}
                    fetchPriority="high"
                  />
                </figure>
              </div>

              <div className="og-surface og-surface--overlay float-chip float-chip--bottom">
                <div>
                  <p className="float-chip__title">Scheduled inbox reports</p>
                  <p className="float-chip__meta">Weekly, monthly, or yearly</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CapabilityMarquee />

        {/* Balanced 2x2 Horizontal Feature Bento Grid */}
        <section id="features" className="og-section" aria-labelledby="features-title">
          <header className="og-section__header">
            <p className="og-section__eyebrow">Features</p>
            <h2 id="features-title" className="og-section__title">
              Simple tracking that stays out of your way.
            </h2>
          </header>

          <div className="finny-bento">
            <article className="og-card og-spotlight finny-bento-card">
              <figure className="og-frame og-frame--phone finny-bento-media">
                <img
                  src="/screens/quick-add-widget.png"
                  alt="Finny quick add form and Android home-screen widgets"
                  width={540}
                  height={1170}
                  decoding="async"
                />
              </figure>
              <div className="finny-bento-copy">
                <span className="og-badge og-badge--accent">Fast capture</span>
                <h3 className="og-card__title finny-bento-title">
                  Quick add &amp; home-screen widgets
                </h3>
                <p className="og-card__description">
                  Log an expense or income in seconds from the app or directly from the Quick Add
                  and Month widgets on your Android home screen.
                </p>
              </div>
            </article>

            <article className="og-card og-spotlight finny-bento-card">
              <figure className="og-frame og-frame--phone finny-bento-media">
                <img
                  src="/screens/categories-monthly.png"
                  alt="Finny categories and monthly spending trends"
                  width={540}
                  height={1170}
                  decoding="async"
                />
              </figure>
              <div className="finny-bento-copy">
                <span className="og-badge">Clarity</span>
                <h3 className="og-card__title finny-bento-title">
                  Categories &amp; monthly tracking
                </h3>
                <p className="og-card__description">
                  Use built-in categories or create your own with custom icons, colours, and emoji,
                  and view weekly, monthly, and yearly totals.
                </p>
              </div>
            </article>

            <article className="og-card og-spotlight finny-bento-card">
              <figure className="og-frame og-frame--phone finny-bento-media">
                <img
                  src="/screens/email-reports.png"
                  alt="Finny scheduled email reports setup"
                  width={540}
                  height={1170}
                  decoding="async"
                />
              </figure>
              <div className="finny-bento-copy">
                <span className="og-badge">Inbox summaries</span>
                <h3 className="og-card__title finny-bento-title">
                  Scheduled reports to your email
                </h3>
                <p className="og-card__description">
                  Schedule weekly, monthly, or yearly summaries with category totals and your top
                  10 expenses and income items.
                </p>
              </div>
            </article>

            <article className="og-card og-spotlight finny-bento-card">
              <figure className="og-frame og-frame--phone finny-bento-media">
                <img
                  src="/screens/ask-ai-mcp.png"
                  alt="AI assistant connected to Finny MCP answering spending questions"
                  width={540}
                  height={1170}
                  decoding="async"
                />
              </figure>
              <div className="finny-bento-copy">
                <span className="og-badge og-badge--accent">Chat with your data</span>
                <h3 className="og-card__title finny-bento-title">Ask your AI</h3>
                <p className="og-card__description">
                  Check monthly food totals, inspect categories, email yourself a report, or add a
                  lunch expense straight from Claude or ChatGPT.
                </p>
                <div className="prompt-examples">
                  <code className="prompt-chip">“how much did I spend on food this month?”</code>
                  <code className="prompt-chip">“add 250 for lunch”</code>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Nested Dark MCP Showcase */}
        <section id="mcp" className="og-section" aria-labelledby="mcp-title">
          <FinnyMcpShowcase />
        </section>

        {/* How it works — 3 Numbered Step Cards + Frosted Showcase */}
        <section id="how-it-works" className="og-section" aria-labelledby="how-title">
          <header className="og-section__header">
            <p className="og-section__eyebrow">How it works</p>
            <h2 id="how-title" className="og-section__title">
              Three steps from tap to clarity.
            </h2>
          </header>

          <div className="steps-grid">
            {STEPS.map((step) => (
              <article key={step.num} className="og-card step-card">
                <div className="step-card__top">
                  <span className="step-num">{step.num}</span>
                  <span className="og-badge og-badge--accent">{step.badge}</span>
                </div>
                <h3 className="og-card__title step-card__title">{step.title}</h3>
                <p className="og-card__description">{step.body}</p>
              </article>
            ))}
          </div>

          <figure className="og-frame editorial-banner">
            <img
              src="/finny-editorial.webp"
              alt="Layered emerald and cream expense cards floating above a matte pedestal"
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Plain personal tracking without spreadsheets or bank logins.</figcaption>
          </figure>
        </section>

        {/* Centered Single-Column FAQ */}
        <section id="faq" className="og-section" aria-labelledby="faq-title">
          <header className="og-section__header og-section--center">
            <p className="og-section__eyebrow">Questions</p>
            <h2 id="faq-title" className="og-section__title">
              Straight answers before you try Finny.
            </h2>
          </header>

          <div className="faq-wrap">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </section>

        {/* Final CTA + Waitlist */}
        <section id="waitlist" className="og-section" aria-labelledby="waitlist-title">
          <div className="og-card og-beam waitlist-card">
            <header className="og-card__header waitlist-card__header">
              <div className="waitlist-head">
                <img
                  src="/mascot.webp"
                  alt="Finny mascot"
                  width={76}
                  height={76}
                  className="waitlist-mascot"
                  loading="lazy"
                  decoding="async"
                />
                <div className="waitlist-head-copy">
                  <span className="og-badge og-badge--accent">Android closed testing</span>
                  <h2 id="waitlist-title" className="og-section__title">
                    Join the Finny early testers.
                  </h2>
                </div>
              </div>
              <p className="og-card__description waitlist-card__lead">
                Leave your email to get an invite when the next Android testing build opens. Zero
                spam, zero third-party trackers.
              </p>
            </header>
            <div className="og-card__body">
              <WaitlistForm variant="card" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
