import { gsap } from './smooth.js';
import { $, fmt, reduceMotion } from './utils.js';
import { addToCart, openCart } from './shop.js';

const YIELD_PER_WP = 0.85; // kWh per Wp per jaar (NL gemiddelde)
const PANEL_WP = 430;
const FEED_IN = 0.07; // € per kWh teruglevering na einde saldering
const MONTH_YIELD = [0.025, 0.045, 0.08, 0.115, 0.135, 0.135, 0.135, 0.115, 0.09, 0.065, 0.035, 0.025];
const MONTH_USE = [0.1, 0.09, 0.09, 0.08, 0.075, 0.07, 0.07, 0.07, 0.075, 0.085, 0.095, 0.1];

export function initCalculator() {
  const usage = $('#r-usage');
  const panels = $('#r-panels');
  const price = $('#r-price');
  const battery = $('#r-battery');
  const bars = $('#c-bars');
  bars.innerHTML = MONTH_YIELD.map(() => '<div class="bar"><i class="y"></i><i class="u"></i></div>').join('');
  const barEls = [...bars.children];

  const shown = { saving: 0 };
  const savingEl = $('#c-saving');

  const fill = (r) => r.style.setProperty('--fill', `${((r.value - r.min) / (r.max - r.min)) * 100}%`);

  function update() {
    [usage, panels, price].forEach(fill);
    const U = Number(usage.value);
    const N = Number(panels.value);
    const P = Number(price.value);
    const B = battery.checked;

    $('#o-usage').textContent = `${fmt.num(U)} kWh`;
    $('#o-panels').textContent = N;
    $('#o-price').textContent = fmt.eur2(P);

    const Y = N * PANEL_WP * YIELD_PER_WP;
    const share = B ? 0.72 : 0.36; // deel van opwek dat direct gebruikt wordt
    const self = Math.min(Y * share, U * (B ? 0.8 : 0.48));
    const exp = Math.max(0, Y - self);
    const saving = self * P + exp * FEED_IN;
    const cost = N * 345 + 1500 + (B ? 5990 : 0);
    const payback = saving > 0 ? cost / saving : 0;

    $('#c-yield').textContent = `${fmt.num(Y)} kWh`;
    $('#c-self').textContent = `${Math.round((self / Y) * 100)}%`;
    $('#c-cost').textContent = fmt.eur(cost);
    $('#c-payback').textContent = `${fmt.num1(payback)} jaar`;

    if (reduceMotion) savingEl.textContent = fmt.eur(saving);
    else
      gsap.to(shown, {
        saving,
        duration: 0.8,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: () => (savingEl.textContent = fmt.eur(shown.saving)),
      });

    const maxV = Math.max(...MONTH_YIELD.map((m) => m * Y), ...MONTH_USE.map((m) => m * U));
    barEls.forEach((b, i) => {
      b.children[0].style.height = `${((MONTH_YIELD[i] * Y) / maxV) * 100}%`;
      b.children[1].style.height = `${((MONTH_USE[i] * U) / maxV) * 100}%`;
    });
  }

  [usage, panels, price, battery].forEach((el) => el.addEventListener('input', update));
  update();

  $('#calc-to-cart').addEventListener('click', () => {
    const N = Number(panels.value);
    const B = battery.checked;
    addToCart('aurora-430', N, { silent: true });
    addToCart(B || N > 10 ? 'flux-5' : 'flux-36', 1, { silent: true });
    if (B) addToCart('haven-10', 1, { silent: true });
    openCart();
  });
}
