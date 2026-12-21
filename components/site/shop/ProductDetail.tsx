import { products, type Product } from '@/lib/site/catalog';
import { formatEur } from '@/lib/site/format';
import { ProductCard } from './ProductCard';
import { ProductPhoto } from './ProductPhoto';

const CONTEXT: Record<string, { img: string; alt: string }> = {
  panelen: { img: '/img/ref-1.webp', alt: 'Full black zonnepanelen op een modern huis in avondlicht' },
  batterijen: { img: '/img/garage.webp', alt: 'Thuisbatterij en omvormer netjes gemonteerd in een garage' },
  omvormers: { img: '/img/garage.webp', alt: 'Omvormer en thuisbatterij aan een houten wand in de garage' },
  laadpalen: { img: '/img/ref-3.webp', alt: 'Villa met zonnepanelen in warm avondlicht' },
  pakketten: { img: '/img/ref-4.webp', alt: 'Monteur plaatst een zonnepaneel op een schuin dak' },
};

/** Server-rendered product detail page (was built in the browser by src/page.js). */
export function ProductDetail({ p }: { p: Product }) {
  const context = CONTEXT[p.cat] ?? CONTEXT.pakketten;
  const related = products.filter((x) => x.id !== p.id && (x.cat === p.cat || x.cat === 'pakketten')).slice(0, 3);
  const vatNote = p.cat === 'panelen' || p.cat === 'pakketten' ? '0% btw bij woningen' : 'incl. 21% btw';
  const whatsapp = `https://wa.me/31200000000?text=${encodeURIComponent(`Hallo Solvanta, ik heb een vraag over de ${p.name}.`)}`;

  return (
    <div id="product-root">
      <section className="pdp container">
        <nav className="crumbs glass-light" aria-label="Kruimelpad">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/producten">Webwinkel</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{p.name}</span>
        </nav>
        <div className="pdp-grid">
          <div className="pdp-gallery">
            <div className="pdp-main" id="pdp-main">
              <ProductPhoto p={p} eager />
            </div>
            <div className="pdp-thumbs" role="group" aria-label="Afbeeldingen">
              <button type="button" className="is-active" data-src={p.img} data-alt={p.name} aria-label="Productfoto">
                <ProductPhoto p={p} />
              </button>
              <button type="button" data-src={context.img} data-alt={context.alt} aria-label="Sfeerbeeld">
                <img src={context.img} alt="" loading="lazy" />
              </button>
              <button type="button" data-src="/img/ref-4.webp" data-alt="Monteur van Solvanta aan het werk op een dak" aria-label="Installatie">
                <img src="/img/ref-4.webp" alt="" loading="lazy" />
              </button>
            </div>
          </div>
          <aside className="pdp-buy glass-light">
            <span className="label">{p.catLabel}</span>
            <h1 className="pdp-title">{p.name}</h1>
            <div className="pdp-badges">
              {p.badges.map((b) => (
                <span key={b.t} className={b.eco ? 'tag tag--eco' : 'tag'}>{b.t}</span>
              ))}
            </div>
            <ul className="pdp-specs">
              {p.specs.map(([v, l]) => (
                <li key={l}><b>{v}</b><span>{l}</span></li>
              ))}
            </ul>
            <div className="pdp-price">
              <span className="price">{formatEur(p.price)}</span>
              <span className="pdp-unit">{p.unit} · {vatNote}</span>
            </div>
            <div className="pdp-actions">
              <div className="qty qty--lg" role="group" aria-label="Aantal">
                <button type="button" data-pdp-dec="" aria-label="Eén minder">
                  <svg width="16" height="16" aria-hidden="true"><use href="#i-minus" /></svg>
                </button>
                <output id="pdp-qty">{p.cat === 'panelen' ? 10 : 1}</output>
                <button type="button" data-pdp-inc="" aria-label="Eén meer">
                  <svg width="16" height="16" aria-hidden="true"><use href="#i-plus" /></svg>
                </button>
              </div>
              <button className="btn btn--grow" type="button" id="pdp-add" data-id={p.id}>
                In winkelwagen <svg className="arrow" aria-hidden="true"><use href="#i-arrow" /></svg>
              </button>
            </div>
            <a className="btn btn--dark btn--block" href={whatsapp} target="_blank" rel="noopener">
              <svg aria-hidden="true"><use href="#i-whatsapp" /></svg>Vraag advies via WhatsApp
            </a>
            <ul className="pdp-trust">
              <li><svg aria-hidden="true"><use href="#i-shield" /></svg>Geleverd en geïnstalleerd door eigen monteurs</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>U betaalt pas na akkoord op de definitieve offerte</li>
              <li><svg aria-hidden="true"><use href="#i-sun" /></svg>Gratis dakscan bij elke bestelling</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="pdp-details container" aria-labelledby="pdp-spec-title">
        <div className="pdp-feature glass-light" data-reveal="">
          <span className="label">Waarom deze keuze</span>
          <h2 className="h2">Gemaakt voor het <em className="serif-italic">Hollandse dak.</em></h2>
          <ul className="qv-features pdp-features">
            {p.features.map((f) => (
              <li key={f}><svg aria-hidden="true"><use href="#i-check" /></svg>{f}</li>
            ))}
          </ul>
        </div>
        <div className="pdp-table glass-light" data-reveal="">
          <h2 className="h3" id="pdp-spec-title">Specificaties</h2>
          <table className="spec-table">
            <tbody>
              {p.table.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="pdp-steps container" aria-labelledby="pdp-steps-title">
        <h2 className="h2" id="pdp-steps-title" data-reveal="">Van bestelling tot <em className="serif-italic">eerste kWh.</em></h2>
        <ol className="pdp-step-list">
          <li className="glass-light" data-reveal=""><span className="mono">01</span><h3>Aanvraag</h3><p>U stelt uw pakket samen en verstuurt de aanvraag. Nog geen betaling.</p></li>
          <li className="glass-light" data-reveal=""><span className="mono">02</span><h3>Dakscan &amp; offerte</h3><p>Binnen twee werkdagen een legplan en vaste prijs.</p></li>
          <li className="glass-light" data-reveal=""><span className="mono">03</span><h3>Installatie</h3><p>Eigen monteurs, meestal binnen één dag klaar.</p></li>
          <li className="glass-light" data-reveal=""><span className="mono">04</span><h3>Opwekken</h3><p>Live inzicht in de Solvanta-app vanaf dag één.</p></li>
        </ol>
      </section>

      <section className="pdp-related container" aria-labelledby="pdp-rel-title">
        <div className="pdp-rel-head">
          <h2 className="h2" id="pdp-rel-title">Past er <em className="serif-italic">goed bij.</em></h2>
          <a className="link-arrow" href="/producten">Hele webwinkel <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
        </div>
        <div className="product-grid">
          {related.map((r) => (
            <ProductCard key={r.id} p={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
