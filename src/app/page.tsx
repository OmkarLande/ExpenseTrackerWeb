import { FaqAccordion, HowItWorksStepper, McpCopyField } from '@/components/LandingWidgets';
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
        {/* Hero */}
        <section
          className="og-section og-section--hero og-section--glow"
          aria-labelledby="hero-title"
        >
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="og-status og-status--accent og-status--pill">
                <span className="og-status__dot" aria-hidden="true" />
                <span className="og-status__label">Android, in early testing</span>
              </span>

              <h1 id="hero-title" className="og-section__title hero-title-override">
                Log an expense in seconds. Know where it went.
              </h1>

              <p className="og-section__lead">
                Quick add from your home screen, clear monthly tracking, scheduled reports in your
                inbox, and an AI assistant that can answer questions about your spending.
              </p>

              <div className="hero-actions">
                <a
                  href="#waitlist"
                  className="og-button og-button--primary og-button--lg og-button--shine"
                >
                  Join the early testers
                </a>
                <a href="#how-it-works" className="og-button og-button--ghost og-button--lg">
                  See how it works
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-stage">
                <img
                  src="/mascot.webp"
                  alt="Finny, the waving wallet mascot"
                  width={512}
                  height={512}
                  className="hero-mascot"
                  fetchPriority="high"
                />
                <figure className="og-frame og-frame--phone">
                  <img
                    src="/screens/hero-dashboard.png"
                    alt="Finny dashboard showing total balance, income, expense, and recent transactions"
                    width={540}
                    height={1170}
                    fetchPriority="high"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="og-section" aria-labelledby="features-title">
          <header className="og-section__header">
            <p className="og-section__eyebrow">Features</p>
            <h2 id="features-title" className="og-section__title">
              Simple tracking that stays out of your way.
            </h2>
          </header>

          <div className="og-bento">
            <article className="og-card og-bento__item og-bento__item--wide">
              <div className="bento-media">
                <figure className="og-frame og-frame--phone">
                  <img
                    src="/screens/quick-add-widget.png"
                    alt="Finny quick add form and Android home-screen widgets"
                    width={540}
                    height={1170}
                    loading="lazy"
                  />
                </figure>
              </div>
              <header className="og-card__header">
                <span className="og-badge og-badge--accent">Fast capture</span>
                <h3 className="og-card__title">Quick add &amp; home-screen widgets</h3>
                <p className="og-card__description">
                  Log an expense or income in seconds from the app or directly from the Quick Add
                  and Month widgets on your Android home screen.
                </p>
              </header>
            </article>

            <article className="og-card og-bento__item">
              <div className="bento-media">
                <figure className="og-frame og-frame--phone">
                  <img
                    src="/screens/categories-monthly.png"
                    alt="Finny categories and monthly spending trends"
                    width={540}
                    height={1170}
                    loading="lazy"
                  />
                </figure>
              </div>
              <header className="og-card__header">
                <span className="og-badge">Clarity</span>
                <h3 className="og-card__title">Categories &amp; monthly tracking</h3>
                <p className="og-card__description">
                  Use built-in categories or create your own with custom icons, colours, and emoji,
                  and view weekly, monthly, and yearly totals.
                </p>
              </header>
            </article>

            <article className="og-card og-bento__item">
              <div className="bento-media">
                <figure className="og-frame og-frame--phone">
                  <img
                    src="/screens/email-reports.png"
                    alt="Finny scheduled email reports setup"
                    width={540}
                    height={1170}
                    loading="lazy"
                  />
                </figure>
              </div>
              <header className="og-card__header">
                <span className="og-badge">Inbox summaries</span>
                <h3 className="og-card__title">Scheduled reports to your email</h3>
                <p className="og-card__description">
                  Schedule weekly, monthly, or yearly summaries with category totals and your top
                  10 expenses and income items.
                </p>
              </header>
            </article>

            <article className="og-card og-bento__item og-bento__item--wide">
              <div className="bento-media">
                <figure className="og-frame og-frame--phone">
                  <img
                    src="/screens/ask-ai-mcp.png"
                    alt="AI assistant connected to Finny MCP answering spending questions"
                    width={540}
                    height={1170}
                    loading="lazy"
                  />
                </figure>
              </div>
              <header className="og-card__header">
                <span className="og-badge og-badge--accent">MCP server</span>
                <h3 className="og-card__title">Ask your AI about your spending</h3>
                <p className="og-card__description">
                  Connect Claude, ChatGPT, or another MCP client with your Finny account to query
                  summaries or log expenses by chatting.
                </p>
              </header>
              <div className="og-card__body">
                <div className="prompt-examples">
                  <code className="prompt-chip">“how much did I spend on food this month?”</code>
                  <code className="prompt-chip">“add 250 for lunch”</code>
                </div>
                <div className="mcp-bar">
                  <McpCopyField value={SITE.mcpEndpoint} />
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="og-section" aria-labelledby="how-title">
          <header className="og-section__header">
            <p className="og-section__eyebrow">How it works</p>
            <h2 id="how-title" className="og-section__title">
              Three steps from tap to clarity.
            </h2>
          </header>

          <HowItWorksStepper />
        </section>

        {/* FAQ */}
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
            <header className="og-card__header">
              <div className="waitlist-head">
                <img
                  src="/mascot.webp"
                  alt="Finny mascot"
                  width={72}
                  height={72}
                  className="waitlist-mascot"
                  loading="lazy"
                />
                <div>
                  <span className="og-badge og-badge--accent">Android closed testing</span>
                  <h2 id="waitlist-title" className="og-section__title">
                    Join the Finny early testers.
                  </h2>
                </div>
              </div>
              <p className="og-card__description">
                Leave your email to get an invite when the next Android testing build opens. Zero
                spam, zero third-party trackers.
              </p>
            </header>
            <div className="og-card__body">
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
