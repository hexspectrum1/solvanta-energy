# Solvanta Energy — audit and implementation plan

Status: **phase 1 (Next.js port) done on branch `next-port`**, 21 December 2026. Phase 0 (accounts, decisions D1–D9) is waiting on the client.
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
| `hero.js` | 158-frame canvas scrub (desktop 1344w, mobile 720w webp), preloader | Client component; keep frame assets |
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
| D8 | E-commerce | **Not in phase 1.** Keep "aanvraag" (request) flow; prepare tables for Mollie only | The brief says do not build checkout until approved. Consumer checkout also triggers Dutch distance-selling rules (14-day withdrawal). |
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

| Phase | Goal | Main work | Done when |
|---|---|---|---|
| **0. Setup** | Accounts and decisions | Client confirms D1–D9 and creates the accounts; repository moves to the client's GitHub if wanted | Vercel preview and Supabase project exist; env vars set by the owner |
| **1. Next.js port (no backend)** | Same site, new foundation | Next.js + TypeScript; port all CSS and GSAP scenes; header/footer/cart as components; data still from static files; redirects from old URLs | The new site looks and moves like today's at all widths; Lighthouse baseline recorded |
| **2. Database and auth** | Data foundation | Migrations for all tables, RLS, `has_permission`, roles seed, storage buckets; demo data seeded with `is_demo = true`; admin login, password reset, MFA option | RLS tests pass for every role (automated SQL tests); login and reset work |
| **3. Public site on the database** | No hardcoded content | Products, categories, services, FAQs, testimonials, company settings and CMS pages read from the database; new service pages, projects, legal pages; on-demand revalidation | Editing a product in Supabase updates the site without a deploy |
| **4. Leads, calculator, email** | Real enquiries | Quote wizard, contact and calculator post to server actions; zod validation; Turnstile; rate limits; references; confirmation + admin emails (NL/EN); new calculator engine with settings; newsletter either real (double opt-in) or removed | A test enquiry lands in the database, both emails arrive, spam and flooding are blocked |
| **5. Admin: catalogue and media** | Content management | Dashboard shell with sidebar; products (create, edit, archive, delete, publish), categories, inventory, specs, images, datasheets, related products; media library with secure uploads | A product manager can publish a new product with photos and it appears on the site |
| **6. Admin: CRM** | Lead handling | Leads list with search, filters, status pipeline, assignment, notes, activity timeline, notifications, CSV export; customers | Sales manager works a lead from new to won; installer cannot see leads |
| **7. Quotations** | Sales documents | Quote builder (products, services, labour, extra charges, discounts), server-side VAT, validity date, snapshot on issue, branded PDF, email with link, accept/reject tracking | Issued quote is immutable; PDF totals match the database to the cent |
| **8. Projects and content modules** | Operations + CMS | Installation projects with assignment and photos; testimonials (with source and consent), FAQs, pages, SEO settings, company settings, users and roles, audit log viewer | Every admin change shows in the audit log with who, what and when |
| **9. Language, legal, privacy** | Compliance | English translations managed in admin; cookie consent manager (no non-essential scripts before consent); privacy, cookies, terms, warranty, returns pages; GDPR export and deletion workflow; retention job for old leads | Consent is recorded; a data-deletion request removes or anonymises the person's data |
| **10. SEO, performance, security, launch** | Production | Metadata per page, sitemap, robots, canonical, Open Graph, JSON-LD (LocalBusiness, Product, BreadcrumbList, FAQPage); image and frame optimisation; accessibility pass; security review; dependency audit; Sentry; backups (Supabase PITR); domain + HTTPS; docs | Lighthouse 90+ where practical, no critical security issues, production deployed and tested end to end |
| **11. E-commerce (only if approved)** | Online payment | Mollie hosted checkout (iDEAL etc.), webhooks, orders, refunds, invoices, customer accounts, withdrawal form | Separate approval and legal review first |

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

Confirm decisions D1–D9 (or accept the recommendations) and create the accounts in section 2. Then phase 1, the Next.js port with identical look and motion, can start.

---

## 10. Progress log

### Phase 1 — Next.js port (done, branch `next-port`)

- Next.js 16 App Router + TypeScript 6. All CSS and GSAP/Lenis modules carried over unchanged in behaviour.
- Page markup converted 1:1 from the Vite HTML into JSX (`components/site/generated/`); header, footer, cart and dialogs are server-rendered instead of injected by JavaScript.
- Product detail pages are now server-rendered and statically generated (`/producten/[categorie]/[slug]`), with their own titles, descriptions and canonical URLs.
- Old URLs (`/webwinkel.html`, `/product.html?id=…`, …) redirect permanently.
- Fixed during the port: arriving on `/#calculator` (or any home anchor) from another page now lands on the section (the old load-event hook fired too early under Next.js).
- Verified: home section positions at 1440 px match the live site within 1–3 px; all routes, redirects, cart, product page, quote wizard, page curtain and anchor jumps work; no horizontal overflow at 390 and 768 px; no console or server errors; production build passes.
- Not yet: Lighthouse baseline (needs a production deploy), reviews section is still rendered in the browser (moves to the server with the database in phase 3).
