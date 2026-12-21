// Client-side boot for every public page. Replaces the old Vite entries
// (src/main.js for home, src/page.js for sub-pages). The markup itself is
// server-rendered by Next.js; this only wires up behaviour and motion.
import { markActiveNav } from './js/shell.js';
import { initSmoothScroll, scrollToEl, ScrollTrigger } from './js/smooth.js';
import { initHero } from './js/hero.js';
import { initHeader, initReveals, initStory, initPanel, initSunrise, initProcess, initMonitor } from './js/scenes.js';
import { initShop, addToCart, openCart } from './js/shop.js';
import { initCalculator } from './js/calculator.js';
import { initForms } from './js/forms.js';
import { initQuote } from './js/quote.js';
import { initFx, renderReviews } from './js/fx.js';

let booted = false;

export function boot(page) {
  // React may run effects twice in development; the scripts must only start once per page load.
  if (booted) return;
  booted = true;

  markActiveNav(page);
  renderReviews();
  initSmoothScroll();

  if (page === 'home') {
    initHero();
    initShop();
    initCalculator();
    initForms();
    initQuote();
    // Order matters: pinned scenes are created top-to-bottom so ScrollTrigger spacing is correct.
    initStory();
    initPanel();
    initSunrise();
    initProcess();
    initMonitor();
    initHeader(); // after pinned scenes so light-section triggers include pin spacing
    initFx(); // after pins; splits headings before the generic reveal batch
    initReveals();
    const settle = () => {
      ScrollTrigger.refresh();
      // Arriving from another page with a hash (e.g. /#calculator): jump once pins are measured.
      const target = location.hash && document.querySelector(location.hash);
      if (target) setTimeout(() => scrollToEl(target), 350);
    };
    // Next.js hydrates after the load event has often already fired: run now in that case.
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });
  } else {
    if (page === 'product') initProductPage();
    initShop();
    initForms();
    initQuote();
    initHeader();
    initFx();
    initReveals();
  }

  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  if (process.env.NODE_ENV === 'development') {
    window.ST = ScrollTrigger;
    import('./js/smooth.js').then((m) => (window.__lenis = m.lenis));
  }
}

/** Product detail page: gallery thumbnails, quantity stepper, add to cart. */
function initProductPage() {
  const root = document.getElementById('product-root');
  if (!root) return;
  const main = document.getElementById('pdp-main');
  const thumbs = root.querySelectorAll('.pdp-thumbs button');
  thumbs.forEach((b) =>
    b.addEventListener('click', () => {
      thumbs.forEach((x) => x.classList.toggle('is-active', x === b));
      main.innerHTML = '';
      const img = document.createElement('img');
      img.src = b.dataset.src;
      img.alt = b.dataset.alt;
      main.appendChild(img);
    })
  );

  const out = document.getElementById('pdp-qty');
  const add = document.getElementById('pdp-add');
  if (!out || !add) return;
  root.querySelector('[data-pdp-inc]')?.addEventListener('click', () => (out.textContent = String(Math.min(99, +out.textContent + 1))));
  root.querySelector('[data-pdp-dec]')?.addEventListener('click', () => (out.textContent = String(Math.max(1, +out.textContent - 1))));
  add.addEventListener('click', () => {
    addToCart(add.dataset.id, +out.textContent, { silent: true });
    openCart();
  });
}
