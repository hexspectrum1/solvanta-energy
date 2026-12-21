import type { ReactNode } from 'react';

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Same layout as the privacy and terms pages: crumbs, header, table of contents, glass article. */
export function LegalPage({ title, crumb, lead, sections }: { title: string; crumb: string; lead: string; sections: LegalSection[] }) {
  return (
    <>
      <a className="skip-link" href="#main">Direct naar de inhoud</a>
      <div className="grain" aria-hidden="true" />
      <main id="main" className="day sub-main" data-theme="light">
        <section className="legal container">
          <nav className="crumbs glass-light" aria-label="Kruimelpad">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{crumb}</span>
          </nav>
          <header className="legal-head">
            <span className="label">Juridisch</span>
            <h1 className="h1">{title}</h1>
            <p className="lead lead--day">{lead}</p>
            <p className="legal-demo">Concepttekst voor een fictief bedrijf. Laat deze tekst juridisch controleren voordat u hem gebruikt.</p>
          </header>
          <div className="legal-layout">
            <nav className="legal-toc glass-light" aria-label="Inhoud">
              {sections.map((s, i) => (
                <a key={s.id} href={`#${s.id}`}>{i + 1}. {s.title}</a>
              ))}
            </nav>
            <article className="legal-body glass-light">
              {sections.map((s, i) => (
                <div key={s.id}>
                  <h2 id={s.id}>{i + 1}. {s.title}</h2>
                  {s.body}
                </div>
              ))}
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
