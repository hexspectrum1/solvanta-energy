# Solvanta Energy — demo website

Dutch (nl-NL) storytelling + webshop website for **Solvanta Energy B.V.**, a **fictional** solar installer used as a demo. Never present it as a real business: the footer always carries "Demo — fictief bedrijf".

## Company facts (the only facts we may state)

| Field | Value |
|---|---|
| Legal name | Solvanta Energy B.V. (fictief) |
| Founded | 2018 |
| HQ | Amsterdam, Nederland |
| Employees | 35 (illustratief) |
| Service areas | Amsterdam, Rotterdam, Utrecht, Den Haag |
| Services | Zonnepanelen, thuisbatterijen, installatie (plus omvormers, laadpalen in the shop) |
| Phone | +31 20 000 0000 |
| Email | none given — use `info@solvanta.example` (reserved demo domain) |

Do not invent reviews, certificates, install counts, awards or customer names. The reviews section (`src/data/reviews.js`) holds **placeholder** reviews flagged `demo:true`: they must stay labelled "Voorbeeldreview" / "Voorbeeldweergave" with the demo note until real Google Business Profile reviews replace them. Product specs and prices in `src/data/products.js` are illustrative demo data.

## Stack

- **Vite** (vanilla JS, no framework) — `npm run dev`, `npm run build`, output in `dist/`.
- **GSAP + ScrollTrigger** for all scroll animation. **Lenis** for smooth scroll (desktop pointer only; native scroll on touch).
- Fonts self-hosted via `@fontsource`: **Instrument Serif** (display, 400 + italic only), **Geist Variable** (body), **Geist Mono Variable** (labels, specs, numbers).
- Multi-page Vite build (`vite.config.js`): `index.html` (story + 6 featured products), `webwinkel.html` (full catalogue, category tiles, `?categorie=`), `over-ons.html`, `contact.html` (quote wizard), `product.html?id=…`, `privacy.html`, `voorwaarden.html`, `404.html`. Page transitions: a curtain via `sessionStorage['sv-nav']` + inline head script on every page. Header, footer, cart drawer and dialogs are injected by `src/js/shell.js` on every page; sub-pages boot from `src/page.js`.
- No React. Components are plain JS modules in `src/js/` that enhance semantic HTML in `index.html`.

## Folder map

```
index.html              all sections, semantic markup, Dutch copy
src/main.js             home entry: imports CSS, boots every module
src/page.js             sub-page entry (product detail renderer, legal, 404)
src/css/                tokens, base, components, sections, theme (glass + Golden Hour overrides), pages
src/js/                 one module per feature (hero-sequence, story, shop, cart, calculator, ...)
src/data/products.js    product catalog (single source of truth for the shop)
public/frames/          hero frame sequence, webp, frame_0001.webp …  (desktop) and frames/p/ (portrait cut)
public/img/             reference photography (webp); img/products/p1–p8.webp studio product shots; garage.webp, street.webp lifestyle
scripts/                ffmpeg helpers to regenerate frames
```

## Design system

Palette "Golden Hour" — sampled from the reference photos (warm dusk, honey sun, lavender sky). Tokens live in `src/css/tokens.css`.

| Token | Hex | Use |
|---|---|---|
| `--midnight` | #14100D | dark background (warm espresso, never blue-black) |
| `--surface` | #221B15 | dark cards |
| `--champagne` | #F5B553 | honey: key numbers, focus ring |
| `--amber` / `--ember` | #EF8F3A / #D8643A | sunset gradient (`--sunset`) for primary buttons, gradient text |
| `--peach` / `--lavender` | #F6C3A0 / #C9BDD9 | sky glows behind day sections |
| `--ivory` / `--sand` | #F7EFE3 / #E8D8C0 | daylight sections, product photo backdrop |
| `--day-ink` / `--day-muted` | #261C14 / #6F5F51 | text on ivory |
| `--text` / `--muted` | #FBF3E8 / #C3B2A0 | text on dark |
| `--eco` / `--eco-hi` | #6F9A55 / #9CC57F | savings numbers only |

- Type: Instrument Serif 400 for headings (italic words get the sunset gradient), Geist body, Geist Mono uppercase labels +0.16em.
- **Glass** is the signature surface: `backdrop-filter: blur(22px) saturate(1.6)`, warm translucent fill, 1px inner light border, inset top highlight. Dark glass over photos/dark sections, light glass on ivory. Header is a floating glass pill; footer is a glass panel over `street.webp`.
- Radius 12 / 28 / 999. Spacing in 8px steps. Container 1240px. No pure-black shadows; shadows are warm brown.
- Story arc: the page goes **night → sunrise → daylight** as you scroll, then ends warm at dusk in the footer.

## Motion rules

- Easing `cubic-bezier(0.22,1,0.36,1)` for reveals; linear (`scrub`) for scroll-linked values.
- Reveals: fade-up 24px, 0.8s, stagger 0.08s, once.
- Showpieces: hero frame scrub, energy-flow story, exploded panel, sunrise word reveal. Supporting motion lives in `src/js/fx.js`: masked heading word reveals, magnetic buttons, cursor glow on cards, image zoom reveals, reviews marquee, page curtain, scroll progress.
- `prefers-reduced-motion`: no pinning/scrub transforms; show the hero as a still frame, keep opacity fades only.
- Animate only `transform` and `opacity`. Canvas draws are rAF-throttled.

## Copy rules

- All visitor-facing text in Dutch, formal **"u"**, never "je". Includes alt text, aria labels, form errors, toasts.
- Euro formatting via `Intl.NumberFormat('nl-NL', {style:'currency', currency:'EUR'})`; decimal comma.
- Prices shown "incl. btw". Checkout is a demo: it creates an aanvraag (request), never takes payment.

## Webshop behaviour

- Catalog renders from `src/data/products.js`; filter chips by category; quick-view dialog (`<dialog>`).
- Cart persists in `localStorage` key `solvanta-cart`; drawer with qty steppers, a "Uw systeem" completeness check (panelen/omvormer/batterij), suggestions, and "Gratis offerte aanvragen" → 3-step quote wizard (`src/js/quote.js`, also used on the home contact section and `contact.html`).
- Forms validate inline in Dutch; on submit show a toast — no network calls.

## Hero frame sequence

Generated from `final shot.mp4` (1344×768, 24fps, 158 frames) with `scripts/frames.sh`. Landscape frames 1344w webp q72; portrait frames (`frames/p/`) are a 576×768 cut around the house, enlarged to 720×960, used when the screen is upright and ≤1100px wide. Canvas draws with `object-fit: cover` math and preloads progressively (first frame first).

## Quality checks before saying "done"

1. `npm run build` passes, no console errors.
2. Check at 390px, 768px, 1440px widths.
3. No English visible to visitors. Keyboard: all controls focusable, visible champagne focus ring, dialogs trap focus and close on Esc.
4. Lighthouse-ish: hero first frame visible fast; images lazy below the fold.
