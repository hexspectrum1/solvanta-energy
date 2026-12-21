import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { isTouch, reduceMotion } from './utils.js';

gsap.registerPlugin(ScrollTrigger);
// Phones show/hide the address bar while scrolling, which fires resize events.
// Without this, every bar change re-measures the pinned scenes and the page jumps.
ScrollTrigger.config({ ignoreMobileResize: true });

export let lenis = null;

export function initSmoothScroll() {
  // Lenis on desktop pointer devices only; native scroll on touch and for reduced motion.
  if (!isTouch && !reduceMotion) {
    lenis = new Lenis({ autoRaf: false, lerp: 0.085, wheelMultiplier: 0.95 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Anchor links → smooth scroll with header offset
  document.addEventListener('click', (e) => {
    // "#x" on any page, or "/#x" when already on the home page.
    const a = e.target.closest('a[href^="#"], a[href^="/#"]');
    if (!a) return;
    let id = a.getAttribute('href');
    if (id.startsWith('/#')) {
      if (location.pathname !== '/') return;
      id = id.slice(1);
    }
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    scrollToEl(target);
    history.replaceState(null, '', id);
  });
}

export function scrollToEl(target) {
  const offset = target.id === 'top' ? 0 : -70;
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.6 });
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: reduceMotion ? 'auto' : 'smooth' });
}

export function lockScroll(lock) {
  document.body.classList.toggle('is-locked', lock);
  if (!lenis) return;
  lock ? lenis.stop() : lenis.start();
}

export { gsap, ScrollTrigger };
