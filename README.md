# YueChu Fence — Perimeter Security Fencing Website

Astro static site for **YueChu Fence** (*Part of YueChu Metal* — Anping Yuechu Metal Products Co., Ltd.), engineered for Cloudflare Pages deployment with built-in **English (`/`)**, **Arabic RTL (`/ar/`)**, and **Spanish (`/es/`)** support plus automatic `hreflang` and JSON-LD schemas.

## Key Features
- **Industrial Security Theme (Style A)**: Dark Charcoal (`#14181d`) + Safety Orange (`#f59e0b`) + Light Gray (`#f3f4f6`), using `Inter` & `Montserrat` for EN/ES and `Cairo` for Arabic RTL.
- **Full RTL Support**: CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline-end`) flip layouts cleanly between LTR and RTL.
- **3-Column Product Page Template**: Left sticky product nav, center technical content (specs, features, applications, accessories, reports, projects, 20GP/40HQ loading, FAQ), right sticky RFQ box, and mobile bottom bar.
- **All 6 Core Fencing Categories**:
  1. `/products/358-anti-climb-fence/` (Priority 1 — full technical data)
  2. `/products/3d-curved-welded-mesh-fence/`
  3. `/products/stadium-sports-fence/`
  4. `/products/zinc-steel-fence/`
  5. `/products/wrought-iron-fence/`
  6. `/products/airport-perimeter-fence/`
- **Cloudflare Pages Function**: `/functions/api/rfq.ts` ready for Turnstile verification and email relay.

## Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:4321/` (English), `http://localhost:4321/ar/` (Arabic RTL), or `http://localhost:4321/products/358-anti-climb-fence/`.

## Cloudflare Pages Deployment
- **Framework preset**: `Astro`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node version**: `22` (or `24`)
- **Environment variables**: Copy keys from `.env.example` (`PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `RFQ_TO_EMAIL`).
