import type { Faq, Service, ServicePoint } from '@/lib/site/content/services';
import { services } from '@/lib/site/content/services';

const Arrow = () => (
  <svg className="arrow" aria-hidden="true"><use href="#i-arrow" /></svg>
);

/** Full-height dark photo hero, same look as the "Over ons" hero. */
export function PhotoHero({ id, label, title, italic, lead, img, imgPos, children }: {
  id: string; label: string; title: string; italic: string; lead: string; img: string; imgPos?: string; children?: React.ReactNode;
}) {
  return (
    <section className="page-hero about-hero svc-hero" aria-labelledby={id}>
      <div className="about-hero-media" aria-hidden="true">
        <img src={img} alt="" width="1600" height="900" data-parallax="8" fetchPriority="high" style={imgPos ? { objectPosition: imgPos } : undefined} />
      </div>
      <div className="container about-hero-copy">
        <span className="label">{label}</span>
        <h1 className="h-display" id={id} data-reveal="">
          {title}<em className="serif-italic">{italic}</em>
        </h1>
        <p className="lead" data-reveal="">{lead}</p>
        <div className="svc-hero-ctas" data-reveal="">
          <a className="btn" href="/contact">Gratis offerte aanvragen <Arrow /></a>
          {children}
        </div>
      </div>
    </section>
  );
}

export function PointsSection({ id, label, title, italic, text, points }: {
  id: string; label: string; title: string; italic: string; text: string; points: ServicePoint[];
}) {
  return (
    <section className="day values" data-theme="light" aria-labelledby={id}>
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <span className="label">{label}</span>
            <h2 className="h2" id={id} data-reveal="">
              {title}<em className="serif-italic">{italic}</em>
            </h2>
          </div>
          <p className="lead lead--day" data-reveal="">{text}</p>
        </div>
        <div className="value-grid">
          {points.map((pt, i) => (
            <article key={pt.title} className="value-card value-card--light" data-reveal="">
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <svg aria-hidden="true"><use href={`#${pt.icon}`} /></svg>
              <h3>{pt.title}</h3>
              <p>{pt.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ id, faq }: { id: string; faq: Faq[] }) {
  return (
    <section className="day faq" data-theme="light" aria-labelledby={id}>
      <div className="container faq-grid">
        <div>
          <span className="label">Veelgestelde vragen</span>
          <h2 className="h2" id={id} data-reveal="">Goed om te <em className="serif-italic">weten.</em></h2>
          <p className="lead lead--day">
            Staat uw vraag er niet bij? Bel ons op <a href="tel:+31200000000">+31 20 000 0000</a>.
          </p>
        </div>
        <div className="accordion">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Photo tiles linking to the other service pages. */
export function ServiceTiles({ exclude, title = 'Meer van ', italic = 'Solvanta.', label = 'Onze diensten', className = '' }: { exclude?: string; title?: string; italic?: string; label?: string; className?: string }) {
  const list: Service[] = services.filter((s) => s.slug !== exclude);
  return (
    <section className={`day svc-more ${className}`.trim()} data-theme="light" aria-labelledby="svc-more-title">
      <div className="container">
        <div className="section-head">
          <span className="label">{label}</span>
          <h2 className="h2" id="svc-more-title" data-reveal="">{title}<em className="serif-italic">{italic}</em></h2>
        </div>
        <div className="cat-tiles svc-tiles">
          {list.map((s, i) => (
            <a key={s.slug} className="cat-tile" href={`/${s.slug}`}>
              <img src={s.tile ?? s.hero.img} alt="" loading="lazy" width="800" height="600" />
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{s.nav}</b>
              <small>{s.hero.label === s.nav ? 'Meer informatie' : s.hero.label}</small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
