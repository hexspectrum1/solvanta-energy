// Shared page shell: icon sprite, header, mobile menu, footer, cart drawer, dialogs.
// Injected on every page so index and sub-pages stay identical.
export function injectShell({ home = true } = {}) {
  const p = home ? '' : './';
  document.body.insertAdjacentHTML('afterbegin', `    <!-- Icon sprite -->
    <svg width="0" height="0" style="position: absolute" aria-hidden="true">
      <defs>
        <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></symbol>
        <symbol id="i-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 4h2l2.2 11h10.6l2-8H7" /><circle cx="9.5" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" /></symbol>
        <symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" /></symbol>
        <symbol id="i-whatsapp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.3-4A8 8 0 1 1 8.4 19L4 20Z" /><path d="M9 9.5c.3 1.8 2 3.6 4 4.3l1.2-1.1 1.8.8c-.2 1.1-1.1 1.7-2.1 1.6C11 14.7 8.8 12.6 8.4 10c-.1-1 .6-1.8 1.6-2l.8 1.7L9 9.5Z" /></symbol>
        <symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 8h16M4 16h16" /></symbol>
        <symbol id="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18" /></symbol>
        <symbol id="i-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></symbol>
        <symbol id="i-minus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 12h14" /></symbol>
        <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.6 2.5L16 9.5" /></symbol>
        <symbol id="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></symbol>
        <symbol id="i-leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" /><path d="M5 19 13 11" /></symbol>
        <symbol id="i-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" stroke-linecap="round" /></symbol>
        <symbol id="i-bolt" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" /></symbol>
        <symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></symbol>
        <symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></symbol>
        <symbol id="i-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></symbol>
        <symbol id="i-plug" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v4M15 3v4M6.5 7h11v4a5.5 5.5 0 0 1-11 0V7ZM12 16.5V21" /></symbol>
        <symbol id="i-star" viewBox="0 0 24 24"><path fill="currentColor" d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8L12 2.8Z" /></symbol>
        <symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></symbol>
        <symbol id="logo" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="18" r="7" fill="#F5B553" />
          <path d="M3 22h26" stroke="#F5B553" stroke-width="1.6" stroke-linecap="round" />
          <path d="M16 4v3M7 8.5l2 2M25 8.5l-2 2M3.5 15.5h2.8M25.7 15.5h2.8" stroke="#EF8F3A" stroke-width="1.6" stroke-linecap="round" />
          <rect x="2" y="22.8" width="28" height="9" fill="currentColor" fill-opacity="0" />
        </symbol>
      </defs>
    </svg>

    <!-- Header -->
    <header class="site-header" id="site-header">
      <div class="container header-inner">
        <a href="${p}#top" class="brand" aria-label="Solvanta Energy, naar boven">
          <svg class="brand-mark" aria-hidden="true"><use href="#logo" /></svg>
          <span>Solvanta<small>Energy</small></span>
        </a>
        <nav class="main-nav" aria-label="Hoofdmenu">
          <ul>
            <li><a href="${p}#verhaal">Hoe het werkt</a></li>
            <li><a href="webwinkel.html" data-nav="shop">Webwinkel</a></li>
            <li><a href="${p}#calculator">Besparing</a></li>
            <li><a href="over-ons.html" data-nav="about">Over ons</a></li>
            <li><a href="contact.html" data-nav="contact">Contact</a></li>
          </ul>
        </nav>
        <div class="header-actions">
          <a class="header-phone" href="tel:+31200000000"><svg aria-hidden="true"><use href="#i-phone" /></svg>020 000 0000</a>
          <button class="icon-btn" type="button" data-cart-open aria-label="Winkelwagen openen">
            <svg aria-hidden="true"><use href="#i-cart" /></svg>
            <span class="cart-count" data-cart-count>0</span>
          </button>
          <a class="btn btn--sm" href="contact.html">Gratis offerte</a>
          <button class="icon-btn menu-toggle" type="button" id="menu-open" aria-label="Menu openen" aria-expanded="false" aria-controls="mobile-menu">
            <svg aria-hidden="true"><use href="#i-menu" /></svg>
          </button>
        </div>
      </div>
    </header>

    <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
      <button class="icon-btn mobile-menu-close" type="button" id="menu-close" aria-label="Menu sluiten">
        <svg aria-hidden="true"><use href="#i-close" /></svg>
      </button>
      <nav aria-label="Mobiel menu">
        <a href="./"><span class="mono">01</span>Home</a>
        <a href="webwinkel.html"><span class="mono">02</span>Webwinkel</a>
        <a href="${p}#calculator"><span class="mono">03</span>Besparing</a>
        <a href="over-ons.html"><span class="mono">04</span>Over ons</a>
        <a href="contact.html"><span class="mono">05</span>Contact</a>
      </nav>
      <div class="mobile-menu-foot">
        <a class="btn" href="contact.html">Gratis offerte aanvragen</a>
        <a class="btn btn--ghost" href="tel:+31200000000"><svg aria-hidden="true"><use href="#i-phone" /></svg>+31 20 000 0000</a>
      </div>
    </div>

`);
  document.getElementById('main').insertAdjacentHTML('afterend', `    <footer class="site-footer">
      <div class="footer-bg" aria-hidden="true"><img src="img/street.webp" alt="" loading="lazy" width="1920" height="1080" /></div>
      <div class="container footer-shell">
        <div class="footer-cta">
          <p class="footer-cta-title">Klaar voor <em class="serif-italic">uw eigen zon?</em></p>
          <div class="footer-cta-actions">
            <a class="btn" href="contact.html">Gratis offerte aanvragen <svg class="arrow" aria-hidden="true"><use href="#i-arrow" /></svg></a>
            <a class="btn btn--ghost" href="https://wa.me/31200000000?text=Hallo%20Solvanta%2C%20ik%20heb%20interesse%20in%20zonnepanelen." target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-whatsapp" /></svg>WhatsApp ons</a>
          </div>
        </div>
        <div class="footer-glass">
          <div class="footer-grid">
            <div>
              <a href="${p}#top" class="brand"><svg class="brand-mark" aria-hidden="true"><use href="#logo" /></svg><span>Solvanta<small>Energy</small></span></a>
              <p class="footer-about">Zonnepanelen, thuisbatterijen en installatie in de Randstad. Opgericht in 2018 in Amsterdam. Eigen monteurs, vaste prijzen.</p>
              <form class="newsletter" data-newsletter novalidate>
                <label class="visually-hidden" for="nl-email">E-mailadres voor de nieuwsbrief</label>
                <input id="nl-email" name="email" type="email" placeholder="Uw e-mailadres" autocomplete="email" required />
                <button type="submit" aria-label="Aanmelden voor de nieuwsbrief"><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
              </form>
              <p class="newsletter-note">Vier keer per jaar tips over besparen. Afmelden kan altijd.</p>
            </div>
            <div>
              <h3 class="footer-h">Webwinkel</h3>
              <ul>
                <li><a href="${p}#producten" data-filter-link="panelen">Zonnepanelen</a></li>
                <li><a href="${p}#producten" data-filter-link="batterijen">Thuisbatterijen</a></li>
                <li><a href="${p}#producten" data-filter-link="omvormers">Omvormers</a></li>
                <li><a href="${p}#producten" data-filter-link="laadpalen">Laadpalen</a></li>
                <li><a href="${p}#producten" data-filter-link="pakketten">Complete pakketten</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer-h">Solvanta</h3>
              <ul>
                <li><a href="over-ons.html">Over ons</a></li>
                <li><a href="${p}#verhaal">Hoe het werkt</a></li>
                <li><a href="over-ons.html#werkwijze">Installatie</a></li>
                <li><a href="${p}#calculator">Besparingscalculator</a></li>
                <li><a href="${p}#faq">Veelgestelde vragen</a></li>
                <li><a href="contact.html">Offerte aanvragen</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer-h">Contact</h3>
              <ul>
                <li><a href="tel:+31200000000">+31 20 000 0000</a></li>
                <li><a href="mailto:info@solvanta.example">info@solvanta.example</a></li>
                <li>Amsterdam · Rotterdam<br />Utrecht · Den Haag</li>
                <li class="footer-hours">Ma–vr 8:00–18:00</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© <span data-year>2026</span> Solvanta Energy B.V. · KvK [nummer]</span>
            <span class="demo-note">Demo — fictief bedrijf. Producten, prijzen en specificaties zijn illustratief.</span>
            <span class="footer-legal"><a href="privacy.html">Privacy</a><a href="voorwaarden.html">Voorwaarden</a><a href="privacy.html#cookies">Cookies</a></span>
          </div>
        </div>
      </div>
      <div class="footer-word" aria-hidden="true">Solvanta</div>
    </footer>
    <!-- Cart drawer -->
    <div class="drawer-scrim" data-cart-close></div>
    <aside class="drawer" id="cart" aria-labelledby="cart-title" aria-hidden="true" tabindex="-1">
      <div class="drawer-head">
        <div><h2 id="cart-title">Winkelwagen</h2><span class="drawer-count mono" id="cart-count-label"></span></div>
        <button class="icon-btn" type="button" data-cart-close aria-label="Winkelwagen sluiten"><svg aria-hidden="true"><use href="#i-close" /></svg></button>
      </div>
      <div class="drawer-body" id="cart-body" data-lenis-prevent></div>
      <div class="drawer-foot" id="cart-foot">
        <div class="totals-row"><span>Subtotaal (excl. installatie)</span><span class="mono" id="cart-sub">€ 0</span></div>
        <div class="totals-row"><span>Dakscan en advies</span><span class="mono eco-text">Gratis</span></div>
        <div class="totals-row total"><span>Indicatie totaal</span><span id="cart-total">€ 0</span></div>
        <button class="btn btn--block btn--shine" type="button" id="cart-checkout">Gratis offerte aanvragen <svg class="arrow" aria-hidden="true"><use href="#i-arrow" /></svg></button>
        <ul class="cart-trust">
          <li><svg aria-hidden="true"><use href="#i-shield" /></svg>Nu niets betalen</li>
          <li><svg aria-hidden="true"><use href="#i-clock" /></svg>Reactie binnen 2 werkdagen</li>
        </ul>
      </div>
    </aside>

    <!-- Quick view -->
    <dialog class="modal" id="quickview" aria-labelledby="qv-title">
      <button class="icon-btn modal-close" type="button" data-close aria-label="Sluiten"><svg aria-hidden="true"><use href="#i-close" /></svg></button>
      <div class="quickview" id="qv-content"></div>
    </dialog>

    <!-- Checkout -->
    <dialog class="modal modal--quote" id="checkout" aria-labelledby="co-title">
      <button class="icon-btn modal-close" type="button" data-close aria-label="Sluiten"><svg aria-hidden="true"><use href="#i-close" /></svg></button>
      <div class="quote-dialog">
        <aside class="quote-aside">
          <div class="qa-sun" aria-hidden="true"></div>
          <span class="label">Gratis offerte</span>
          <h2 id="co-title" class="qa-title">Uw systeem, <em class="serif-italic">op maat.</em></h2>
          <ul class="qa-list" id="quote-aside-list"></ul>
          <div class="qa-total"><span>Indicatie totaal</span><b id="quote-aside-total">€ 0</b></div>
          <p class="qa-note"><svg aria-hidden="true"><use href="#i-shield" /></svg>U betaalt nu niets. Een adviseur controleert uw keuze en stuurt een vaste prijs.</p>
        </aside>
        <div class="quote-main" data-quote-wizard="cart"></div>
      </div>
    </dialog>

    <!-- Mobile action bar -->
    <nav class="action-bar" id="action-bar" aria-label="Snelle acties">
      <a href="tel:+31200000000"><svg aria-hidden="true"><use href="#i-phone" /></svg>Bel</a>
      <a href="https://wa.me/31200000000?text=Hallo%20Solvanta%2C%20ik%20heb%20interesse%20in%20zonnepanelen." target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-whatsapp" /></svg>WhatsApp</a>
      <a class="primary" href="contact.html">Offerte</a>
    </nav>

    <div class="toast-region" id="toasts" role="status" aria-live="polite"></div>
    <div class="scroll-progress" aria-hidden="true"><i></i></div>
    <div class="page-curtain" aria-hidden="true"><div class="curtain-sun"></div><svg class="curtain-logo"><use href="#logo" /></svg></div>

`);
  const page = document.body.dataset.page;
  document.querySelectorAll(`[data-nav="${page}"]`).forEach((a) => {
    a.classList.add('is-active');
    a.setAttribute('aria-current', 'page');
  });
}
