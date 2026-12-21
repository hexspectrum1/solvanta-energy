import type { ReactNode } from 'react';
import ShellTop from './generated/ShellTop';
import ShellBottom from './generated/ShellBottom';
import { SiteScripts } from './SiteScripts';

export type PageKey = 'home' | 'shop' | 'about' | 'contact' | 'product' | 'legal' | '404' | 'services' | 'projects' | 'area';

/**
 * Wraps every public page with the shared shell (icon sprite, header, menu,
 * footer, cart drawer, dialogs). The wrapper carries the page attributes the
 * CSS and scripts read (they used to live on <body>).
 */
export function SiteFrame({ page, darkHero = false, children }: { page: PageKey; darkHero?: boolean; children: ReactNode }) {
  return (
    <div className={page === 'home' ? 'site-root' : 'site-root subpage'} data-page={page} data-hero={darkHero ? 'dark' : undefined}>
      <ShellTop />
      {children}
      <ShellBottom />
      <SiteScripts page={page} />
    </div>
  );
}
