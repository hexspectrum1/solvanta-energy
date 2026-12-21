// Service-area pages: only the four cities in CLAUDE.md. No invented local facts or project counts.
export type Area = { slug: string; city: string; note: string; img: string };

export const areas: Area[] = [
  { slug: 'amsterdam', city: 'Amsterdam', note: 'Hoofdkantoor', img: '/img/street.webp' },
  { slug: 'rotterdam', city: 'Rotterdam', note: 'Werkgebied', img: '/img/ref-2.webp' },
  { slug: 'utrecht', city: 'Utrecht', note: 'Werkgebied', img: '/img/ref-3.webp' },
  { slug: 'den-haag', city: 'Den Haag', note: 'Werkgebied', img: '/img/ref-5.webp' },
];

export const findArea = (slug: string) => areas.find((a) => a.slug === slug);
