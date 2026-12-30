# Jacob Design Studio

Full-service interior design & build studio website for **Nagercoil, Kanyakumari** — a D'LIFE-Interiors-style platform rebuilt around Jacob's own brand and its signature **Design Lookbook**.

> Designing spaces that define your lifestyle. Turnkey home interiors, modular kitchens, wardrobes, office & commercial interiors, architecture, exteriors and landscape — designed in 3D, quoted transparently and delivered on schedule.

**Live:** https://jacobdesignstudio.com · **Admin:** `/admin` · **Brand facts:** [BRAND.md](BRAND.md)

## What is inside

- **Public website** (responsive 280 px → 4K, accessible, SEO-ready):
  - **Home** — hero slider, trust stats, packages, room mosaic, 5-step process, editorial rows, testimonials, video band, studio & craft band, latest blog posts.
  - **Offers** (`/offers`) — three fixed-price package offers (Essential ₹5.99 Lac*, Premium ₹10.99 Lac*, Luxe ₹15.99 Lac*; regular prices struck through), room-by-room inclusions, office fit-out packages (Starter / Corporate / Flagship), FAQs and WhatsApp / package selector hand-offs. Homepage "Our Packages" shows the same D'LIFE-style package offer cards.
  - **Products** (`/products`) — 6 rooms (Kitchen, Bedroom, Living Room, Dining Room, Decorative Units, Kids Room) → 4 types each → 24 designs with materials, finishes, specs, price bands and enquiry forms.
  - **Services** (`/services`) — home interiors, modular kitchens, wardrobes & storage, office & commercial, architecture/exteriors/landscape, design & 3D lookbook.
  - **Design & Build** (`/design-and-build`) and **Studio & Craft** (`/factory`) — the 5-step process and the studio/workshop story.
  - **Gallery**, **Projects** (before/after case studies), **Videos**, **Testimonials** (listing + detail), **Blog** (categories, pagination, search, rich content blocks), **FAQs**, **Careers** (with CV applications), **Locations** (single Nagercoil studio + coverage areas), **Showroom**, **Referrals** (Design Partner Programme), **Sitemap**, **Contact**.
  - **Instant Interior Estimate** (`/estimate`) — a room-by-room interior budget calculator with WhatsApp handoff.
  - **Style Quiz** (`/style-quiz`) — 6 questions → 6 interior styles + matching projects + lookbook suggestion.
  - **SEO / GEO** — per-template JSON-LD, sitemap, robots, `llms.txt`, `llms-full.txt`, RSS feed, OpenGraph metadata.
- **Jacob's unique touch** — every project story, process page and service talks about the **Design Lookbook**: personalised 3D renders, material boards and an itemised quote approved before work begins.
- **Admin & CRM** (`/admin`, Payload CMS 3) — role-based access (admin, editor, sales, viewer), guides dashboard (leads, follow-ups, applications, drafts, SEO checks), collections for packages, catalog, services, locations, projects, testimonials, videos, blog, FAQs, jobs, pages, redirects and more.
- **Lead API** (`POST /api/leads`) — Zod validation, optional Turnstile, rate limiting, duplicate detection, email notifications / auto-reply via Resend when configured (log-only without a key).
- **Daily content agent** (`src/agent/`) — optional auto-publishing blog assistant, off by default until an LLM key is configured in Admin → AI Agent Settings.
- **Seed** — admin user, site settings, 3 packages with room-wise inclusions, 6 rooms / 24 types / 24 products, 6 services, 1 studio location + showroom, 4 projects, 2 gallery albums, 6 studio videos, 14 testimonials, 12 FAQs, 6 blog posts, 3 jobs, 4 CMS pages and redirects. All media is served from real photographs in `public/jds/` (Jacob project photos + licensed stock with credits).

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript + React 19 |
| CMS / Admin | Payload CMS 3.97 (embedded) |
| Database | PostgreSQL 18 (production) · Drizzle adapter · committed migrations |
| UI | Tailwind CSS v4 + custom design system (Fraunces + Plus Jakarta Sans; deep petrol `#123B44`, Jacob cyan `#1AA3C8`) |
| Runtime | Node 26 · Docker Compose · Caddy 2.11 (blue/green, zero-downtime) · MinIO |
| CI/CD | GitHub Actions: checks + Vitest + Playwright → GHCR image → zero-downtime SSH deploy |

## Local development

Requirements: Node 26 (`^26.13.1`), PostgreSQL 16+ running locally.

```bash
npm install
cp .env.example .env            # DATABASE_URL=postgres://localhost:5432/jacob_app, PAYLOAD_SECRET
createdb jacob_app
npm run seed                    # admin + full sample content + real media
npm run seed:home               # apply the editable homepage blocks
npm run dev                     # http://localhost:3000 · /admin
```

Local seeded admin: `admin@jacobdesignstudio.com` / `SEED_ADMIN_PASSWORD` (fallback `JacobStudio@2026!`). Change it before exposing a server.

### Useful scripts

| Script | Purpose |
|---|---|
| `npm run dev` / `npm run build` / `npm start` | Dev, production build (no DB needed) and serve |
| `npm run seed` / `npm run seed:home` | Seed database and apply the homepage block layout |
| `npx tsx src/scripts/refresh-media.ts` | Re-render all seeded media originals + size variants and refresh photo credits |
| `npm run generate:types` / `generate:importmap` | Regenerate Payload types / admin import map |
| `npm run lint` / `npx tsc --noEmit` | Lint & typecheck |
| `npm run test:unit` / `test:int` / `test:e2e` | Vitest unit, Vitest with real Postgres, Playwright E2E (incl. responsive device matrix) |

## Deployment (zero-downtime)

Production runs on a single Ubuntu 24.04 VPS (`203.57.85.52`) with Docker Compose, Caddy, PostgreSQL 18 and MinIO. See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** for the full runbook.

- **CI** (`.github/workflows/ci.yml`): typecheck, lint, build → Vitest + Playwright against Postgres → pushes `ghcr.io/benitojd/jacobdesignstudio:{latest,sha-<short>}` on `main`.
- **Deploy** (`.github/workflows/deploy.yml`): runs after CI succeeds on `main` (or manually via **Actions → Deploy production** with an image tag for rollback). It SSHes to the VPS, syncs `/opt/jacob` with `origin/main`, then runs `deploy/deploy.sh <tag>`.
- **Zero-downtime blue/green**: Caddy load-balances two pinned app slots (`app_blue` 10.88.0.10 / `app_green` 10.88.0.11) with active health checks on `/api/ready`. The idle slot starts gated, is smoke-tested, promoted, then the old slot is drained and stopped.
- **Media**: uploads are stored in MinIO (`S3_*`) and streamed through `/media/<key>`.
- **Backups**: daily cron runs `deploy/backup.sh` (Postgres dump + MinIO/private archive) into `backups/daily`.
- **Testing**: see [docs/TESTING.md](docs/TESTING.md) — three-layer test pyramid plus the 10-device responsive matrix.

## Repository layout

```
src/
  app/(frontend)/     Public pages + globals.css
  app/(payload)/      Payload admin + REST/GraphQL
  app/api/            Custom APIs: /api/leads, /api/applications, /api/health, /api/ready ...
  collections/        Payload collections (leads, packages, products, projects, blog …)
  blocks/             Shared Lexical content blocks + renderers
  agent/              Optional daily content agent
  components/         Home, layout, products, offers, estimate, quiz, forms, UI
  lib/                Data access, SEO/schema builders, rates, formatting
  scripts/            Seed, media refresh, homepage seed, agent scripts
  migrations/         Committed Postgres migrations
deploy/               deploy.sh, backup.sh, Caddyfile.test
public/jds/           Real photo library (project photos, Pexels credits manifest, reviews, reels)
public/logo/, og/     Brand logo and social share image
```

## Brand & contact

- **Studio:** Jacob Design Studio, 10/177K, Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil, Kanyakumari, Tamil Nadu 629201
- **Phone / WhatsApp:** +91 93445 55508 · **Email:** info.jacobdesignstudio@gmail.com
- **Instagram:** [@jacobdesignstudio2021](https://www.instagram.com/jacobdesignstudio2021) · **YouTube:** [@jacobdesignstudio2966](https://www.youtube.com/@jacobdesignstudio2966)
- **Hours:** Mon–Sat 9:30 AM – 7:00 PM · Sunday by appointment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md), [docs/TESTING.md](docs/TESTING.md) and [BRAND.md](BRAND.md).
