import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteFrame } from '@/components/site/SiteFrame';
import { ProductDetail } from '@/components/site/shop/ProductDetail';
import { findProduct, productUrl, products } from '@/lib/site/catalog';
import { formatEur } from '@/lib/site/format';

type Params = Promise<{ categorie: string; slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ categorie: p.cat, slug: p.id }));
}

// Only the products above exist; any other path is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { categorie, slug } = await params;
  const p = findProduct(categorie, slug);
  if (!p) return {};
  return {
    title: { absolute: `${p.name} — ${p.catLabel} | Solvanta Energy` },
    description: `${p.name}: ${p.features.join('. ')}. ${formatEur(p.price)} ${p.unit}.`,
    alternates: { canonical: productUrl(p) },
    openGraph: { images: [p.img] },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { categorie, slug } = await params;
  const p = findProduct(categorie, slug);
  if (!p) notFound();
  return (
    <SiteFrame page="product">
      <a className="skip-link" href="#main">Direct naar de inhoud</a>
      <div className="grain" aria-hidden="true" />
      <main id="main" className="day sub-main" data-theme="light">
        <ProductDetail p={p} />
      </main>
    </SiteFrame>
  );
}
