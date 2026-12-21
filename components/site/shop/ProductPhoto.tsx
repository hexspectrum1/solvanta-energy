import type { Product } from '@/lib/site/catalog';

export function ProductPhoto({ p, eager = false }: { p: Product; eager?: boolean }) {
  return (
    <img
      src={p.img}
      alt={`${p.name} — ${p.catLabel.toLowerCase()}`}
      loading={eager ? undefined : 'lazy'}
      decoding="async"
      width={1200}
      height={900}
    />
  );
}
