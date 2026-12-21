// Scroll scenes: header state, reveals, intro words, energy-flow story,
// exploded panel, sunrise, horizontal process, monitor dashboard.
import { gsap, ScrollTrigger } from './smooth.js';
import { $, $$, reduceMotion, splitWords, fmt } from './utils.js';

export function initHeader() {
  const header = $('#site-header');
  const bar = $('#action-bar');
  let lastY = window.scrollY;

  ScrollTrigger.create({
    start: 'top top-=40',
    end: 'max',
    onUpdate(self) {
      const y = self.scroll();
      header.classList.toggle('is-scrolled', y > 40);
      const down = y > lastY + 4;
      const up = y < lastY - 4;
      if (down && y > window.innerHeight * 0.8) {
        header.classList.add('is-hidden');
        bar?.classList.add('is-hidden');
      } else if (up) {
        header.classList.remove('is-hidden');
        bar?.classList.remove('is-hidden');
      }
      lastY = y;
    },
  });
  header.classList.toggle('is-scrolled', window.scrollY > 40);

  // Light header over ivory sections
  const active = new Set();
  $$('[data-theme="light"]').forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top top+=38',
      end: 'bottom top+=38',
      onToggle(self) {
        self.isActive ? active.add(sec) : active.delete(sec);
        header.classList.toggle('is-light', active.size > 0);
      },
    });
  });

  // Active nav link
  $$('.main-nav a').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href.startsWith('#')) return;
    const sec = $(href);
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top center',
      end: 'bottom center',
      onToggle: (self) => a.classList.toggle('is-active', self.isActive),
    });
  });

  // Mobile menu
  const menu = $('#mobile-menu');
  const openBtn = $('#menu-open');
  const closeBtn = $('#menu-close');
  const setMenu = (open) => {
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('is-locked', open);
    if (open) closeBtn.focus();
  };
  openBtn.addEventListener('click', () => setMenu(true));
  closeBtn.addEventListener('click', () => {
    setMenu(false);
    openBtn.focus();
  });
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
  });
}

export function initReveals() {
  if (reduceMotion) return;
  document.documentElement.classList.add('is-ready');
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out', overwrite: true }),
  });

  // Count-up stats
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const plain = el.hasAttribute('data-plain');
    const o = { v: plain ? end - 40 : 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () =>
        gsap.to(o, {
          v: end,
          duration: 1.6,
          ease: 'power3.out',
          onUpdate: () => (el.textContent = plain ? Math.round(o.v) : fmt.num(o.v)),
        }),
    });
  });

  // Intro statement: words light up as you scroll
  const intro = $('[data-split]');
  if (intro) {
    const words = splitWords(intro);
    gsap.to(words, {
      opacity: 1,
      stagger: 0.05,
      ease: 'none',
      scrollTrigger: { trigger: intro, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  }

  // Project images parallax
  $$('.project-img img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

export function initStory() {
  const path = $('.flow-path');
  const glow = $('.flow-path-glow');
  const len = path.getTotalLength();
  [path, glow].forEach((p) => {
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = `${len}`;
  });
  const steps = $$('.story-step');
  const nodes = $$('.flow-node');
  const kw = $('#hud-kw');
  const hudBar = $('#hud-bar');
  const kwTargets = [0.6, 3.1, 4.4, 4.2];

  const setStep = (idx) => {
    steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    nodes.forEach((n, i) => n.classList.toggle('is-on', i <= idx));
  };
  const setHud = (p) => {
    const v = p * 4.6;
    kw.textContent = fmt.num1(v);
    hudBar.style.width = `${Math.min(100, p * 100)}%`;
  };
  setStep(0);

  if (reduceMotion) {
    [path, glow].forEach((p) => (p.style.strokeDashoffset = '0'));
    nodes.forEach((n) => n.classList.add('is-on'));
    steps.forEach((s) => s.classList.add('is-active'));
    setHud(0.9);
    return;
  }

  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.story-pin',
        start: 'top top',
        end: '+=260%',
        pin: true,
        anticipatePin: 1,
        scrub: 0.8,
        onUpdate(self) {
          const idx = Math.min(steps.length - 1, Math.floor(self.progress * steps.length * 0.999));
          setStep(idx);
          setHud(Math.min(1, self.progress * 1.15));
        },
      },
    });
    tl.to([path, glow], { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
      .fromTo('.story-frame img', { scale: 1.15 }, { scale: 1, ease: 'none', duration: 1 }, 0)
      .fromTo('.story-frame img', { filter: 'saturate(0.7) brightness(0.45)' }, { filter: 'saturate(1) brightness(0.72)', ease: 'none', duration: 1 }, 0)
      .fromTo('.story-glow', { opacity: 0.1 }, { opacity: 0.9, ease: 'none', duration: 1 }, 0);
  });
  mm.add('(max-width: 900px)', () => {
    steps.forEach((s, i) => {
      ScrollTrigger.create({
        trigger: s,
        start: 'top 65%',
        end: 'bottom 65%',
        onToggle: (self) => {
          if (!self.isActive) return;
          setStep(i);
          setHud(kwTargets[i] / 4.6);
          gsap.to([path, glow], { strokeDashoffset: len * (1 - (i + 1) / steps.length), duration: 0.9, ease: 'power2.out' });
        },
      });
    });
  });
}

export function initPanel() {
  const layers = $$('.panel-3d .layer');
  const items = $$('.layer-list li');
  const spread = window.matchMedia('(max-width: 900px)').matches ? 34 : 58;

  if (reduceMotion) {
    layers.forEach((l) => (l.style.transform = `translateZ(${(5 - Number(l.dataset.l) - 2.5) * spread}px)`));
    items.forEach((i) => i.classList.add('is-active'));
    return;
  }

  const setActive = (idx) => {
    items.forEach((it, i) => it.classList.toggle('is-active', i === idx));
    layers.forEach((l) => l.classList.toggle('is-active', Number(l.dataset.l) === idx));
  };

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.panel-x-pin',
      start: 'top top',
      end: '+=220%',
      pin: true,
        anticipatePin: 1,
      scrub: 0.8,
      onUpdate(self) {
        const p = self.progress;
        if (p < 0.18) return setActive(-1);
        setActive(Math.min(5, Math.floor(((p - 0.18) / 0.78) * 6)));
      },
    },
  });

  // Layers stacked flat, then explode upwards in Z
  layers.forEach((l) => {
    const order = 5 - Number(l.dataset.l); // frame=0 … glass=5
    tl.fromTo(l, { z: order * 2 }, { z: (order - 2.5) * spread + 40, ease: 'power2.inOut', duration: 0.5 }, 0.05);
  });
  tl.fromTo('.panel-3d', { rotateX: 58, rotateZ: -38, scale: 0.9 }, { rotateX: 62, rotateZ: -24, scale: 1, ease: 'none', duration: 1 }, 0)
    .fromTo('.panel-x-sun', { yPercent: 30, opacity: 0.4 }, { yPercent: -10, opacity: 1, ease: 'none', duration: 1 }, 0);
}

export function initSunrise() {
  const text = $('#sunrise-text');
  const words = splitWords(text);
  if (reduceMotion) {
    words.forEach((w) => (w.style.opacity = 1));
    return;
  }
  const sky = $('.sunrise-sky');
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.sunrise', start: 'top top', end: 'bottom bottom', scrub: 0.6 },
  });
  tl.to('.sunrise-orb', { yPercent: -48, scale: 1.05, duration: 0.6, ease: 'power1.out' }, 0)
    .to('.sunrise-orb', { yPercent: -70, scale: 1.4, duration: 0.4 }, 0.6)
    .to(words, { opacity: 1, stagger: 0.04, duration: 0.08 }, 0.08)
    .to('.sunrise-horizon', { opacity: 0, duration: 0.2 }, 0.55)
    .to(sky, { '--day': 1, duration: 0.25 }, 0.72)
    .to('.sunrise-orb', { opacity: 0.35, duration: 0.25 }, 0.72)
    .to(words, { color: '#261C14', duration: 0.2 }, 0.75)
    .to('.sunrise-label', { color: '#A5601D', duration: 0.2 }, 0.75);
}

export function initProcess() {
  if (reduceMotion) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const track = $('#process-track');
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.process-pin',
        start: 'top top',
        end: () => `+=${dist()}`,
        pin: true,
        anticipatePin: 1,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
  });
}

export function initMonitor() {
  const ring = $('#dash-ring');
  const pct = $('#dash-pct');
  const kw = $('#dash-kw');
  const clock = $('#dash-clock');
  const line = $('.curve-line');
  const len = line.getTotalLength();
  line.style.strokeDasharray = `${len}`;
  line.style.strokeDashoffset = reduceMotion ? '0' : `${len}`;

  let timer;
  const C = 213.6;
  const start = () => {
    gsap.to(line, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.out' });
    gsap.from('.curve-area', { opacity: 0, duration: 2 });
    const o = { p: 0 };
    gsap.to(o, {
      p: 86,
      duration: 2,
      ease: 'power3.out',
      onUpdate: () => {
        ring.style.strokeDashoffset = String(C * (1 - o.p / 100));
        pct.textContent = `${Math.round(o.p)}%`;
      },
    });
    let mins = 19 * 60 + 42;
    let level = 86;
    clearInterval(timer);
    timer = setInterval(() => {
      mins += 1;
      const v = 1.2 + Math.random() * 0.5;
      kw.textContent = fmt.num1(v);
      clock.textContent = `${String(Math.floor(mins / 60) % 24).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
      if (Math.random() > 0.6 && level > 40) {
        level -= 1;
        ring.style.strokeDashoffset = String(C * (1 - level / 100));
        pct.textContent = `${level}%`;
      }
    }, 1800);
  };
  ScrollTrigger.create({
    trigger: '.device',
    start: 'top 80%',
    end: 'bottom top',
    once: false,
    onEnter: start,
    onLeave: () => clearInterval(timer),
    onEnterBack: start,
    onLeaveBack: () => clearInterval(timer),
  });

  if (!reduceMotion && window.matchMedia('(min-width: 901px)').matches) {
    gsap.fromTo('.device', { rotateY: -22, rotateX: 10, y: 60 }, { rotateY: -8, rotateX: 3, y: 0, ease: 'none', scrollTrigger: { trigger: '.monitor', start: 'top bottom', end: 'center center', scrub: true } });
  }
}
