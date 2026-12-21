import { AreaCards } from './AreaCards';

export function AreasBand({ current, title = 'Ons ', italic = 'werkgebied.' }: { current?: string; title?: string; italic?: string }) {
  return (
    <section className="about-intro svc-areas-band" aria-labelledby="areas-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <span className="label">Werkgebied</span>
            <h2 className="h2" id="areas-title" data-reveal="">{title}<em className="serif-italic">{italic}</em></h2>
          </div>
          <p className="lead" data-reveal="">
            Wij installeren in en rond Amsterdam, Rotterdam, Utrecht en Den Haag. Twijfelt u of uw adres erbinnen valt? Neem gerust contact op.
          </p>
        </div>
        <AreaCards current={current} />
      </div>
    </section>
  );
}
