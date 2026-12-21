// Site-wide motion layer: page transitions, scroll progress, magnetic buttons,
// masked heading reveals, cursor glow on cards, image zoom-reveals, reviews marquee, area map.
import { gsap, ScrollTrigger } from './smooth.js';
import { $, $$, reduceMotion, isTouch } from './utils.js';
import { reviews, reviewsMeta } from '../data/reviews.js';

const G_LOGO = `<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;

const stars = (rating) =>
  `<span class="stars" role="img" aria-label="${rating} van de 5 sterren"><span class="stars-bg">${'<svg><use href="#i-star"/></svg>'.repeat(5)}</span><span class="stars-fg" style="width:${(rating / 5) * 100}%">${'<svg><use href="#i-star"/></svg>'.repeat(5)}</span></span>`;

/* ───────── Reviews ───────── */
export function renderReviews() {
  $$('[data-reviews]').forEach((root) => {
    const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
    const avgTxt = avg.toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const card = (r, i) => `
      <article class="review-card">
        <header>
          <span class="avatar" style="--h:${(i * 47) % 360}">${r.place[0]}</span>
          <span class="rv-who"><b>Voorbeeldreview</b><small>${r.place} · ${r.when}</small></span>
          ${G_LOGO}
        </header>
        ${stars(r.rating)}
        <p>${r.text}</p>
      </article>`;
    const half = Math.ceil(reviews.length / 2);
    const rowA = reviews.slice(0, half).map(card).join('');
    const rowB = reviews.slice(half).map((r, i) => card(r, i + half)).join('');
    root.innerHTML = `
      <div class="container reviews-head">
        <div>
          <span class="label">Google-reviews</span>
          <h2 class="h2" id="reviews-title" data-reveal>Wat klanten <em class="serif-italic">ervaren.</em></h2>
          <p class="lead lead--day" data-reveal>Ervaringen van klanten uit het Google Bedrijfsprofiel, automatisch bijgewerkt.</p>
        </div>
        <div class="rating-card" data-reveal>
          <div class="rc-top">${G_LOGO}<span>Google</span>${reviewsMeta.demo ? '<span class="demo-pill">Voorbeeldweergave</span>' : ''}</div>
          <div class="rc-score"><b>${avgTxt}</b>${stars(avg)}</div>
          <p class="rc-sub">Gemiddelde van ${reviews.length} ${reviewsMeta.demo ? 'voorbeeldreviews' : 'reviews'}</p>
          ${reviewsMeta.profileUrl ? `<a class="btn btn--dark btn--sm" href="${reviewsMeta.profileUrl}" target="_blank" rel="noopener">Schrijf een review</a>` : ''}
        </div>
      </div>
      <div class="reviews-marquee" aria-label="Reviews">
        <div class="rm-row"><div class="rm-track">${rowA}<div class="rm-dupe" aria-hidden="true">${rowA}</div></div></div>
        <div class="rm-row"><div class="rm-track rm-track--rev">${rowB}<div class="rm-dupe" aria-hidden="true">${rowB}</div></div></div>
      </div>
      ${reviewsMeta.demo ? '<p class="container reviews-note">Demo: dit zijn fictieve voorbeeldreviews die alleen de opmaak tonen. Na koppeling met het Google Bedrijfsprofiel verschijnen hier automatisch de echte reviews.</p>' : ''}`;
  });
}

function initMarquee() {
  $$('.rm-track').forEach((track) => {
    $$('.rm-dupe a, .rm-dupe button', track).forEach((el) => el.setAttribute('tabindex', '-1'));
    if (reduceMotion) return;
    const rev = track.classList.contains('rm-track--rev');
    const tween = gsap.fromTo(track, { xPercent: rev ? -50 : 0 }, { xPercent: rev ? 0 : -50, duration: 55, ease: 'none', repeat: -1 });
    const row = track.parentElement;
    row.addEventListener('pointerenter', () => gsap.to(tween, { timeScale: 0, duration: 0.6 }));
    row.addEventListener('pointerleave', () => gsap.to(tween, { timeScale: 1, duration: 0.6 }));
    row.addEventListener('focusin', () => tween.pause());
    row.addEventListener('focusout', () => tween.resume());
    // Scroll speed nudges the marquee
    ScrollTrigger.create({
      trigger: row,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = Math.min(Math.abs(self.getVelocity()) / 400, 4);
        if (v > 0.3 && tween.timeScale() > 0) gsap.to(tween, { timeScale: 1 + v, duration: 0.2, overwrite: true, onComplete: () => gsap.to(tween, { timeScale: 1, duration: 1 }) });
      },
    });
  });
}

/* ───────── Page transitions ───────── */
function initTransitions() {
  const curtain = $('.page-curtain');
  const html = document.documentElement;
  const entering = html.classList.contains('is-nav');
  try {
    sessionStorage.removeItem('sv-nav');
  } catch {
    /* ignore */
  }
  if (!curtain) return;
  if (entering && !reduceMotion && !$('#preloader')) {
    gsap.set(curtain, { autoAlpha: 1, yPercent: 0 });
    html.classList.remove('is-nav');
    gsap
      .timeline({ delay: 0.05 })
      .to('.curtain-logo', { y: -30, opacity: 0, duration: 0.4, ease: 'power2.in' })
      .to(curtain, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, 0.1)
      .set(curtain, { autoAlpha: 0 });
  } else html.classList.remove('is-nav');

  if (reduceMotion) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    // Same-site page loads only: skip other sites, files (datasheets, images) and the admin area.
    if (url.origin !== location.origin || /\.[a-z0-9]{2,5}$/i.test(url.pathname) || url.pathname.startsWith('/admin')) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    e.preventDefault();
    try {
      sessionStorage.setItem('sv-nav', '1');
    } catch {
      /* ignore */
    }
    gsap.set(curtain, { autoAlpha: 1 });
    gsap.set('.curtain-logo', { y: 30, opacity: 0 });
    gsap
      .timeline({ onComplete: () => (location.href = url.href) })
      .fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'expo.inOut' })
      .to('.curtain-logo', { y: 0, opacity: 1, duration: 0.35, ease: 'expo.out' }, 0.45);
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) gsap.set(curtain, { autoAlpha: 0 });
  });
}

/* ───────── Masked heading reveals ───────── */
function splitMask(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(' '));
          const m = document.createElement('span');
          m.className = 'wm';
          const i = document.createElement('span');
          i.className = 'wi';
          i.textContent = part;
          m.appendChild(i);
          frag.appendChild(m);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') walk(child);
    });
  };
  el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  walk(el);
  $$('.wm', el).forEach((w) => w.setAttribute('aria-hidden', 'true'));
  return $$('.wi', el);
}

function initHeadings() {
  $$('h1[data-reveal], h2[data-reveal], [data-reveal="words"]').forEach((h) => {
    h.removeAttribute('data-reveal');
    h.classList.add('is-split');
    const words = splitMask(h);
    gsap.set(words, { yPercent: 115, rotate: 4 });
    ScrollTrigger.create({
      trigger: h,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(words, { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.045, ease: 'expo.out' }),
    });
  });
}

/* ───────── Magnetic buttons ───────── */
function initMagnetic() {
  $$('.btn:not(.btn--block), .icon-btn').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.22);
      yTo((e.clientY - r.top - r.height / 2) * 0.3);
    });
    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

/* ───────── Cursor glow on glass cards ───────── */
const GLOW = '.product-card, .benefit, .process-card, .review-card, .stats li, .pdp-step-list li, .value-card, .rating-card, .contact-card, .cat-tile, .area-card';
function initGlow() {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.(GLOW);
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--gx', `${e.clientX - r.left}px`);
    card.style.setProperty('--gy', `${e.clientY - r.top}px`);
  });
}

/* ───────── Images: zoom-out reveal + parallax ───────── */
function initImages() {
  $$('.project-img img, [data-img-reveal] img').forEach((img) => {
    gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom 40%', scrub: true } });
  });
  $$('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax) || 12;
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ───────── Service-area map (about page) ───────── */
function initAreaMap() {
  const map = $('.area-map');
  if (!map || reduceMotion) return;
  const lines = $$('.am-line', map);
  lines.forEach((l) => {
    const len = l.getTotalLength();
    l.style.strokeDasharray = `${len}`;
    l.style.strokeDashoffset = `${len}`;
  });
  const tl = gsap.timeline({ scrollTrigger: { trigger: map, start: 'top 75%', once: true } });
  tl.fromTo($$('.am-city', map), { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'back.out(2)' })
    .to(lines, { strokeDashoffset: 0, duration: 1.2, stagger: 0.12, ease: 'power2.inOut' }, 0.3)
    .fromTo($$('.am-label', map), { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'expo.out' }, 0.6);
}

/* ───────── Werkwijze timeline (about page) ───────── */
function initTimeline() {
  const tl = $('.timeline');
  if (!tl) return;
  const line = $('.timeline-line i', tl);
  gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 70%', end: 'bottom 60%', scrub: true } });
  $$('.tl-step', tl).forEach((step) => {
    ScrollTrigger.create({ trigger: step, start: 'top 65%', onEnter: () => step.classList.add('is-on'), onLeaveBack: () => step.classList.remove('is-on') });
    gsap.fromTo(step, { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: step, start: 'top 85%', once: true } });
  });
}

/* ───────── Scroll progress ───────── */
function initProgress() {
  const bar = $('.scroll-progress i');
  if (!bar) return;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }) });
}

export function initFx() {
  initTransitions();
  initProgress();
  initMarquee();
  if (reduceMotion) return;
  initHeadings();
  initImages();
  initAreaMap();
  initTimeline();
  if (!isTouch) {
    initMagnetic();
    initGlow();
  }
}
