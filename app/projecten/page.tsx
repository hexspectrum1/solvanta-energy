import { SiteFrame } from '@/components/site/SiteFrame';
import { PhotoHero, ServiceTiles } from '@/components/site/pages/blocks';

export const metadata = {
  title: { absolute: 'Projecten en impressies — Solvanta Energy' },
  description: 'Impressies van installaties met zonnepanelen en thuisbatterijen zoals Solvanta Energy die ontwerpt.',
  alternates: { canonical: '/projecten' },
};

// Sfeerbeelden, geen klantprojecten. Real projects (with the customer's permission) arrive with the admin in phase 3.
const items = [
  { img: '/img/ref-1.webp', w: 1672, h: 941, alt: 'Moderne woning met zonnepanelen op een steil dak in het avondlicht', t: 'Vrijstaande woning', m: 'Full black panelen' },
  { img: '/img/ref-2.webp', w: 1200, h: 800, alt: 'Woning met lange rij zonnepanelen op een metalen dak bij zonsondergang', t: 'Schuurwoning', m: 'Lange rij op metalen dak' },
  { img: '/img/ref-3.webp', w: 1500, h: 844, alt: 'Villa met zonnepanelen en grote glazen pui in warm avondlicht', t: 'Villa', m: 'Panelen met thuisbatterij' },
  { img: '/img/ref-5.webp', w: 1600, h: 900, alt: 'Woning met zonnepanelen in zacht avondlicht', t: 'Woning in het groen', m: 'Geïntegreerd in de architectuur' },
  { img: '/img/garage.webp', w: 1600, h: 900, alt: 'Garage met een thuisbatterij aan de houten wand', t: 'Garage', m: 'Thuisbatterij aan de wand' },
  { img: '/img/ref-4.webp', w: 1600, h: 900, alt: 'Huis met zonnepanelen onder een warme lucht', t: 'Hoekwoning', m: 'Schuin dak, zuidwest' },
];

function Grid({ list, flip }: { list: typeof items; flip?: boolean }) {
  return (
    <div className={flip ? 'project-grid project-grid--flip' : 'project-grid'}>
      {list.map((p, i) => (
        <figure key={p.img} className={i === 0 ? 'project project--lg' : 'project'} data-reveal="">
          <div className="project-img">
            <img src={p.img} alt={p.alt} loading="lazy" width={p.w} height={p.h} />
          </div>
          <figcaption>
            <span>{p.t}</span>
            <span className="mono">{p.m}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <SiteFrame page="projects" darkHero>
      <a className="skip-link" href="#main">Direct naar de inhoud</a>
      <div className="grain" aria-hidden="true" />
      <main id="main">
        <PhotoHero id="proj-title" label="Projecten" title="Zo kan uw dak " italic="eruitzien."
          lead="Strak, full black en geïntegreerd in de architectuur. Een impressie van installaties zoals wij die ontwerpen."
          img="/img/ref-3.webp" />
        <section className="day projects" data-theme="light" aria-labelledby="proj-grid-title">
          <div className="container">
            <div className="section-head section-head--split">
              <div>
                <span className="label">Impressies</span>
                <h2 className="h2" id="proj-grid-title" data-reveal="">Licht, strak <em className="serif-italic">en stil.</em></h2>
              </div>
              <p className="lead lead--day" data-reveal="">
                Voorbeeldweergave: dit zijn sfeerbeelden, geen klantprojecten. Echte projecten tonen wij hier alleen met toestemming van de bewoners.
              </p>
            </div>
            <Grid list={items.slice(0, 3)} />
            <Grid list={items.slice(3)} flip />
          </div>
        </section>
        <ServiceTiles title="Begin aan " italic="uw eigen project." />
      </main>
    </SiteFrame>
  );
}
