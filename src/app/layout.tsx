import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, JetBrains_Mono, Manrope } from 'next/font/google';
import type { ReactNode } from 'react';
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import './globals.css';
import { OgThemeWrapper } from '@/components/OgThemeWrapper';
import { SITE } from '@/config/site';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Finny — Track expenses in seconds on Android',
  description:
    'Log an expense in seconds, see monthly trends, get scheduled email reports, and ask your AI assistant via MCP. Built for Android.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: SITE.url,
    siteName: SITE.name,
    title: 'Finny — Log an expense in seconds. Know where it went.',
    description:
      'Quick add, clear monthly tracking, scheduled reports in your inbox, and an AI assistant that answers questions about your spending.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Finny — Log an expense in seconds. Know where it went.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Finny — Track expenses in seconds on Android',
    description:
      'Quick add, clear monthly tracking, scheduled reports in your inbox, and an AI assistant via MCP.',
    images: ['/og-image.png'],
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F3EE' },
    { media: '(prefers-color-scheme: dark)', color: '#0F1412' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-og-theme="clean"
      className={`${manrope.variable} ${bricolage.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <OgThemeWrapper>{children}</OgThemeWrapper>
      </body>
    </html>
  );
}
