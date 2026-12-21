import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteFrame } from '@/components/site/SiteFrame';
import { AreasBand } from '@/components/site/pages/AreasBand';
import { FaqSection, PhotoHero, PointsSection, ServiceTiles } from '@/components/site/pages/blocks';
import { areas, findArea } from '@/lib/site/content/areas';

type Params = Promise<{ stad: string }>;

export function generateStaticParams() {
  return areas.map((a) => ({ stad: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const a = findArea((await params).stad);
  if (!a) return {};
  const title = `Zonnepanelen en thuisbatterijen in ${a.city} | Solvanta Energy`;
  const description = `Zonnepanelen, thuisbatterijen, laadpalen en installatie in ${a.city} en omgeving, door eigen monteurs. Gratis dakscan en vaste prijs.`;
  return { title: { absolute: title }, description, alternates: { canonical: `/werkgebied/${a.slug}` }, openGraph: { title, description, images: [a.img] } };
}

export default async function Page({ params }: { params: Params }) {
  const a = findArea((await params).stad);
  if (!a) notFound();
  const hq = a.slug === 'amsterdam';
  return (
    <SiteFrame page="area" darkHero>
      <a className="skip-link" href="#main">Direct naar de inhoud</a>
      <div className="grain" aria-hidden="true" />
      <main id="main">
        <PhotoHero id="area-title" label={`Werkgebied · ${a.city}`} title="Zonne-energie in " italic={`${a.city}.`}
          lead={hq
            ? 'Zonnepanelen, thuisbatterijen, laadpalen en installatie in Amsterdam en omgeving, vanuit ons hoofdkantoor en met eigen monteurs.'
            : `Zonnepanelen, thuisbatterijen, laadpalen en installatie in ${a.city} en omgeving, met eigen monteurs en één aanspreekpunt.`}
          img={a.img}>
          <a className="btn btn--ghost" href="/dakscan">Over de gratis dakscan</a>
        </PhotoHero>
        <PointsSection id="area-points-title" label={a.city} title="Zo werken wij in " italic={`${a.city}.`}
          text="Dezelfde aanpak bij elk dak: eerst een dakscan, dan een vaste prijs, daarna installatie door onze eigen ploegen."
          points={[
            { icon: 'i-eye', title: 'Gratis dakscan', text: 'Binnen twee werkdagen een legplan met verwachte opbrengst en een vaste prijs.' },
            { icon: 'i-shield', title: 'Eigen monteurs', text: 'Vaste ploegen die de daken in de Randstad kennen.' },
            { icon: 'i-check', title: 'Betalen na akkoord', text: 'U betaalt pas nadat u de definitieve offerte heeft goedgekeurd.' },
            { icon: 'i-bolt', title: 'Nazorg via de app', text: 'Live inzicht in opwek en verbruik, ook na de installatie.' },
          ]} />
        <ServiceTiles title="Wat wij in " italic={`${a.city} doen.`} />
        <AreasBand current={a.slug} title="Ook actief in " italic="de Randstad." />
        <FaqSection id="area-faq-title" faq={[
          { q: `Valt mijn adres in ${a.city} binnen uw werkgebied?`, a: `Wij werken in ${a.city} en omgeving. Vul bij uw aanvraag uw postcode in; valt uw adres erbuiten, dan laten wij dat eerlijk weten.` },
          { q: 'Hoe snel kunt u komen?', a: 'Na uw aanvraag ontvangt u binnen twee werkdagen de dakscan. De installatiedatum plannen wij daarna samen met u.' },
        ]} />
      </main>
    </SiteFrame>
  );
}
