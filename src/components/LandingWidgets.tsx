'use client';

import { Accordion, AccordionItem, CopyField, Stepper } from '@og-ui/react';
import type { FaqItem } from '@/data/faq';

export function McpCopyField({ value }: { value: string }) {
  return (
    <CopyField
      value={value}
      label="Finny MCP endpoint"
      hint="Supports Claude, ChatGPT, Claude Code, Cursor, and VS Code over Streamable HTTP with OAuth 2.1."
      copyLabel="Copy URL"
      copiedLabel="Copied"
    />
  );
}

export function HowItWorksStepper() {
  return (
    <Stepper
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
