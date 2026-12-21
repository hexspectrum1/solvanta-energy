import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteFrame } from '@/components/site/SiteFrame';
import { ServicePage } from '@/components/site/pages/ServicePage';
import { findService, services } from '@/lib/site/content/services';

type Params = Promise<{ dienst: string }>;

export function generateStaticParams() {
  return services.map((s) => ({ dienst: s.slug }));
}

// Only the service slugs above exist at the top level; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const s = findService((await params).dienst);
  if (!s) return {};
  return {
    title: { absolute: s.metaTitle },
    description: s.description,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.description, images: [s.hero.img] },
  };
}

export default async function Page({ params }: { params: Params }) {
  const s = findService((await params).dienst);
  if (!s) notFound();
  return (
    <SiteFrame page="services" darkHero>
      <ServicePage s={s} />
    </SiteFrame>
  );
}
