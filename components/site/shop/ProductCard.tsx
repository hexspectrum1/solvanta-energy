import { productUrl, type Product } from '@/lib/site/catalog';
import { formatEur } from '@/lib/site/format';
import { ProductPhoto } from './ProductPhoto';

/** Server-rendered twin of cardHTML() in lib/site/js/shop.js. Keep the two in sync until phase 3. */
export function ProductCard({ p }: { p: Product }) {
  const url = productUrl(p);
  return (
    <article className="product-card" data-id={p.id} data-glow="">
      <div className="product-media">
        <a className="product-media-link" href={url} tabIndex={-1} aria-hidden="true">
          <ProductPhoto p={p} />
        </a>
        <div className="product-badges">
          {p.badges.map((b) => (
            <span key={b.t} className={b.eco ? 'tag tag--eco' : 'tag'}>{b.t}</span>
          ))}
        </div>
        <button className="product-peek" type="button" data-quick={p.id} aria-label={`Snel bekijken: ${p.name}`}>
          <svg aria-hidden="true"><use href="#i-eye" /></svg>
          <span>Snel bekijken</span>
        </button>
      </div>
      <div className="product-body">
        <div className="product-title">
          <span className="product-cat">{p.catLabel}</span>
          <h3 className="product-name"><a href={url}>{p.name}</a></h3>
        </div>
        <ul className="product-specs">
          {p.specs.map(([v, l]) => (
            <li key={l}><b>{v}</b><span>{l}</span></li>
          ))}
        </ul>
        <div className="product-price">
          <span className="price">{formatEur(p.price)}</span>
          <small>{p.unit} · incl. btw</small>
        </div>
        <div className="product-actions">
          <a className="detail-btn" href={url}>
            Bekijk details<svg aria-hidden="true"><use href="#i-arrow" /></svg>
          </a>
          <button className="add-btn" type="button" data-add={p.id} aria-label={`${p.name} toevoegen aan winkelwagen`}>
            <svg aria-hidden="true"><use href="#i-plus" /></svg>
            <span>Toevoegen</span>
          </button>
        </div>
      </div>
    </article>
  );
}
