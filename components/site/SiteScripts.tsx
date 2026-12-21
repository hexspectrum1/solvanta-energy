'use client';

import { useEffect } from 'react';

/** Starts the page's scroll scenes, shop, forms and motion once the markup is hydrated. */
export function SiteScripts({ page }: { page: string }) {
  useEffect(() => {
    import('@/lib/site/boot.js').then((m) => m.boot(page));
  }, [page]);
  return null;
}
