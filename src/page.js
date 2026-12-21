// Entry for sub-pages: product detail, privacy, voorwaarden, 404.
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import 'lenis/dist/lenis.css';

import './css/tokens.css';
import './css/base.css';
import './css/components.css';
import './css/sections.css';
import './css/theme.css';
import './css/upgrade.css';
import './css/pages.css';

// All stylesheets above are applied: lift the inline boot screen.
document.documentElement.classList.add('sv-ready');

import { injectShell } from './js/shell.js';
import { initSmoothScroll, ScrollTrigger } from './js/smooth.js';
import { initHeader, initReveals } from './js/scenes.js';
import { initShop, photo, cardHTML } from './js/shop.js';
import { initQuote } from './js/quote.js';
import { initFx, renderReviews } from './js/fx.js';
import { initForms } from './js/forms.js';
import { byId, products } from './data/products.js';
import { fmt } from './js/utils.js';

const page = document.body.dataset.page;

if (page === 'product') renderProduct();

injectShell({ home: false });
renderReviews();
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
initSmoothScroll();
initShop();
initForms();
initQuote();
initHeader();
initFx();
initReveals();
document.fonts?.ready.then(() => ScrollTrigger.refresh());

function renderProduct() {
  const id = new URLSearchParams(location.search).get('id');
  const p = byId[id];
  const root = document.getElementById('product-root');
  if (!p) {
    document.title = 'Product niet gevonden — Solvanta Energy';
    root.innerHTML = `
      <section class="pdp-missing container">
        <span class="label">Webwinkel</span>
        <h1 class="h1">Dit product bestaat <em class="serif-italic">niet (meer).</em></h1>
        <p class="lead lead--day">Misschien is de link verouderd. Bekijk ons actuele assortiment.</p>
        <a class="btn" href="webwinkel.html">Naar de webwinkel</a>
      </section>`;
    return;
  }

  document.title = `${p.name} — ${p.catLabel} | Solvanta Energy`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', `${p.name}: ${p.features.join('. ')}. ${fmt.eur(p.price)} ${p.unit}.`);

  const context = {
    panelen: { img: 'img/ref-1.webp', alt: 'Full black zonnepanelen op een modern huis in avondlicht' },
    batterijen: { img: 'img/garage.webp', alt: 'Thuisbatterij en omvormer netjes gemonteerd in een garage' },
    omvormers: { img: 'img/garage.webp', alt: 'Omvormer en thuisbatterij aan een houten wand in de garage' },
    laadpalen: { img: 'img/ref-3.webp', alt: 'Villa met zonnepanelen in warm avondlicht' },
    pakketten: { img: 'img/ref-4.webp', alt: 'Monteur plaatst een zonnepaneel op een schuin dak' },
  }[p.cat];

  const related = products.filter((x) => x.id !== p.id && (x.cat === p.cat || x.cat === 'pakketten')).slice(0, 3);

  root.innerHTML = `
    <section class="pdp container">
      <nav class="crumbs glass-light" aria-label="Kruimelpad">
        <a href="./">Home</a><span aria-hidden="true">/</span><a href="webwinkel.html">Webwinkel</a><span aria-hidden="true">/</span><span aria-current="page">${p.name}</span>
      </nav>
      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-main" id="pdp-main">${photo(p, true)}</div>
          <div class="pdp-thumbs" role="group" aria-label="Afbeeldingen">
            <button type="button" class="is-active" data-src="${p.img}" data-alt="${p.name}" aria-label="Productfoto">${photo(p)}</button>
            <button type="button" data-src="${context.img}" data-alt="${context.alt}" aria-label="Sfeerbeeld"><img src="${context.img}" alt="" loading="lazy" /></button>
            <button type="button" data-src="img/ref-4.webp" data-alt="Monteur van Solvanta aan het werk op een dak" aria-label="Installatie"><img src="img/ref-4.webp" alt="" loading="lazy" /></button>
          </div>
        </div>
        <aside class="pdp-buy glass-light">
          <span class="label">${p.catLabel}</span>
          <h1 class="pdp-title">${p.name}</h1>
          <div class="pdp-badges">${p.badges.map((b) => `<span class="tag${b.eco ? ' tag--eco' : ''}">${b.t}</span>`).join('')}</div>
          <ul class="pdp-specs">${p.specs.map(([v, l]) => `<li><b>${v}</b><span>${l}</span></li>`).join('')}</ul>
          <div class="pdp-price">
            <span class="price">${fmt.eur(p.price)}</span>
            <span class="pdp-unit">${p.unit} · ${p.cat === 'panelen' || p.cat === 'pakketten' ? '0% btw bij woningen' : 'incl. 21% btw'}</span>
          </div>
          <div class="pdp-actions">
            <div class="qty qty--lg" role="group" aria-label="Aantal">
              <button type="button" data-pdp-dec aria-label="Eén minder"><svg width="16" height="16" aria-hidden="true"><use href="#i-minus"/></svg></button>
              <output id="pdp-qty">${p.cat === 'panelen' ? 10 : 1}</output>
              <button type="button" data-pdp-inc aria-label="Eén meer"><svg width="16" height="16" aria-hidden="true"><use href="#i-plus"/></svg></button>
            </div>
            <button class="btn btn--grow" type="button" id="pdp-add">In winkelwagen <svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg></button>
          </div>
          <a class="btn btn--dark btn--block" href="https://wa.me/31200000000?text=${encodeURIComponent(`Hallo Solvanta, ik heb een vraag over de ${p.name}.`)}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-whatsapp"/></svg>Vraag advies via WhatsApp</a>
          <ul class="pdp-trust">
            <li><svg aria-hidden="true"><use href="#i-shield"/></svg>Geleverd en geïnstalleerd door eigen monteurs</li>
            <li><svg aria-hidden="true"><use href="#i-check"/></svg>U betaalt pas na akkoord op de definitieve offerte</li>
            <li><svg aria-hidden="true"><use href="#i-sun"/></svg>Gratis dakscan bij elke bestelling</li>
          </ul>
        </aside>
      </div>
    </section>

    <section class="pdp-details container" aria-labelledby="pdp-spec-title">
      <div class="pdp-feature glass-light" data-reveal>
        <span class="label">Waarom deze keuze</span>
        <h2 class="h2">Gemaakt voor het <em class="serif-italic">Hollandse dak.</em></h2>
        <ul class="qv-features pdp-features">${p.features.map((f) => `<li><svg aria-hidden="true"><use href="#i-check"/></svg>${f}</li>`).join('')}</ul>
      </div>
      <div class="pdp-table glass-light" data-reveal>
        <h2 class="h3" id="pdp-spec-title">Specificaties</h2>
        <table class="spec-table"><tbody>${p.table.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
      </div>
    </section>

    <section class="pdp-steps container" aria-labelledby="pdp-steps-title">
      <h2 class="h2" id="pdp-steps-title" data-reveal>Van bestelling tot <em class="serif-italic">eerste kWh.</em></h2>
      <ol class="pdp-step-list">
        <li class="glass-light" data-reveal><span class="mono">01</span><h3>Aanvraag</h3><p>U stelt uw pakket samen en verstuurt de aanvraag. Nog geen betaling.</p></li>
        <li class="glass-light" data-reveal><span class="mono">02</span><h3>Dakscan &amp; offerte</h3><p>Binnen twee werkdagen een legplan en vaste prijs.</p></li>
        <li class="glass-light" data-reveal><span class="mono">03</span><h3>Installatie</h3><p>Eigen monteurs, meestal binnen één dag klaar.</p></li>
        <li class="glass-light" data-reveal><span class="mono">04</span><h3>Opwekken</h3><p>Live inzicht in de Solvanta-app vanaf dag één.</p></li>
      </ol>
    </section>

    <section class="pdp-related container" aria-labelledby="pdp-rel-title">
      <div class="pdp-rel-head"><h2 class="h2" id="pdp-rel-title">Past er <em class="serif-italic">goed bij.</em></h2><a class="link-arrow" href="webwinkel.html">Hele webwinkel <svg aria-hidden="true"><use href="#i-arrow"/></svg></a></div>
      <div class="product-grid">${related.map(cardHTML).join('')}</div>
    </section>`;

  // Gallery
  const main = document.getElementById('pdp-main');
  root.querySelectorAll('.pdp-thumbs button').forEach((b) =>
    b.addEventListener('click', () => {
      root.querySelectorAll('.pdp-thumbs button').forEach((x) => x.classList.toggle('is-active', x === b));
      main.innerHTML = `<img src="${b.dataset.src}" alt="${b.dataset.alt}" />`;
    })
  );

  // Quantity + add
  const out = document.getElementById('pdp-qty');
  root.querySelector('[data-pdp-inc]').addEventListener('click', () => (out.textContent = Math.min(99, +out.textContent + 1)));
  root.querySelector('[data-pdp-dec]').addEventListener('click', () => (out.textContent = Math.max(1, +out.textContent - 1)));
  root.querySelector('#pdp-add').addEventListener('click', async () => {
    const { addToCart, openCart } = await import('./js/shop.js');
    addToCart(p.id, +out.textContent, { silent: true });
    openCart();
  });
}

if (import.meta.env.DEV) {
  window.ST = ScrollTrigger;
  import('./js/smooth.js').then((m) => (window.__lenis = m.lenis));
}
