import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import 'lenis/dist/lenis.css';

import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/sections.css';
import '@/styles/theme.css';
import '@/styles/upgrade.css';
import '@/styles/pages.css';
import '@/styles/services.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Solvanta Energy — Zonnepanelen, thuisbatterijen en installatie in de Randstad',
    template: '%s | Solvanta Energy',
  },
  description:
    'Solvanta Energy installeert zonnepanelen en thuisbatterijen in Amsterdam, Rotterdam, Utrecht en Den Haag. Bereken uw besparing en vraag een gratis offerte aan.',
  icons: { icon: '/favicon.svg' },
  openGraph: { locale: 'nl_NL', siteName: 'Solvanta Energy', type: 'website', images: ['/img/ref-1.webp'] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#14100D',
};

// Runs before first paint: marks an internal page-to-page navigation so the
// sunset curtain covers the page until the scripts lift it.
const navFlag = `try{sessionStorage.getItem('sv-nav')&&document.documentElement.classList.add('is-nav')}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: navFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
