# Solvanta Energy — demo website

Dutch storytelling + webshop site for a **fictional** solar installer (Solvanta Energy B.V.).
Next.js (App Router) + TypeScript, GSAP + ScrollTrigger, Lenis.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

Status: phase 1 of [docs/IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md), a 1:1 port of the original Vite site to Next.js.
No database, email or admin yet; forms are still demo-only and say so.

## Hosting

The app needs a Next.js host (planned: Vercel, on the client's own account). GitHub Pages can only serve static
files, so `main` on GitHub Pages keeps serving the previous static version until the move.
CI (`.github/workflows/ci.yml`) type-checks and builds every push.

Demo — fictief bedrijf. Producten, prijzen en reviews zijn illustratief.
