import { SiteFrame } from '@/components/site/SiteFrame';
import { AreasBand } from '@/components/site/pages/AreasBand';
import { PhotoHero, ServiceTiles } from '@/components/site/pages/blocks';

export const metadata = {
  title: { absolute: 'Werkgebied — Amsterdam, Rotterdam, Utrecht en Den Haag | Solvanta Energy' },
  description: 'Solvanta Energy installeert zonnepanelen, thuisbatterijen en laadpalen in en rond Amsterdam, Rotterdam, Utrecht en Den Haag.',
  alternates: { canonical: '/werkgebied' },
};

export default function Page() {
  return (
    <SiteFrame page="area" darkHero>
      <a className="skip-link" href="#main">Direct naar de inhoud</a>
      <div className="grain" aria-hidden="true" />
      <main id="main">
        <PhotoHero id="area-title" label="Werkgebied" title="Thuis in " italic="de Randstad."
          lead="Vanuit Amsterdam werken wij in en rond Amsterdam, Rotterdam, Utrecht en Den Haag. Kies uw regio."
          img="/img/street.webp" />
        <AreasBand />
        <ServiceTiles title="Wat wij " italic="voor u doen." className="svc-more--top" />
      </main>
    </SiteFrame>
  );
}
