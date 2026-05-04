# TokenAsset Landing Page — Next.js

Modern, navy-blue real estate tokenization landing page built with Next.js 14 (App Router), TypeScript, and the React Server Components architecture.

## Stack

- **Next.js 14** — App Router
- **React 18** — Server Components by default, Client Components where needed
- **TypeScript** — strict mode
- **Vanilla CSS** — single design-token-driven stylesheet (no Tailwind, no CSS-in-JS)
- **next/image** — optimized property images

## Project structure

```
tokenasset/
├── app/
│   ├── layout.tsx        # Root layout, fonts, metadata
│   ├── page.tsx          # Main page composition
│   └── globals.css       # All styles + design tokens
├── components/
│   ├── Logo.tsx          # Brand logo (server)
│   ├── Nav.tsx           # Sticky nav (client - scroll listener)
│   ├── Hero.tsx          # Video hero (server)
│   ├── Stats.tsx         # Stats bar (server)
│   ├── About.tsx         # Why TokenAsset (server)
│   ├── Features.tsx      # 4-up advantages (server)
│   ├── HowItWorks.tsx    # 3-step process (server)
│   ├── Properties.tsx    # Property cards + tabs (client - tab state)
│   ├── Testimonials.tsx  # Investor quotes (server)
│   ├── FAQ.tsx           # Accordion (client - open state)
│   ├── CTA.tsx           # Final call-to-action (server)
│   ├── Footer.tsx        # Footer (server)
│   └── FadeUp.tsx        # Scroll reveal wrapper (client - IntersectionObserver)
└── public/
    ├── video-hero.mp4    # Hero background video
    └── video-poster.jpg  # Video poster fallback
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

### Option 1: GitHub integration (recommended)

1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo — Vercel auto-detects Next.js
4. Click **Deploy**

Done. Every `git push` redeploys automatically.

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

### Option 3: Direct upload

Run `vercel` from the project root and follow the prompts.

## Customization

- **Colors / typography** — edit the `:root` block in `app/globals.css`
- **Properties** — edit the `properties` array in `components/Properties.tsx`
- **Testimonials** — edit the `testimonials` array in `components/Testimonials.tsx`
- **FAQ** — edit the `faqs` array in `components/FAQ.tsx`
- **Stats** — edit the `stats` array in `components/Stats.tsx`
- **Hero copy** — edit `components/Hero.tsx`
- **Replace the video** — drop a new file into `public/video-hero.mp4` and a new poster frame into `public/video-poster.jpg`

## Performance notes

- The hero video is ~6 MB. For production, consider compressing to ~2 MB with [Handbrake](https://handbrake.fr) or hosting on a video CDN like [Mux](https://mux.com) or [Cloudflare Stream](https://www.cloudflare.com/products/cloudflare-stream/) and pointing the `<source>` at the CDN URL.
- Property images are loaded from Unsplash via `next/image` for automatic optimization.
- All non-interactive sections render as React Server Components — zero JS shipped for them.

---

## Dashboard

A complete investor dashboard lives at `/dashboard`. It is a client-side single-page experience with sidebar navigation on desktop, bottom nav on mobile, and 11 sections (Overview, My Investments, Opportunities, Income, TKNA Token, Secondary Market, Transactions, Wallet & Blockchain, Documents, Pro Dashboard, Settings).

```
app/dashboard/
├── layout.tsx           # Server layout (metadata + dashboard.css import)
├── page.tsx             # Client shell (sidebar / topbar / bottom nav / drawer)
└── dashboard.css        # All dashboard styles (scoped under .ta-dash)

components/dashboard/
├── icons.tsx            # Inline SVG icon set
├── data.ts              # Sample data + helpers
├── SparkLine.tsx        # Smooth line chart (Catmull-Rom + gradient fill)
└── sections/
    ├── Overview.tsx
    ├── Investments.tsx       # List + detail view
    ├── Opportunities.tsx
    ├── Income.tsx
    ├── TKNA.tsx              # Token info + invest panel
    ├── SecondaryMarket.tsx   # P2P interest board
    ├── Transactions.tsx
    ├── Wallet.tsx            # Wallet + smart contract + trust layer
    ├── Documents.tsx
    ├── ProDashboard.tsx      # Institutional view
    └── Settings.tsx
```

The global `Nav` is automatically hidden on any `/dashboard*` route (handled inside `Nav.tsx` via `usePathname`).

## Deploy to Vercel

This project is a vanilla Next.js 14 app — no special configuration needed.

1. Push to a Git repo (GitHub / GitLab / Bitbucket).
2. In Vercel, click **Add New… → Project** and import the repo.
3. Framework preset auto-detects as **Next.js**. Leave defaults (`npm install` / `next build`).
4. Click **Deploy**.

Or via CLI:

```bash
npm i -g vercel
vercel       # follow prompts
vercel --prod
```

No environment variables required.
