# Solvanta Energy — audit and implementation plan

Status: **phase 1 (audit + frontend) in progress on branch `next-port`**; the Next.js port is done. 21 December 2026.
Scope source: the "Complete production website development" brief.

---

## 1. Audit of the current project

### 1.1 Stack and architecture

| Item | Today |
|---|---|
| Framework | Vite 8, vanilla JavaScript (no React), multi-page build |
| Animation | GSAP 3 + ScrollTrigger, Lenis smooth scroll (desktop pointer only) |
| Fonts | Self-hosted via @fontsource: Instrument Serif, Geist, Geist Mono |
| Styling | Plain CSS, 7 files (~7,200 lines): `tokens`, `base`, `components`, `sections`, `theme`, `pages`, `upgrade` |
| Data | Static JS modules: `src/data/products.js` (10 products, 6 categories), `src/data/reviews.js` (8 placeholder reviews) |
| Backend | **None.** No server, database, auth, email or file storage |
| Hosting | GitHub Pages (static only), auto-deploy from `main` via `.github/workflows/deploy.yml` |
| Live URL | https://hexspectrum1.github.io/solvanta-energy/ |

### 1.2 Routes (8 HTML pages)

| Page | File | Entry |
|---|---|---|
| Home (story + 6 featured products) | `index.html` | `src/main.js` |
| Webwinkel (catalogue, category tiles, `?categorie=`) | `webwinkel.html` | `src/page.js` |
| Over ons | `over-ons.html` | `src/page.js` |
| Contact + quote wizard | `contact.html` | `src/page.js` |
| Product detail (`?id=`) | `product.html` | `src/page.js` |
| Privacy | `privacy.html` | `src/page.js` |
| Voorwaarden | `voorwaarden.html` | `src/page.js` |
| 404 | `404.html` | `src/page.js` |

Header, footer, cart drawer and dialogs are injected on every page by `src/js/shell.js`.

### 1.3 Existing modules worth keeping (the design system)

| Module | What it does | Port plan |
|---|---|---|
| `hero.js` | 158-frame canvas scrub (landscape 1344w, portrait cut 720×960 webp), preloader | Client component; keep frame assets |
| `scenes.js` | Energy-flow story, exploded panel, sunrise, horizontal process, monitor dashboard | Client components, one per scene |
| `fx.js` | Heading word reveals, magnetic buttons, card glow, page curtain, reviews marquee, area map, timeline | Shared client hooks |
| `shop.js` | Catalogue grid, filters, quick view, cart drawer with system check, fly-to-cart | Re-implement against the database |
| `quote.js` | 3-step quote wizard with success animation | Keep UI, post to a real server action |
| `calculator.js` | Savings calculator with monthly bars | Replace engine, keep UI |
| `forms.js` | Dutch inline validation (email, postcode, phone) | Reuse rules on client **and** server (zod) |
| Inline boot screen | Prevents the unstyled flash on first load | Not needed in Next.js (CSS is in `<head>`), keep the look |

### 1.4 Hardcoded content (must move to the database or CMS)

- All page copy in the 8 HTML files and in `shell.js` (navigation, footer, cart texts).
- The product catalogue, prices and specifications (`products.js`). These are **illustrative demo data**.
- The reviews (`reviews.js`). These are **placeholders**, labelled "Voorbeeldreview".
- Company facts: phone, email, cities, opening hours, founding year, headcount.
- Calculator constants (see 1.6).

### 1.5 Forms and interactions that are not real today

None of these send or store anything. They must become real, or be clearly marked as demo, before launch:

| Interaction | Current behaviour |
|---|---|
| Quote wizard (home, contact page, cart checkout) | Validates, then shows a success panel saying "Demo: er is niets verzonden." |
| Newsletter form in the footer | Shows the toast "U bent aangemeld" with **no** backend. This is a fake success message and must be fixed or removed. |
| Cart "checkout" | Opens the quote wizard; no order is created |
| Reviews section | Placeholder reviews, not linked to Google |
| Footer KvK number | Shows `KvK [nummer]` |
| Cookie link | Points to `privacy.html#cookies`; there is no consent manager. The site uses only `localStorage` (cart) and `sessionStorage` (page transition), no tracking cookies today. |

### 1.6 Calculator logic (current)

- Single formula: yield = panels × 430 Wp × 0.85 kWh/Wp per year.
- Self-consumption is a fixed share: 36 % without a battery, 72 % with one.
- Feed-in compensation is fixed at €0.07/kWh.
- Investment is fixed at €345 per panel + €1,500, plus €5,990 for a battery.
- Monthly yield and use profiles are hardcoded arrays, used only for the bar chart.
- No orientation, tilt, postcode, export charges or battery efficiency inputs.
- Results are not stored and do not create a lead.

### 1.7 Quality checks done during the audit

- **Links:** all 51 internal links on the live site resolve, including page anchors. No broken links.
- **Responsive:** tested at 360, 390, 768, 1024 and 1440 px; no horizontal overflow; the phone story, app section and footer issues were fixed on 21 December.
- **Console:** no errors on any page.
- **Accessibility:** focus rings, Esc-to-close dialogs and reduced-motion support are present. A formal axe/Lighthouse pass has not been run yet.
- **Performance risk:** the hero frames are about 12 MB in total (loaded progressively). This needs an explicit budget in the new build.

### 1.8 Claims on the site that must be confirmed by the client

The brief forbids invented details. These statements are on the site today and need written confirmation, or removal:

- "Meestal binnen één dag geïnstalleerd" / "binnen één werkdag klaar" (installation time).
- "25 jaar productgarantie op panelen, 10 jaar op omvormers en batterijen".
- "Reactie binnen 2 werkdagen".
- "Eigen monteurs" (own installers, no subcontractors).
- The 35 employees figure (currently labelled "illustratief").
- All product names, brands, prices and specifications.
- New in phase 1 (service pages): that Solvanta serves business customers (`/zakelijk`), offers maintenance and fault-finding (`/onderhoud`), replaces existing inverters, and installs chargers in about half a day.
- Warranty and withdrawal terms on `/garantie` and `/herroeping` (drafts, need legal review).

---

## 2. Key decisions before building

These are the client's or owner's calls. Each one changes what gets built.

| # | Decision | Recommendation | Why |
|---|---|---|---|
| D1 | Hosting | **Vercel** (client-owned account) | GitHub Pages only serves static files; it cannot run Next.js server actions, auth or API routes. |
| D2 | Email provider | **Resend** (or Postmark) | Simple API, EU-friendly, good deliverability. Needs a verified sending domain. |
| D3 | Spam protection | **Cloudflare Turnstile** + honeypot field + server-side rate limit | Privacy-friendlier than reCAPTCHA (no Google tracking cookies). |
| D4 | Rate limiting store | **Upstash Redis** (or a Supabase table as a fallback) | Works on serverless. |
| D5 | PDF quotations | **@react-pdf/renderer**, rendered on the server | Branded layout in code, no headless browser needed. |
| D6 | Languages | `next-intl`: Dutch at `/`, English at `/en` | Dutch stays the default with clean URLs. |
| D7 | Error monitoring | **Sentry** (EU region) | Server and client errors in one place. |
| D8 | E-commerce | **Out of scope for now.** Keep "aanvraag" (request) flow; prepare tables for Mollie only | The brief says do not build checkout until approved. Consumer checkout also triggers Dutch distance-selling rules (14-day withdrawal). |
| D9 | Supabase region | **EU (Frankfurt)** | GDPR data residency. |

Accounts the client must create and own (I cannot create accounts or enter their secrets):
GitHub organisation or repo transfer, Vercel, Supabase, Resend, Cloudflare (Turnstile), Upstash, Sentry, the domain registrar.
The client (or you) adds the keys as environment variables in Vercel; they never go in the code.

---

## 3. Target architecture

```
Next.js, current stable release (App Router, TypeScript, server components by default)
├── app/(site)/[locale]/…        public website, statically generated + revalidated
├── app/admin/…                  admin dashboard (server-rendered, auth required)
├── app/api/…                    webhooks only (email events, later Mollie)
├── lib/server/…                 server actions, permission checks, zod schemas
├── lib/calculator/…             pure, unit-tested energy engine
├── components/site/…            ported design system (existing CSS + GSAP scenes)
├── components/admin/…           dashboard UI
├── emails/…                     React Email templates (NL + EN)
├── pdf/…                        quotation PDF template
└── supabase/migrations/…        SQL migrations, RLS policies, seed (demo data flagged)
```

Principles:

- **The design is ported, not redrawn.** The existing CSS files move over as global CSS with their tokens unchanged. GSAP scenes become small `'use client'` components that run the same code inside `useEffect`, with cleanup on unmount.
- **Public pages read from the database at build time and revalidate** (on-demand revalidation when an admin saves). Product edits appear without a code change or redeploy.
- **Every write goes through a server action** that validates with zod, checks permissions on the server, and is backed by Row Level Security in the database.
- **Prices, VAT and totals are always computed on the server.** The browser only sends IDs and quantities.
- Only the Supabase **anon** key reaches the browser. The service-role key is used only in server code and never in a `NEXT_PUBLIC_` variable.

### 3.1 Public routes (Dutch default, English mirror under `/en`)

| Page | Dutch URL | English URL |
|---|---|---|
| Home | `/` | `/en` |
| Zonnepanelen | `/zonnepanelen` | `/en/solar-panels` |
| Thuisbatterijen | `/thuisbatterijen` | `/en/home-batteries` |
| Omvormers | `/omvormers` | `/en/inverters` |
| Laadpalen | `/laadpalen` | `/en/ev-chargers` |
| Zakelijk | `/zakelijk` | `/en/commercial` |
| Onderhoud | `/onderhoud` | `/en/maintenance` |
| Dakscan | `/dakscan` | `/en/roof-assessment` |
| Producten | `/producten` | `/en/products` |
| Product detail | `/producten/[categorie]/[slug]` | `/en/products/[category]/[slug]` |
| Projecten | `/projecten` (+ `/projecten/[slug]`) | `/en/projects` |
| Over ons | `/over-ons` | `/en/about` |
| Contact | `/contact` | `/en/contact` |
| Werkgebied | `/werkgebied/[stad]`, only Amsterdam, Rotterdam, Utrecht, Den Haag | `/en/service-area/[city]` |
| Privacy | `/privacy` | `/en/privacy` |
| Cookies | `/cookies` | `/en/cookies` |
| Algemene voorwaarden | `/voorwaarden` | `/en/terms` |
| Garantie | `/garantie` | `/en/warranty` |
| Herroeping en retour | `/herroeping` | `/en/returns` |

Old URLs (`/webwinkel.html`, `/product.html?id=…`, `/over-ons.html`, …) get permanent redirects.

### 3.2 Admin routes

`/admin/login`, `/admin/wachtwoord-vergeten`, `/admin/dashboard`, and one route per module:
producten, categorieen, voorraad, klanten, leads, offertes, orders, projecten, reviews, faq, paginas, media, seo, bedrijf, gebruikers, meldingen, audit-log, calculator.

---

## 4. Database design (Supabase PostgreSQL)

All tables: `id uuid primary key default gen_random_uuid()`, `created_at`, `updated_at` (trigger), foreign keys with explicit `on delete` behaviour, indexes on every foreign key and every filter column.

| Area | Tables |
|---|---|
| Identity and access | `profiles` (1:1 with `auth.users`), `roles`, `permissions`, `role_permissions`, `user_roles` |
| Settings | `company_settings` (single row: legal name, KvK, BTW-id, address, phone, email, hours, regions, certifications), `website_settings`, `calculator_settings` (versioned) |
| Catalogue | `categories`, `brands`, `products`, `product_translations`, `product_images`, `product_specifications`, `product_documents` (datasheets), `related_products`, `inventory` |
| CRM | `customers`, `leads`, `lead_notes`, `lead_activities`, `calculator_submissions` |
| Sales | `quotations`, `quotation_items`, `orders`, `order_items` (orders prepared, not exposed publicly) |
| Operations | `installation_projects`, `project_images`, `project_assignments` |
| Content | `services`, `testimonials`, `faqs`, `cms_pages`, `cms_page_translations`, `media` |
| System | `notifications`, `audit_logs`, `consent_records`, `data_requests` (GDPR) |

Key rules:

- **Money** as `integer` cents, VAT rate as `numeric(5,2)`, currency `EUR`. Never floats.
- **Products** support `price_mode` = `fixed` | `on_request`, `status` = `draft` | `published` | `archived`, `is_featured`, SEO fields, and a unique `sku` and `slug`.
- **Quotations** are numbered `SV-OFF-2027-00001` from a sequence. When issued, each line stores a **snapshot** (name, SKU, unit price, VAT rate, VAT amount). An issued quotation's lines become read-only (enforced by a trigger, not only by the UI).
- **Leads** get a reference `SV-2027-XXXXX` from a sequence. Status is an enum: `new`, `contacted`, `assessment_scheduled`, `quotation_sent`, `negotiation`, `won`, `lost`.
- **Audit log** rows are insert-only (no update/delete policy for anyone).

### 4.1 Row Level Security

- RLS **on for every table.**
- A `security definer` function `has_permission(text)` reads the caller's roles. Policies call it, for example `products: update using (has_permission('products.write'))`.
- Public (anonymous) reads go through **views or policies that return only published rows** (`status = 'published'`).
- Anonymous users **cannot insert into tables directly**. Lead creation goes through a server action that validates, rate-limits, checks Turnstile, and then inserts with the server client.
- Installers see only projects they are assigned to.

### 4.2 Roles and permissions

| Permission area | Super Admin | Admin | Product Mgr | Sales Mgr | Installer | Content Mgr |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Users and roles | ✓ | – | – | – | – | – |
| Company and SEO settings | ✓ | ✓ | – | – | – | SEO only |
| Products, categories, inventory | ✓ | ✓ | ✓ | read | – | – |
| Calculator settings | ✓ | ✓ | ✓ | – | – | – |
| Leads, customers | ✓ | ✓ | – | ✓ | – | – |
| Quotations | ✓ | ✓ | – | ✓ | – | – |
| Installation projects | ✓ | ✓ | – | ✓ | assigned only | – |
| Pages, FAQs, testimonials, media | ✓ | ✓ | media | – | project photos | ✓ |
| Audit log | ✓ | read | – | – | – | – |

The same table is enforced three times: the admin sidebar (convenience only), every server action (`requirePermission()`), and RLS (final guard).

### 4.3 Storage buckets

| Bucket | Access | Rules |
|---|---|---|
| `public-media` | public read | images only (jpeg, png, webp, avif), ≤ 8 MB, magic-byte check on the server, re-encoded to webp |
| `datasheets` | public read | PDF only, ≤ 15 MB |
| `project-photos` | private, signed URLs | installers and admins only |
| `quotations` | private, signed URLs | generated PDFs |

---

## 5. Calculator engine (replaces the current formula)

A pure TypeScript module with unit tests, fed by `calculator_settings` that admins can edit and version.

Inputs: annual consumption, postcode (to region), property type, orientation, tilt, panel count, panel wattage, purchase tariff, feed-in compensation, export charges, battery capacity, battery round-trip efficiency, investment (default derived from catalogue prices, overridable).

Model:

1. Annual yield = kWp × specific yield (kWh/kWp, configurable, default for the Netherlands) × orientation/tilt factor from a configurable table.
2. Split yield and consumption into **12 months** using configurable monthly profiles, then into a **typical day per month** (hourly solar curve vs. household load curve).
3. Per hour: direct self-consumption, then battery charge (capped by capacity and efficiency), then export. In the evening: battery discharge, then grid import.
4. Money: avoided purchases × tariff + exports × (compensation − export charges). The default settings reflect that **net metering (salderen) ends on 1 January 2027**.
5. Payback = investment ÷ annual saving, shown as a range (± uncertainty band from settings).

Results shown: annual generation, self-consumption %, grid import, export, battery contribution, annual saving (range), investment, payback (range).

Required disclosures on the page: the assumptions used (with their values), that results are **estimates and not a guarantee**, and that battery profitability depends on tariffs and the household's usage. "Vraag een berekening op maat aan" turns the result into a lead with the full input and output snapshot stored in `calculator_submissions`.

The default figures (specific yield, tariffs, export charges) must be **checked by the client before publication**.

---

## 6. Phased delivery

Each phase ends with the same gate: run the app, test the features, check 390 / 768 / 1440 px, browser console and server logs clean, verify database writes and permissions, update the docs. The next phase starts only after the gate passes.

Accounts and decisions (section 2) are a precondition, not a phase: phase 2 cannot start until the Supabase project exists.

| Phase | Goal | Main work | Done when |
|---|---|---|---|
| **1. Existing website audit and frontend improvements** | Same premium site on the new foundation, with every public page the brief asks for | Audit (section 1). Next.js + TypeScript port with identical look and motion; redirects from old URLs. New pages from static content: service pages (zonnepanelen, thuisbatterijen, omvormers, laadpalen, zakelijk, onderhoud, dakscan), projecten, werkgebied per city, cookies, garantie, herroeping. Services overview on the home page and in the navigation. Remove the fake newsletter success. All new copy only uses confirmed facts; legal texts marked as drafts | All public routes render at 390 / 768 / 1440 px, no console or server errors, no fake success messages left, build passes |
| **2. Database and authentication** | Data foundation | Supabase (EU) migrations for all tables in section 4; RLS and `has_permission`; roles seed; storage buckets; demo data seeded with `is_demo = true`; admin login, password reset, MFA option; public pages read products, services, FAQs and settings from the database with on-demand revalidation | RLS tests pass for every role; login and reset work; editing a product in Supabase updates the site without a deploy |
| **3. Admin dashboard and product management** | Content management | `/admin` shell with sidebar and role-aware menu; dashboard overview; products (create, edit, archive, delete, publish), categories, inventory, specifications, images, datasheets, related products; media library with secure uploads; services, FAQs, pages, testimonials (source + consent), company settings, users and roles, audit log | A product manager publishes a new product with photos and it appears on the site; every change shows in the audit log |
| **4. CRM and enquiry management** | Real enquiries, worked by staff | Quote wizard, contact form and calculator post to server actions with zod validation, Turnstile, honeypot and rate limits; reference numbers; confirmation and staff emails; leads list with search, filters, status pipeline, assignment, notes, activity timeline, notifications, CSV export; customers; installation projects | A test enquiry lands in the database, both emails arrive, spam is blocked; a sales manager works a lead from new to won; an installer cannot see leads |
| **5. Calculator and quotation system** | Sales tools | Configurable calculator engine (section 5) with admin-editable, versioned settings; quote builder (products, services, labour, extra charges, discounts), server-side VAT, validity date, snapshot on issue, branded PDF, email with link, accept/reject tracking | Calculator unit tests pass; an issued quote is immutable and its PDF totals match the database to the cent |
| **6. Security, testing and deployment** | Production | English version (`/en`); cookie consent manager; GDPR export and deletion, retention job; SEO (metadata, sitemap, robots, JSON-LD); image and frame optimisation; accessibility pass; security review and dependency audit; automated tests (unit, RLS, end-to-end) in CI; Sentry; backups; Vercel production with domain and HTTPS; staff guide | Lighthouse 90+ where practical, no critical security issues, legal texts reviewed by a Dutch legal professional, production tested end to end |

E-commerce with online payment (Mollie) stays out of scope until it is approved separately (decision D8).

Documentation delivered along the way: `README` (setup), `docs/DEPLOYMENT.md`, `docs/DATABASE.md` (schema + RLS), `docs/ADMIN_GUIDE.md` (Dutch, for staff), `docs/SECURITY.md`, and an updated `CLAUDE.md`.

---

## 7. What the client must supply

Nothing below can be invented; until it arrives, the site shows clearly labelled demo data.

- Registered business name, KvK number, BTW-id, visiting and postal address.
- Real email address and sending domain, business hours.
- Certifications and memberships (only ones actually held), with certificate numbers.
- Product range: brands, models, SKUs, prices incl. VAT, datasheets, real photos, warranty terms.
- Real customer reviews (or a Google Business Profile to link), and real project photos with customer permission.
- Confirmation of the claims listed in section 1.8.
- Calculator defaults (yield, tariffs, export charges, installation pricing) reviewed by someone at the company.
- Legal texts: I can draft privacy, cookie, terms, warranty and withdrawal pages, but **a Dutch legal professional must review them** before launch.
- The domain name.

---

## 8. Risks

| Risk | Mitigation |
|---|---|
| Losing the premium feel in the port | Phase 1 is a pixel-and-motion parity port before any new feature; side-by-side checks against today's site |
| Hero frames (12 MB) hurting mobile scores | AVIF frames, fewer frames on mobile, start loading after first paint, still poster for slow connections and reduced motion |
| Energy rules changing (end of net metering 2027, export charges) | All tariffs in admin-editable, versioned settings; disclosure text next to results |
| Permission mistakes | Automated RLS tests per role in CI; server checks on every action; audit log |
| Spam and abuse on public forms | Turnstile, honeypot, rate limit per IP and per email, server validation |
| Scope size | Strict phase gates; e-commerce deferred until approved |

---

## 9. Next step

Finish phase 1 (frontend improvements). In parallel the owner creates the Supabase project (EU, Frankfurt) so phase 2 can start.

---

## 10. Progress log

### Phase 1, part A — Next.js port (done, branch `next-port`)

- Next.js 16 App Router + TypeScript 6. All CSS and GSAP/Lenis modules carried over unchanged in behaviour.
- Page markup converted 1:1 from the Vite HTML into JSX (`components/site/generated/`); header, footer, cart and dialogs are server-rendered instead of injected by JavaScript.
- Product detail pages are now server-rendered and statically generated (`/producten/[categorie]/[slug]`), with their own titles, descriptions and canonical URLs.
- Old URLs (`/webwinkel.html`, `/product.html?id=…`, …) redirect permanently.
- Fixed during the port: arriving on `/#calculator` (or any home anchor) from another page now lands on the section (the old load-event hook fired too early under Next.js).
- Verified: home section positions at 1440 px match the live site within 1–3 px; all routes, redirects, cart, product page, quote wizard, page curtain and anchor jumps work; no horizontal overflow at 390 and 768 px; no console or server errors; production build passes.
- Not yet: Lighthouse baseline (needs a production deploy), reviews section is still rendered in the browser (moves to the server with the database in phase 2).

### Phase 1, part B — frontend improvements (done, branch `next-port`)

- New pages, all static and statically generated:
  - Service pages: `/zonnepanelen`, `/thuisbatterijen`, `/omvormers`, `/laadpalen`, `/zakelijk`, `/onderhoud`, `/dakscan`, plus the overview `/diensten`. Content in `lib/site/content/services.ts`; one template (`components/site/pages/ServicePage.tsx`).
  - `/projecten`: sfeerbeelden, clearly labelled as such ("Voorbeeldweergave … geen klantprojecten").
  - `/werkgebied` and `/werkgebied/[stad]` for the four cities only (no invented local facts).
  - `/cookies`, `/garantie`, `/herroeping`: draft legal texts, marked "Concepttekst … juridisch controleren".
- Home: a services row ("Alles voor uw eigen zon") between "Waarom Solvanta" and the shop.
- Navigation: header "Hoe het werkt" replaced by "Diensten"; phone menu adds Diensten and Projecten; footer gets a Diensten column, real category links, and links to the new legal pages.
- Removed the fake newsletter sign-up (it showed "U bent aangemeld" without storing anything) and its mention in the privacy text.
- Verified: all 19 new and changed routes return the right title with no broken images or failed requests at 390 / 768 / 1440 px; unknown services and cities give the 404 page; no horizontal overflow; production build generates 35 pages.
- Still open in phase 1: Lighthouse baseline (needs a deployment); claims listed in §1.8 await the client.
