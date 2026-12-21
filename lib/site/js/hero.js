import { gsap } from './smooth.js';
import { reduceMotion, $ } from './utils.js';

const FRAME_COUNT = 158;
const FPS = 24;

export function initHero() {
  const section = $('.hero');
  const canvas = $('#hero-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  // Upright phones and tablets get the portrait cut (sharp, full resolution where it is
  // visible); landscape screens get the full-width frames.
  const portrait = window.matchMedia('(orientation: portrait) and (max-width: 1100px)').matches;
  const base = portrait ? '/frames/p/' : '/frames/';
  const src = (i) => `${base}frame_${String(i + 1).padStart(4, '0')}.webp`;

  const frames = new Array(FRAME_COUNT);
  let loaded = 0;
  let current = 0;
  let drawn = -1;

  const preloader = $('#preloader');
  const pctEl = $('#preloader-pct');
  const sunEl = $('#preloader-sun');
  let released = false;

  const release = () => {
    if (released) return;
    released = true;
    preloader.classList.add('is-done');
    document.documentElement.classList.add('is-loaded');
    introAnim();
  };

  // Release preloader when 35% of frames are in, or after 3s at most.
  setTimeout(release, 3000);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    // Setting canvas size clears it: skip when nothing changed (phone address bar
    // toggles fire resize events without changing the svh-sized hero).
    if (w === canvas.width && h === canvas.height && drawn !== -1) return;
    canvas.width = w;
    canvas.height = h;
    drawn = -1;
    draw(current);
  }

  // Nearest loaded frame so scrubbing never shows a blank canvas.
  function nearest(i) {
    if (frames[i]?.complete && frames[i].naturalWidth) return frames[i];
    for (let d = 1; d < FRAME_COUNT; d++) {
      const a = frames[i - d];
      if (a?.complete && a.naturalWidth) return a;
      const b = frames[i + d];
      if (b?.complete && b.naturalWidth) return b;
    }
    return null;
  }

  function draw(i) {
    const img = nearest(i);
    if (!img) return;
    if (drawn === i && img === frames[i]) return;
    drawn = i;
    const cw = canvas.width;
    const ch = canvas.height;
    const ir = img.naturalWidth / img.naturalHeight;
    const cr = cw / ch;
    let w, h;
    if (cr > ir) {
      w = cw;
      h = cw / ir;
    } else {
      h = ch;
      w = ch * ir;
    }
    // The portrait cut is already centred on the house.
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    section.classList.add('has-canvas');
  }

  // Load first frame immediately, then the rest in order.
  const load = (i) =>
    new Promise((res) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = img.onerror = () => {
        loaded++;
        const p = loaded / FRAME_COUNT;
        pctEl.textContent = Math.round(Math.min(1, p / 0.35) * 100);
        sunEl.style.setProperty('--p', Math.min(1, p / 0.35));
        if (p >= 0.35) release();
        if (i === current || drawn === -1) draw(current);
        res();
      };
      img.src = src(i);
      frames[i] = img;
    });

  (async () => {
    await load(0);
    resize();
    // Parallel-ish loading in small batches keeps the network busy without flooding it.
    const queue = Array.from({ length: FRAME_COUNT - 1 }, (_, k) => k + 1);
    const workers = Array.from({ length: 6 }, async () => {
      while (queue.length) await load(queue.shift());
    });
    await Promise.all(workers);
  })();

  window.addEventListener('resize', resize);

  const bar = $('#hero-bar');
  const tc = $('#hero-frame');

  if (reduceMotion) {
    release();
    return;
  }

  const state = { f: 0 };
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate(self) {
        bar.style.transform = `scaleX(${self.progress})`;
        const secs = (self.progress * FRAME_COUNT) / FPS;
        tc.textContent = `0${Math.floor(secs)}:${String(Math.floor((secs % 1) * FPS)).padStart(2, '0')}`;
      },
    },
  });

  tl.to(state, {
    f: FRAME_COUNT - 1,
    duration: 1,
    onUpdate() {
      const i = Math.round(state.f);
      if (i !== current) {
        current = i;
        requestAnimationFrame(() => draw(current));
      }
    },
  }, 0);

  // Story beats across the scrub
  tl.to('.beat-1', { autoAlpha: 0, y: -60, filter: 'blur(6px)', duration: 0.1 }, 0.06)
    .fromTo('.beat-2', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.08 }, 0.24)
    .to('.beat-2', { autoAlpha: 0, y: -50, duration: 0.08 }, 0.46)
    .fromTo('.beat-3', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.08 }, 0.64)
    .to('.beat-3', { autoAlpha: 0, y: -40, duration: 0.06 }, 0.93)
    .to('.hero-shade', { opacity: 0.55, duration: 0.3 }, 0.2)
    .to('.hero-shade', { opacity: 1, duration: 0.2 }, 0.8)
    .to('.hero-scroll', { autoAlpha: 0, duration: 0.05 }, 0.04);
}

function introAnim() {
  if (reduceMotion) return;
  gsap.from('.beat-1 > *', { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', delay: 0.15 });
  gsap.fromTo('.header-inner', { y: -30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', delay: 0.3, clearProps: 'transform' });
  gsap.from('.hero-meta', { autoAlpha: 0, duration: 1, delay: 0.8 });
  gsap.fromTo('#hero-canvas', { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'expo.out' });
}
