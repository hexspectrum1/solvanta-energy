// Animated 3-step quote wizard ("Gratis offerte").
// mode 'cart'    → inside the checkout dialog, summarises the cart.
// mode 'contact' → standalone on the home contact section and contact page.
import { gsap } from './smooth.js';
import { lockScroll } from './smooth.js';
import { $, $$, fmt, reduceMotion } from './utils.js';
import { validateForm } from './forms.js';
import { cartLines, cartTotal, clearCart, closeCart, photo } from './shop.js';

const STEPS = ['Uw wensen', 'Uw gegevens', 'Controleren'];

const interests = [
  ['zonnepanelen', 'Zonnepanelen', 'i-sun'],
  ['thuisbatterij', 'Thuisbatterij', 'i-bolt'],
  ['laadpaal', 'Laadpaal', 'i-plug'],
  ['advies', 'Eerst advies', 'i-leaf'],
];
const roofs = [
  ['Schuin dak', '<path d="M4 26 20 10l16 16" /><path d="M8 22v8h24v-8" />'],
  ['Plat dak', '<path d="M5 14h30" /><path d="M8 14v16h24V14" />'],
  ['Weet ik niet', '<circle cx="20" cy="19" r="11" /><path d="M16.5 16a3.6 3.6 0 1 1 5 3.3c-1 .5-1.5 1.2-1.5 2.4M20 25.5v.3" />'],
];
const plans = ['Zo snel mogelijk', 'Binnen 3 maanden', 'Ik oriënteer me'];

export function wizardHTML(mode) {
  const id = (s) => `q-${mode}-${s}`;
  const pick = (type, name, value, inner, cls = '') =>
    `<label class="pick ${cls}"><input type="${type}" name="${name}" value="${value}" /><span class="pick-ui">${inner}</span></label>`;

  return `
  <form class="quote" data-quote="${mode}" novalidate>
    <div class="quote-top">
      <ol class="quote-steps" aria-hidden="true">${STEPS.map((s, i) => `<li${i === 0 ? ' class="is-active"' : ''}><i>${i + 1}</i><span>${s}</span></li>`).join('')}</ol>
      <div class="quote-bar"><i></i></div>
      <p class="visually-hidden" aria-live="polite" data-q-live>Stap 1 van 3: ${STEPS[0]}</p>
    </div>

    <div class="quote-viewport">
      <div class="quote-step is-active" data-step="0" role="group" aria-label="${STEPS[0]}">
        ${
          mode === 'contact'
            ? `<p class="quote-q" id="${id('int')}">Waar bent u in geïnteresseerd?</p>
        <div class="pick-grid" role="group" aria-labelledby="${id('int')}">
          ${interests.map(([v, t, icon]) => pick('checkbox', 'interesse', t, `<svg aria-hidden="true"><use href="#${icon}"/></svg><b>${t}</b><em class="pick-tick" aria-hidden="true"></em>`, 'pick--card')).join('')}
        </div>`
            : ''
        }
        <p class="quote-q" id="${id('roof')}">Wat voor dak heeft u?</p>
        <div class="pick-row" role="radiogroup" aria-labelledby="${id('roof')}">
          ${roofs.map(([t, svg]) => pick('radio', 'dak', t, `<svg viewBox="0 0 40 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${svg}</svg><b>${t}</b>`, 'pick--roof')).join('')}
        </div>
        <p class="quote-q" id="${id('plan')}">Wanneer wilt u starten?</p>
        <div class="pick-chips" role="radiogroup" aria-labelledby="${id('plan')}">
          ${plans.map((t) => pick('radio', 'planning', t, t, 'pick--chip')).join('')}
        </div>
        <p class="field-error quote-err" aria-live="polite" data-q-err></p>
      </div>

      <div class="quote-step" data-step="1" role="group" aria-label="${STEPS[1]}" hidden>
        <div class="form-grid">
          <div class="field full">
            <input id="${id('name')}" name="naam" placeholder=" " autocomplete="name" required />
            <label for="${id('name')}">Naam</label>
            <p class="field-error" aria-live="polite"></p>
          </div>
          <div class="field">
            <input id="${id('email')}" name="email" type="email" placeholder=" " autocomplete="email" required />
            <label for="${id('email')}">E-mailadres</label>
            <p class="field-error" aria-live="polite"></p>
          </div>
          <div class="field">
            <input id="${id('postcode')}" name="postcode" placeholder=" " autocomplete="postal-code" required data-type="postcode" />
            <label for="${id('postcode')}">Postcode</label>
            <p class="field-error" aria-live="polite"></p>
          </div>
          <div class="field full">
            <input id="${id('phone')}" name="telefoon" type="tel" placeholder=" " autocomplete="tel" data-type="phone" />
            <label for="${id('phone')}">Telefoonnummer (optioneel)</label>
            <p class="field-error" aria-live="polite"></p>
          </div>
          ${
            mode === 'contact'
              ? `<div class="field full">
            <textarea id="${id('msg')}" name="bericht" placeholder=" "></textarea>
            <label for="${id('msg')}">Uw vraag of opmerking (optioneel)</label>
            <p class="field-error"></p>
          </div>`
              : ''
          }
        </div>
      </div>

      <div class="quote-step" data-step="2" role="group" aria-label="${STEPS[2]}" hidden>
        <p class="quote-q">Klopt alles?</p>
        <dl class="quote-review" data-q-review></dl>
        <div class="full">
          <label class="check"><input type="checkbox" name="privacy" required /><span>Ik ga akkoord met de verwerking van mijn gegevens volgens de <a href="privacy.html" target="_blank">privacyverklaring</a>.</span></label>
          <p class="field-error" aria-live="polite"></p>
        </div>
      </div>
    </div>

    <div class="quote-nav">
      <button class="quote-back" type="button" data-q-back hidden><svg aria-hidden="true"><use href="#i-arrow"/></svg>Vorige</button>
      <span class="quote-count mono" aria-hidden="true"><b data-q-count>1</b> / 3</span>
      <button class="btn" type="submit" data-q-next><span>Volgende stap</span><svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg></button>
    </div>

    <div class="quote-done" hidden>
      <div class="done-sun" aria-hidden="true">
        <span class="done-rays"></span>
        <span class="done-core"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="done-check" d="m6.5 12.5 3.6 3.5L17.5 8.5" /></svg></span>
      </div>
      <span class="label">Aanvraag ontvangen</span>
      <h3 class="done-title" tabindex="-1">Dank u wel, <em class="serif-italic" data-q-name></em></h3>
      <p class="done-ref">Uw referentie: <b class="mono" data-q-ref></b></p>
      <ol class="done-steps">
        <li><span class="mono">Binnen 1 werkdag</span>Een adviseur belt of mailt u voor een korte kennismaking.</li>
        <li><span class="mono">Binnen 2 werkdagen</span>U ontvangt een dakscan met legplan en vaste prijs.</li>
        <li><span class="mono">Na uw akkoord</span>Wij plannen de installatie. U betaalt pas na oplevering.</li>
      </ol>
      <button class="btn btn--ghost" type="button" data-q-again>${mode === 'cart' ? 'Sluiten' : 'Nieuwe aanvraag'}</button>
      <p class="done-demo">Demo: er is niets verzonden.</p>
    </div>
  </form>`;
}

function mountWizard(root, mode, { onDone } = {}) {
  root.innerHTML = wizardHTML(mode);
  const form = $('form', root);
  const steps = $$('.quote-step', form);
  const bar = $('.quote-bar i', form);
  const dots = $$('.quote-steps li', form);
  const back = $('[data-q-back]', form);
  const next = $('[data-q-next]', form);
  const live = $('[data-q-live]', form);
  let current = 0;

  const setBar = () => {
    gsap.to(bar, { scaleX: (current + 1) / steps.length, duration: reduceMotion ? 0 : 0.7, ease: 'expo.out' });
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === current);
      d.classList.toggle('is-done', i < current);
    });
    $('[data-q-count]', form).textContent = current + 1;
    back.hidden = current === 0;
    $('span', next).textContent = current === steps.length - 1 ? 'Aanvraag versturen' : 'Volgende stap';
    live.textContent = `Stap ${current + 1} van ${steps.length}: ${STEPS[current]}`;
  };

  const go = (to) => {
    if (to === current) return;
    const dir = to > current ? 1 : -1;
    const from = steps[current];
    const target = steps[to];
    current = to;
    setBar();
    if (to === 2) renderReview();
    if (reduceMotion) {
      from.hidden = true;
      target.hidden = false;
      return;
    }
    gsap.to(from, {
      x: -40 * dir,
      opacity: 0,
      duration: 0.28,
      ease: 'power2.in',
      onComplete: () => {
        from.hidden = true;
        gsap.set(from, { clearProps: 'all' });
        target.hidden = false;
        gsap.fromTo(target, { x: 48 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'expo.out', clearProps: 'transform' });
        gsap.fromTo($$('.quote-q, .pick, .field, .quote-review > div, .check', target), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.035, ease: 'expo.out', delay: 0.05 });
        $('input:not([type=hidden])', target)?.focus({ preventScroll: true });
      },
    });
  };

  const checkStep0 = () => {
    const err = $('[data-q-err]', form);
    const msgs = [];
    if (mode === 'contact' && !$$('[name=interesse]:checked', form).length) msgs.push('Kies waar u interesse in heeft');
    if (!$('[name=dak]:checked', form)) msgs.push('kies het type dak');
    if (!$('[name=planning]:checked', form)) msgs.push('kies wanneer u wilt starten');
    err.textContent = msgs.length ? `${msgs.join(', ').replace(/^./, (c) => c.toUpperCase())}.` : '';
    if (msgs.length && !reduceMotion) gsap.fromTo(steps[0], { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    return !msgs.length;
  };

  function renderReview() {
    const v = (n) => $(`[name=${n}]`, form)?.value.trim();
    const rows = [];
    if (mode === 'contact') rows.push(['Interesse', $$('[name=interesse]:checked', form).map((i) => i.value).join(', ')]);
    rows.push(['Dak', $('[name=dak]:checked', form)?.value], ['Start', $('[name=planning]:checked', form)?.value]);
    rows.push(['Naam', v('naam')], ['E-mail', v('email')], ['Postcode', v('postcode').toUpperCase()]);
    if (v('telefoon')) rows.push(['Telefoon', v('telefoon')]);
    if (mode === 'cart') {
      const n = cartLines().reduce((s, l) => s + l.qty, 0);
      rows.push(['Winkelwagen', `${n} ${n === 1 ? 'artikel' : 'artikelen'} · ${fmt.eur(cartTotal())}`]);
    }
    const dl = $('[data-q-review]', form);
    dl.innerHTML = rows.map(([k, val]) => `<div><dt>${k}</dt><dd></dd></div>`).join('');
    $$('dd', dl).forEach((dd, i) => (dd.textContent = rows[i][1]));
  }

  form.addEventListener('change', (e) => {
    if (e.target.matches('[type=radio], [type=checkbox][name=interesse]')) {
      $('[data-q-err]', form).textContent = '';
      if (!reduceMotion) gsap.fromTo(e.target.nextElementSibling, { scale: 0.94 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
    }
  });

  back.addEventListener('click', () => go(current - 1));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (current === 0) return checkStep0() && go(1);
    if (current === 1) return validateForm(steps[1]) && go(2);
    if (!validateForm(steps[2])) return;
    finish();
  });

  function finish() {
    const name = $('[name=naam]', form).value.trim().split(' ')[0];
    const done = $('.quote-done', form);
    $('[data-q-name]', form).textContent = `${name}.`;
    $('[data-q-ref]', form).textContent = `SV-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const hide = [$('.quote-top', form), $('.quote-viewport', form), $('.quote-nav', form)];
    const show = () => {
      hide.forEach((el) => (el.hidden = true));
      done.hidden = false;
      $('.done-title', done).focus({ preventScroll: true });
      onDone?.();
      if (reduceMotion) return;
      const tl = gsap.timeline();
      tl.fromTo($('.done-sun', done), { scale: 0.2, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 1, ease: 'expo.out' })
        .fromTo($('.done-rays', done), { rotate: -60, scale: 0.6 }, { rotate: 0, scale: 1, duration: 1.4, ease: 'expo.out' }, 0)
        .fromTo($('.done-check', done), { strokeDashoffset: 24 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out' }, 0.45)
        .fromTo($$('.label, .done-title, .done-ref, .done-steps li, [data-q-again], .done-demo', done), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: 'expo.out' }, 0.35);
      burst($('.done-sun', done));
    };
    if (reduceMotion) return show();
    gsap.to(hide, { opacity: 0, y: -12, duration: 0.3, stagger: 0.04, ease: 'power2.in', onComplete: () => (gsap.set(hide, { clearProps: 'all' }), show()) });
  }

  $('[data-q-again]', form).addEventListener('click', () => {
    if (mode === 'cart') return $('#checkout').close();
    reset();
    $('.quote', root).scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  function reset() {
    form.reset();
    $$('.field', form).forEach((f) => f.classList.remove('has-error'));
    $$('.field-error', form).forEach((f) => (f.textContent = ''));
    $$('[aria-invalid]', form).forEach((i) => i.removeAttribute('aria-invalid'));
    steps.forEach((s, i) => (s.hidden = i !== 0));
    [$('.quote-top', form), $('.quote-viewport', form), $('.quote-nav', form)].forEach((el) => (el.hidden = false));
    $('.quote-done', form).hidden = true;
    current = 0;
    setBar();
  }

  setBar();
  return { reset, form };
}

/* Small celebratory burst of sun particles (transform/opacity only). */
function burst(origin) {
  const n = 18;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i');
    s.className = 'spark';
    origin.appendChild(s);
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.3;
    const d = 70 + Math.random() * 60;
    gsap.fromTo(
      s,
      { x: 0, y: 0, scale: 1, opacity: 1 },
      { x: Math.cos(a) * d, y: Math.sin(a) * d, scale: 0.2, opacity: 0, duration: 1.1 + Math.random() * 0.5, ease: 'expo.out', delay: 0.3, onComplete: () => s.remove() }
    );
  }
}

/* Cart summary on the left side of the checkout dialog */
function renderAside() {
  const lines = cartLines();
  const aside = $('#quote-aside-list');
  if (!aside) return;
  aside.innerHTML = lines
    .map(({ p, qty }) => `<li><span class="qa-thumb">${photo(p)}</span><span class="qa-name">${p.name}<small>${qty} × ${fmt.eur(p.price)}</small></span><b class="mono">${fmt.eur(p.price * qty)}</b></li>`)
    .join('');
  $('#quote-aside-total').textContent = fmt.eur(cartTotal());
}

export function initQuote() {
  // Standalone wizards
  $$('[data-quote-wizard="contact"]').forEach((root) => mountWizard(root, 'contact'));

  // Checkout dialog wizard
  const dlg = $('#checkout');
  const host = $('[data-quote-wizard="cart"]');
  if (!dlg || !host) return;
  const wiz = mountWizard(host, 'cart', { onDone: () => clearCart() });

  $('#cart-checkout')?.addEventListener('click', () => {
    closeCart();
    wiz.reset();
    renderAside();
    dlg.showModal();
    lockScroll(true);
    if (!reduceMotion) {
      gsap.fromTo($$('.quote-aside > *, #quote-aside-list li', dlg), { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: 'expo.out', delay: 0.15 });
      gsap.fromTo($$('.quote-top, .quote-step.is-active .quote-q, .quote-step.is-active .pick', dlg), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.03, ease: 'expo.out', delay: 0.2 });
    }
  });
}
