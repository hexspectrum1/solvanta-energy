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

// All stylesheets above are applied: lift the inline boot screen.
document.documentElement.classList.add('sv-ready');

import { injectShell } from './js/shell.js';
import { initSmoothScroll, scrollToEl, ScrollTrigger } from './js/smooth.js';
import { initHero } from './js/hero.js';
import { initHeader, initReveals, initStory, initPanel, initSunrise, initProcess, initMonitor } from './js/scenes.js';
import { initShop } from './js/shop.js';
import { initCalculator } from './js/calculator.js';
import { initForms } from './js/forms.js';
import { initQuote } from './js/quote.js';
import { initFx, renderReviews } from './js/fx.js';

injectShell({ home: true });
renderReviews();
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

initSmoothScroll();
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

if (import.meta.env.DEV) {
  window.ST = ScrollTrigger;
  import('./js/smooth.js').then((m) => (window.__lenis = m.lenis));
}

// Recalculate once fonts and images have settled.
document.fonts?.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
  // Arriving from a sub-page with a hash (e.g. /#producten): jump once pins are measured.
  const target = location.hash && document.querySelector(location.hash);
  if (target) setTimeout(() => scrollToEl(target), 350);
});
