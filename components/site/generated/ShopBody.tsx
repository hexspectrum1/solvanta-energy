// AUTO-GENERATED from the legacy Vite markup (phase 1 port). Safe to edit by hand from here on.
export default function ShopBody() {
  return (
    <>
    <a className="skip-link" href="#main">
      Direct naar de inhoud
    </a>
    <div className="grain" aria-hidden="true" />
    <main id="main">
      <section className="page-hero shop-hero" aria-labelledby="shop-hero-title">
        <div className="shop-hero-glow" aria-hidden="true" />
        <div className="container shop-hero-grid">
          <div className="shop-hero-copy">
            <span className="label">
              Webwinkel
            </span>
            <h1 className="h-display" id="shop-hero-title" data-reveal="">
              {"Alles voor uw "}
              <em className="serif-italic">
                eigen centrale.
              </em>
            </h1>
            <p className="lead" data-reveal="">
              Panelen, batterijen, omvormers en laadpalen, gekozen op rendement en levensduur. Elke bestelling wordt eerst gecontroleerd door een adviseur.
            </p>
            <ul className="hero-trust" data-reveal="">
              <li>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                Gratis dakscan
              </li>
              <li>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                Eigen monteurs
              </li>
              <li>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                Betalen na oplevering
              </li>
            </ul>
          </div>
          <div className="shop-hero-stack" aria-hidden="true">
            <figure className="float float--a" data-parallax="10">
              <img src="/img/products/p1.webp" alt="" width="1200" height="900" />
            </figure>
            <figure className="float float--b" data-parallax="-14">
              <img src="/img/products/p5.webp" alt="" width="1200" height="900" />
            </figure>
            <figure className="float float--c" data-parallax="18">
              <img src="/img/products/p8.webp" alt="" width="1200" height="900" />
            </figure>
          </div>
        </div>
      </section>
      <section className="day cat-section" data-theme="light" aria-labelledby="cat-title">
        <div className="container">
          <h2 className="visually-hidden" id="cat-title">
            Categorieën
          </h2>
          <div className="cat-tiles">
            <a className="cat-tile" href="?categorie=panelen" data-cat-tile="panelen">
              <img src="/img/products/p1.webp" alt="" loading="lazy" />
              <span className="mono">
                01
              </span>
              <b>
                Zonnepanelen
              </b>
              <small>
                3 modellen
              </small>
            </a>
            {" "}
            <a className="cat-tile" href="?categorie=batterijen" data-cat-tile="batterijen">
              <img src="/img/products/p4.webp" alt="" loading="lazy" />
              <span className="mono">
                02
              </span>
              <b>
                Thuisbatterijen
              </b>
              <small>
                2 modellen
              </small>
            </a>
            {" "}
            <a className="cat-tile" href="?categorie=omvormers" data-cat-tile="omvormers">
              <img src="/img/products/p6.webp" alt="" loading="lazy" />
              <span className="mono">
                03
              </span>
              <b>
                Omvormers
              </b>
              <small>
                2 modellen
              </small>
            </a>
            {" "}
            <a className="cat-tile" href="?categorie=laadpalen" data-cat-tile="laadpalen">
              <img src="/img/products/p8.webp" alt="" loading="lazy" />
              <span className="mono">
                04
              </span>
              <b>
                Laadpalen
              </b>
              <small>
                1 model
              </small>
            </a>
            {" "}
            <a className="cat-tile" href="?categorie=pakketten" data-cat-tile="pakketten">
              <img src="/img/ref-3.webp" alt="" loading="lazy" />
              <span className="mono">
                05
              </span>
              <b>
                Pakketten
              </b>
              <small>
                Incl. installatie
              </small>
            </a>
          </div>
        </div>
      </section>
      <section className="day shop shop--page" id="catalogus" data-theme="light" aria-labelledby="catalog-title">
        <div className="container">
          <div className="shop-head">
            <h2 className="h2" id="catalog-title" data-reveal="">
              {"Ons "}
              <em className="serif-italic">
                assortiment.
              </em>
            </h2>
            <span className="shop-count mono" id="shop-count" aria-live="polite" />
          </div>
          <div className="shop-toolbar">
            <div className="chips" role="group" aria-label="Filter op categorie" id="shop-filters" />
            <label className="sort">
              <span className="visually-hidden">
                Sorteren
              </span>
              {" "}
              <select id="shop-sort">
                <option value="featured">
                  Aanbevolen
                </option>
                <option value="price-asc">
                  Prijs: laag naar hoog
                </option>
                <option value="price-desc">
                  Prijs: hoog naar laag
                </option>
              </select>
            </label>
          </div>
          <div className="product-grid" id="product-grid" aria-live="polite" />
        </div>
      </section>
      <section className="day help-band" data-theme="light" aria-labelledby="help-title">
        <div className="container">
          <div className="help-card" data-reveal="">
            <div className="help-sun" aria-hidden="true" />
            <div>
              <span className="label">
                Persoonlijk advies
              </span>
              <h2 className="h2" id="help-title">
                {"Twijfelt u over de "}
                <em className="serif-italic">
                  juiste combinatie?
                </em>
              </h2>
              <p>
                Bereken eerst wat uw dak oplevert, of laat een adviseur gratis meekijken. U zit nergens aan vast.
              </p>
            </div>
            <div className="help-actions">
              <a className="btn" href="/#calculator">
                {"Bereken uw besparing "}
                <svg className="arrow" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
              {" "}
              <a className="btn btn--ghost" href="/contact">
                Gratis advies
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
