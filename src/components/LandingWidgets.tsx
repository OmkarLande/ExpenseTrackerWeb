'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  Breadcrumb,
  Button,
  CopyField,
  Marquee,
  Stepper,
  Tabs,
} from '@og-ui/react';
import { SITE } from '@/config/site';
import type { FaqItem } from '@/data/faq';

const MARQUEE_ITEMS = [
  'Quick Add home-screen widget',
  'Month spend widget',
  '21+ built-in & custom categories',
  'Weekly, monthly & yearly reports',
  'Top 10 expenses in your inbox',
  'No bank login required',
  'READ_SMS blocked',
  'Remote MCP server + OAuth 2.1',
];

export function CapabilityMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee-band" aria-label="Finny highlights">
      <div className="marquee-bar">
        <Marquee
          duration={38}
          paused={paused}
          items={MARQUEE_ITEMS.map((item) => (
            <span key={item} className="marquee-pill">
              {item}
            </span>
          ))}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-pressed={paused}
          aria-label={paused ? 'Resume scrolling highlights' : 'Pause scrolling highlights'}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? 'Play' : 'Pause'}
        </Button>
      </div>
    </div>
  );
}

export function FinnyMcpShowcase() {
  const tabItems = [
    {
      value: 'claude',
      label: 'Claude',
      content: (
        <ol className="mcp-step-list">
          <li>Open Settings, then Connectors, and choose Add custom connector.</li>
          <li>Paste {SITE.mcpEndpoint} and save.</li>
          <li>Press Connect and sign in with your Finny email and password.</li>
        </ol>
      ),
    },
    {
      value: 'chatgpt',
      label: 'ChatGPT',
      content: (
        <ol className="mcp-step-list">
          <li>Open Settings, Connectors, and turn on developer mode if asked.</li>
          <li>Add a new connector with {SITE.mcpEndpoint}.</li>
          <li>Select OAuth when prompted and sign in with your Finny account.</li>
        </ol>
      ),
    },
    {
      value: 'claude-code',
      label: 'Claude Code',
      content: (
        <pre className="og-code-block__pre">
          <code>{`claude mcp add --transport http finny ${SITE.mcpEndpoint}`}</code>
        </pre>
      ),
    },
    {
      value: 'cursor',
      label: 'Cursor & VS Code',
      content: (
        <p className="calm-note">
          Add a remote MCP server of type Streamable HTTP pointing to {SITE.mcpEndpoint}. Your
          client discovers OAuth sign-in automatically.
        </p>
      ),
    },
  ];

  return (
    <div className="dark-showcase" data-og-theme="clean" data-og-mode="dark">
      <div className="mcp-grid">
        <div className="mcp-head">
          <div className="mcp-bridge">
            <img
              src="/icon-192.png"
              alt="Finny icon"
              width={44}
              height={44}
              className="brand-mark"
            />
            <span className="og-badge og-badge--accent">Streamable HTTP · OAuth 2.1</span>
          </div>

          <h2 id="mcp-title" className="og-section__title">
            Ask your AI assistant about your spending.
          </h2>
          <p className="og-section__lead">
            Finny runs a remote MCP server with OAuth 2.1. Sign in once from any supported AI
            assistant to query summaries, inspect categories, log expenses, or email a report.
          </p>

          <div className="prompt-examples">
            <code className="prompt-chip">“how much did I spend on food this month?”</code>
            <code className="prompt-chip">“add 250 for lunch”</code>
          </div>

          <CopyField
            value={SITE.mcpEndpoint}
            label="Finny MCP endpoint"
            copyLabel="Copy URL"
            copiedLabel="Copied"
          />
        </div>

        <div className="mcp-prompt-card">
          <p className="mcp-prompt-label">Connect any MCP client</p>
          <Tabs label="Finny MCP client setup" defaultValue="claude" items={tabItems} />
          <p className="calm-note">
            Finny only exposes what your signed-in account can see. Ask your assistant to run{' '}
            <code>sign_out_everywhere</code> at any time to disconnect all AI apps.
          </p>
        </div>
      </div>
    </div>
  );
}

export function HowItWorksStepper() {
  return (
    <Stepper
      vertical
      label="How Finny works"
      steps={[
        {
          status: 'complete',
          title: 'Add an expense in seconds',
          meta: 'Tap the Quick Add home-screen widget, use the + button in the app, or tell your AI assistant.',
        },
        {
          status: 'complete',
          title: 'See where the month went',
          meta: 'View your Total Balance card, recent items, custom categories, and weekly, monthly, or yearly trends.',
        },
        {
          status: 'complete',
          title: 'Get reports in your inbox',
          meta: 'Set automatic weekly, monthly, or yearly email summaries, or send one for any custom date range.',
        },
      ]}
    />
  );
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion single>
      {items.map((item) => (
        <AccordionItem key={item.question} title={item.question}>
          <p className="faq-answer">{item.answer}</p>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function LegalBreadcrumb({ page }: { page: string }) {
  return (
    <Breadcrumb
      items={[
        { label: 'Finny', href: '/' },
        { label: page },
      ]}
    />
  );
}
