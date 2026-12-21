import { gsap, ScrollTrigger, lockScroll } from './smooth.js';
import { products, categories, byId } from '../data/products.js';
import { $, $$, fmt, toast, trapFocus, reduceMotion, isTouch } from './utils.js';

export const photo = (p, eager = false) =>
  `<img src="${p.img}" alt="${p.name} — ${p.catLabel.toLowerCase()}" ${eager ? '' : 'loading="lazy"'} decoding="async" width="1200" height="900" />`;

const KEY = 'solvanta-cart';
let cart = load();
let filter = 'alle';
let sort = 'featured';

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return raw.filter((l) => byId[l.id] && l.qty > 0);
  } catch {
    return [];
  }
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(cart));
  } catch {
    /* storage unavailable — cart stays in memory */
  }
}

/* ───────── Catalogue ───────── */
export function cardHTML(p) {
  const badges = p.badges.map((b) => `<span class="tag${b.eco ? ' tag--eco' : ''}">${b.t}</span>`).join('');
  const specs = p.specs.map(([v, l]) => `<li><b>${v}</b><span>${l}</span></li>`).join('');
  const url = `product.html?id=${p.id}`;
  return `
  <article class="product-card" data-id="${p.id}" data-glow>
    <div class="product-media">
      <a class="product-media-link" href="${url}" tabindex="-1" aria-hidden="true">${photo(p)}</a>
      <div class="product-badges">${badges}</div>
      <button class="product-peek" type="button" data-quick="${p.id}" aria-label="Snel bekijken: ${p.name}">
        <svg aria-hidden="true"><use href="#i-eye"/></svg><span>Snel bekijken</span>
      </button>
    </div>
    <div class="product-body">
      <div class="product-title">
        <span class="product-cat">${p.catLabel}</span>
        <h3 class="product-name"><a href="${url}">${p.name}</a></h3>
      </div>
      <ul class="product-specs">${specs}</ul>
      <div class="product-price">
        <span class="price">${fmt.eur(p.price)}</span><small>${p.unit} · incl. btw</small>
      </div>
      <div class="product-actions">
        <a class="detail-btn" href="${url}">Bekijk details<svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
        <button class="add-btn" type="button" data-add="${p.id}" aria-label="${p.name} toevoegen aan winkelwagen">
          <svg aria-hidden="true"><use href="#i-plus"/></svg><span>Toevoegen</span>
        </button>
      </div>
    </div>
  </article>`;
}

function renderFilters() {
  const wrap = $('#shop-filters');
  if (!wrap) return;
  wrap.innerHTML = categories
    .map((c) => {
      const n = c.id === 'alle' ? products.length : products.filter((p) => p.cat === c.id).length;
      return `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${c.id === filter}">${c.label}<span class="n">${n}</span></button>`;
    })
    .join('');
  $$('[data-cat-tile]').forEach((t) => t.classList.toggle('is-active', t.dataset.catTile === filter));
}

function renderGrid(animate = true) {
  const grid = $('#product-grid');
  const limit = Number(grid.dataset.limit) || 0;
  let list = products.filter((p) => filter === 'alle' || p.cat === filter);
  if (sort === 'featured') list = list.sort((a, b) => a.featured - b.featured);
  if (sort === 'price-asc') list = list.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list = list.sort((a, b) => b.price - a.price);
  if (limit) list = list.slice(0, limit);
  const count = $('#shop-count');
  if (count) count.textContent = `${list.length} ${list.length === 1 ? 'product' : 'producten'}`;
  const paint = () => {
    grid.innerHTML = list.map(cardHTML).join('');
    const cards = $$('.product-card', grid);
    if (animate && !reduceMotion) {
      gsap.fromTo(cards, { opacity: 0, y: 40, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.06, ease: 'expo.out', clearProps: 'transform' });
    }
    ScrollTrigger.refresh();
  };
  if (animate && !reduceMotion && grid.children.length) {
    gsap.to(grid.children, { opacity: 0, y: -12, duration: 0.22, stagger: 0.02, ease: 'power2.in', onComplete: paint });
  } else paint();
}

function setFilter(cat) {
  filter = cat;
  $$('#shop-filters .chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.cat === cat)));
  $$('[data-cat-tile]').forEach((t) => t.classList.toggle('is-active', t.dataset.catTile === cat));
  const url = new URL(location.href);
  cat === 'alle' ? url.searchParams.delete('categorie') : url.searchParams.set('categorie', cat);
  history.replaceState(null, '', url);
  renderGrid();
}

/* ───────── Cart ───────── */
const count = () => cart.reduce((s, l) => s + l.qty, 0);
const subtotal = () => cart.reduce((s, l) => s + byId[l.id].price * l.qty, 0);

export const cartLines = () => cart.map((l) => ({ p: byId[l.id], qty: l.qty }));
export const cartTotal = subtotal;
export function clearCart() {
  cart = [];
  save();
  renderCart();
}

export function addToCart(id, qty = 1, { silent = false } = {}) {
  const line = cart.find((l) => l.id === id);
  if (line) line.qty += qty;
  else cart.push({ id, qty });
  save();
  renderCart({ pulse: id });
  const badge = $('[data-cart-count]');
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');
  if (!silent) toast(`${byId[id].name} is toegevoegd aan uw winkelwagen.`);
}

function setQty(id, qty) {
  const line = cart.find((l) => l.id === id);
  if (!line) return;
  line.qty = Math.max(0, Math.min(99, qty));
  if (!line.qty) cart = cart.filter((l) => l.id !== id);
  save();
  renderCart({ pulse: id });
}

function removeLine(id) {
  const el = $(`.cart-item[data-line="${id}"]`);
  if (!el || reduceMotion) return setQty(id, 0);
  gsap.to(el, {
    x: 60,
    opacity: 0,
    duration: 0.35,
    ease: 'power2.in',
    onComplete: () => setQty(id, 0),
  });
}

/* Which parts of a working system each product covers */
const PARTS = [
  ['panelen', 'Panelen'],
  ['omvormers', 'Omvormer'],
  ['batterijen', 'Batterij'],
];
const covers = (p) => {
  if (p.id === 'pakket-start') return ['panelen', 'omvormers'];
  if (p.id === 'pakket-compleet') return ['panelen', 'omvormers', 'batterijen'];
  return [p.cat];
};

function systemHTML() {
  const have = new Set(cart.flatMap((l) => covers(byId[l.id])));
  const done = PARTS.filter(([k]) => have.has(k)).length;
  let msg = 'Begin met zonnepanelen of kies een compleet pakket.';
  if (have.has('panelen') && !have.has('omvormers')) msg = 'Voeg een omvormer toe om uw panelen aan te sluiten.';
  else if (!have.has('panelen') && done) msg = 'Zonder panelen geen eigen stroom: voeg panelen of een pakket toe.';
  else if (done === 2) msg = 'Optioneel: met een thuisbatterij gebruikt u ’s avonds uw eigen zonnestroom.';
  else if (done === 3) msg = 'Uw systeem is compleet. Een adviseur stemt alles af op uw dak.';
  return {
    done,
    html: `
    <div class="cart-system${done === 3 ? ' is-complete' : ''}">
      <div class="cs-head"><span class="label">Uw systeem</span><b class="mono">${done} / 3</b></div>
      <div class="cs-bar"><i style="transform:scaleX(${done / 3})"></i></div>
      <ul class="cs-steps">${PARTS.map(([k, t]) => `<li class="${have.has(k) ? 'is-done' : ''}"><svg aria-hidden="true"><use href="#i-check"/></svg>${t}</li>`).join('')}</ul>
      <p class="cs-msg">${msg}</p>
    </div>`,
    missing: PARTS.map(([k]) => k).filter((k) => !have.has(k)),
  };
}

function suggestHTML(missing) {
  const inCart = new Set(cart.map((l) => l.id));
  const pool = (missing.length ? missing : ['laadpalen']).flatMap((cat) => products.filter((p) => p.cat === cat && !inCart.has(p.id)).sort((a, b) => a.featured - b.featured).slice(0, 1));
  const list = pool.slice(0, 2);
  if (!list.length) return '';
  return `
    <div class="cart-suggest">
      <span class="label">Past erbij</span>
      ${list
        .map(
          (p) => `
        <div class="suggest">
          <span class="suggest-thumb">${photo(p)}</span>
          <span class="suggest-name">${p.name}<small>${fmt.eur(p.price)} ${p.unit}</small></span>
          <button class="suggest-add" type="button" data-add="${p.id}" data-suggest aria-label="${p.name} toevoegen"><svg aria-hidden="true"><use href="#i-plus"/></svg></button>
        </div>`
        )
        .join('')}
    </div>`;
}

let shownTotal = 0;
function renderCart({ pulse } = {}) {
  const n = count();
  const badge = $('[data-cart-count]');
  badge.textContent = n;
  badge.classList.toggle('has-items', n > 0);
  $('[data-cart-open]').setAttribute('aria-label', `Winkelwagen openen, ${n} ${n === 1 ? 'artikel' : 'artikelen'}`);
  const headCount = $('#cart-count-label');
  if (headCount) headCount.textContent = n ? `${n} ${n === 1 ? 'artikel' : 'artikelen'}` : '';

  const body = $('#cart-body');
  const foot = $('#cart-foot');
  if (!cart.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="empty-sun" aria-hidden="true"><span></span></div>
        <h3>Uw winkelwagen is nog leeg</h3>
        <p>Begin met panelen, of kies een compleet pakket inclusief installatie.</p>
        <div class="cart-empty-actions">
          <a class="btn btn--sm" href="webwinkel.html">Naar de webwinkel</a>
          <a class="btn btn--ghost btn--sm" href="contact.html">Eerst advies</a>
        </div>
      </div>`;
    foot.hidden = true;
    shownTotal = 0;
    return;
  }
  foot.hidden = false;
  const sys = systemHTML();
  body.innerHTML = `
    ${sys.html}
    <ul class="cart-list">${cart
      .map(({ id, qty }) => {
        const p = byId[id];
        return `
      <li class="cart-item" data-line="${id}">
        <a class="cart-thumb" href="product.html?id=${id}" tabindex="-1" aria-hidden="true">${photo(p)}</a>
        <div class="cart-info">
          <h3><a href="product.html?id=${id}">${p.name}</a></h3>
          <span class="unit">${fmt.eur(p.price)} ${p.unit}</span>
          <div class="qty" role="group" aria-label="Aantal ${p.name}">
            <button type="button" data-dec="${id}" aria-label="Eén minder"><svg width="14" height="14" aria-hidden="true"><use href="#i-minus"/></svg></button>
            <output aria-live="polite">${qty}</output>
            <button type="button" data-inc="${id}" aria-label="Eén meer"><svg width="14" height="14" aria-hidden="true"><use href="#i-plus"/></svg></button>
          </div>
        </div>
        <div class="cart-line-total"><span class="mono">${fmt.eur(p.price * qty)}</span><button type="button" class="cart-remove" data-remove="${id}" aria-label="${p.name} verwijderen"><svg aria-hidden="true"><use href="#i-close"/></svg></button></div>
      </li>`;
      })
      .join('')}</ul>
    ${suggestHTML(sys.missing)}`;

  $('#cart-sub').textContent = fmt.eur(subtotal());
  // Count the total up/down instead of jumping
  const totalEl = $('#cart-total');
  const o = { v: shownTotal };
  const end = subtotal();
  if (reduceMotion || !document.documentElement.classList.contains('cart-open')) totalEl.textContent = fmt.eur(end);
  else gsap.to(o, { v: end, duration: 0.8, ease: 'expo.out', onUpdate: () => (totalEl.textContent = fmt.eur(o.v)) });
  shownTotal = end;

  if (pulse && !reduceMotion) {
    const out = $(`.cart-item[data-line="${pulse}"] output`);
    if (out) gsap.fromTo(out, { yPercent: -60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'back.out(2.5)' });
    const row = $(`.cart-item[data-line="${pulse}"]`);
    row?.classList.add('is-pulse');
    setTimeout(() => row?.classList.remove('is-pulse'), 900);
  }
}

let lastFocus = null;
export function openCart() {
  lastFocus = document.activeElement;
  document.documentElement.classList.add('cart-open');
  $('#cart').setAttribute('aria-hidden', 'false');
  lockScroll(true);
  if (!reduceMotion) {
    gsap.fromTo($$('#cart .cart-system, #cart .cart-item, #cart .cart-suggest, #cart .cart-empty > *, #cart-foot > *'), { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: 'expo.out', delay: 0.12, clearProps: 'transform,opacity' });
  }
  setTimeout(() => $('#cart .drawer-head button').focus(), 50);
}
export function closeCart() {
  if (!document.documentElement.classList.contains('cart-open')) return;
  document.documentElement.classList.remove('cart-open');
  $('#cart').setAttribute('aria-hidden', 'true');
  lockScroll(false);
  lastFocus?.focus?.();
}

/* Fly a thumbnail of the product to the cart icon */
function flyToCart(from, id) {
  if (reduceMotion) return;
  const icon = $('[data-cart-open]');
  const target = icon.getBoundingClientRect();
  const card = from.closest('.product-card, .pdp-gallery, .quickview');
  const img = card?.querySelector('img');
  const r = (img || from).getBoundingClientRect();
  const fly = document.createElement('span');
  fly.className = 'fly';
  fly.innerHTML = img ? `<img src="${byId[id].img}" alt="" />` : '';
  const size = 64;
  fly.style.cssText = `left:${r.left + r.width / 2 - size / 2}px;top:${r.top + r.height / 2 - size / 2}px;width:${size}px;height:${size}px`;
  document.body.appendChild(fly);
  const dx = target.left + target.width / 2 - (r.left + r.width / 2);
  const dy = target.top + target.height / 2 - (r.top + r.height / 2);
  gsap.timeline({ onComplete: () => fly.remove() })
    .fromTo(fly, { scale: 0.4, opacity: 0 }, { scale: 1.15, opacity: 1, duration: 0.25, ease: 'back.out(2)' })
    .to(fly, { x: dx, duration: 0.8, ease: 'power2.inOut' }, 0.2)
    .to(fly, { y: dy, duration: 0.8, ease: 'back.in(1.4)' }, 0.2)
    .to(fly, { scale: 0.2, opacity: 0.2, duration: 0.3, ease: 'power2.in' }, 0.75)
    .add(() => gsap.fromTo(icon, { scale: 1.25 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.35)' }), 0.95);
}

/* ───────── Quick view ───────── */
function openQuick(id) {
  const p = byId[id];
  const dlg = $('#quickview');
  $('#qv-content').innerHTML = `
    <div class="quickview-media">${photo(p, true)}</div>
    <div class="quickview-body">
      <span class="label">${p.catLabel}</span>
      <h2 id="qv-title">${p.name}</h2>
      <ul class="qv-features">${p.features.map((f) => `<li><svg aria-hidden="true"><use href="#i-check"/></svg>${f}</li>`).join('')}</ul>
      <table class="spec-table"><tbody>${p.table.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
      <div class="quickview-buy">
        <div class="price">${fmt.eur(p.price)}<small>${p.unit}</small></div>
        <button class="btn" type="button" data-add="${p.id}">In winkelwagen <svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg></button>
      </div>
      <a class="link-arrow" href="product.html?id=${p.id}">Alle details en installatie-info <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>`;
  dlg.showModal();
  lockScroll(true);
  if (!reduceMotion) {
    gsap.fromTo($('.quickview-media img', dlg), { scale: 1.15, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: 'expo.out' });
    gsap.fromTo($$('.quickview-body > *', dlg), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: 'expo.out', delay: 0.1 });
  }
}

function wireDialog(dlg) {
  if (!dlg) return;
  dlg.addEventListener('close', () => lockScroll(document.documentElement.classList.contains('cart-open')));
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
  });
}

function markAdded(btn) {
  if (!btn.classList.contains('add-btn')) return;
  btn.classList.add('is-added');
  btn.querySelector('span').textContent = 'Toegevoegd';
  btn.querySelector('use').setAttribute('href', '#i-check');
  clearTimeout(btn._t);
  btn._t = setTimeout(() => {
    btn.classList.remove('is-added');
    btn.querySelector('span').textContent = 'Toevoegen';
    btn.querySelector('use').setAttribute('href', '#i-plus');
  }, 1600);
}

export function initShop() {
  renderCart();
  const grid = $('#product-grid');
  if (grid) {
    const fromUrl = new URLSearchParams(location.search).get('categorie');
    if (fromUrl && categories.some((c) => c.id === fromUrl)) filter = fromUrl;
    renderFilters();
    renderGrid(false);
    $('#shop-filters')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-cat]');
      if (chip) setFilter(chip.dataset.cat);
    });
    $$('[data-cat-tile]').forEach((t) =>
      t.addEventListener('click', (e) => {
        e.preventDefault();
        setFilter(t.dataset.catTile);
        $('#catalogus')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      })
    );
    $('#shop-sort')?.addEventListener('change', (e) => {
      sort = e.target.value;
      renderGrid();
    });
  }
  // Footer category links always open the full shop, pre-filtered.
  $$('[data-filter-link]').forEach((a) => {
    a.href = `webwinkel.html?categorie=${a.dataset.filterLink}`;
    if ($('#shop-filters'))
      a.addEventListener('click', (e) => {
        e.preventDefault();
        setFilter(a.dataset.filterLink);
        $('#catalogus')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      });
  });

  // Spotlight that follows the cursor over product media
  if (!isTouch && grid) {
    grid.addEventListener('pointermove', (e) => {
      const media = e.target.closest('.product-media');
      if (!media) return;
      const r = media.getBoundingClientRect();
      media.parentElement.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      media.parentElement.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  }

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const id = add.dataset.add;
      if (!add.closest('#cart')) flyToCart(add, id);
      addToCart(id, 1, { silent: !!add.closest('#cart') });
      markAdded(add);
      if (add.closest('#quickview')) $('#quickview').close();
      return;
    }
    const quick = e.target.closest('[data-quick]');
    if (quick) return openQuick(quick.dataset.quick);
    if (e.target.closest('[data-cart-open]')) return openCart();
    if (e.target.closest('[data-cart-close]')) return closeCart();
    const inc = e.target.closest('[data-inc]');
    if (inc) return setQty(inc.dataset.inc, cart.find((l) => l.id === inc.dataset.inc).qty + 1);
    const dec = e.target.closest('[data-dec]');
    if (dec) {
      const line = cart.find((l) => l.id === dec.dataset.dec);
      return line.qty === 1 ? removeLine(line.id) : setQty(line.id, line.qty - 1);
    }
    const rm = e.target.closest('[data-remove]');
    if (rm) return removeLine(rm.dataset.remove);
  });

  $('#cart').addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
    trapFocus($('#cart'), e);
  });

  wireDialog($('#quickview'));
  wireDialog($('#checkout'));
}
