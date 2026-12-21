import { ProductCard } from '@/components/site/shop/ProductCard';
import { products } from '@/lib/site/catalog';
import type { Service } from '@/lib/site/content/services';
import { FaqSection, PhotoHero, PointsSection, ServiceTiles } from './blocks';

export function ServicePage({ s }: { s: Service }) {
  const items = products.filter((p) => s.productCats.includes(p.cat)).slice(0, 3);
  return (
    <>
      <a className="skip-link" href="#main">Direct naar de inhoud</a>
      <div className="grain" aria-hidden="true" />
      <main id="main">
        <PhotoHero id="svc-title" {...s.hero}>
          {s.shopLink ? (
            <a className="btn btn--ghost" href={s.shopLink}>Bekijk de producten</a>
          ) : (
            <a className="btn btn--ghost" href="/dakscan">Over de gratis dakscan</a>
          )}
        </PhotoHero>
        <PointsSection id="svc-points-title" label={s.nav} {...s.intro} points={s.points} />
        {items.length > 0 && (
          <section className="day svc-products" data-theme="light" aria-labelledby="svc-prod-title">
            <div className="container">
              <div className="pdp-rel-head">
                <h2 className="h2" id="svc-prod-title" data-reveal="">Uit onze <em className="serif-italic">webwinkel.</em></h2>
                {s.shopLink && <a className="btn btn--dark" href={s.shopLink}>Alle {s.nav.toLowerCase()}</a>}
              </div>
              <div className="product-grid">
                {items.map((p) => <ProductCard key={p.id} p={p} />)}
              </div>
              <p className="svc-note">Productgegevens en prijzen zijn illustratief (demo). Prijzen incl. btw; u betaalt pas na akkoord op de definitieve offerte.</p>
            </div>
          </section>
        )}
        <FaqSection id="svc-faq-title" faq={s.faq} />
        <ServiceTiles exclude={s.slug} />
      </main>
    </>
  );
}
