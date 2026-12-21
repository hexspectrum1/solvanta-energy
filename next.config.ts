import type { NextConfig } from 'next';
import { products } from './lib/site/data/products.js';

// Old static-site URLs (GitHub Pages build) → new routes, permanently.
const legacy = [
  { source: '/index.html', destination: '/' },
  { source: '/webwinkel.html', destination: '/producten' },
  { source: '/over-ons.html', destination: '/over-ons' },
  { source: '/contact.html', destination: '/contact' },
  { source: '/privacy.html', destination: '/privacy' },
  { source: '/voorwaarden.html', destination: '/voorwaarden' },
  { source: '/404.html', destination: '/' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      ...legacy.map((r) => ({ ...r, permanent: true })),
      ...(products as { id: string; cat: string }[]).map((p) => ({
        source: '/product.html',
        has: [{ type: 'query' as const, key: 'id', value: p.id }],
        destination: `/producten/${p.cat}/${p.id}`,
        permanent: true,
      })),
      { source: '/product.html', destination: '/producten', permanent: true },
    ];
  },
};

export default nextConfig;
