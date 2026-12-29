# Testing Guide — Jacob Design Studio

Three-layer test pyramid plus quality gates, all runnable locally and in CI.

| Layer | Tool | Command | Scope |
|---|---|---|---|
| Static gates | TypeScript · ESLint · Next build | `npx tsc --noEmit` · `npm run lint` · `npm run build` | types, lint, production build (DB-less) |
| Unit | Vitest | `npx vitest run tests/unit` | pure logic + block renderers + agent modules + quiz/rates/SEO helpers (119 tests) |
| Integration | Vitest (real Postgres + route handlers) | `npx vitest run --config ./vitest.config.mts tests/int` | leads API, applications, access-control matrix, seeded data layer, search, sitemap/robots/llms/RSS, content blocks, daily agent API/settings |
| End-to-end | Playwright (Chromium) | `npm run test:e2e` | public routes, forms → leads, estimator, style quiz, gallery/projects/search, navigation/drawer, SEO/GEO, admin, content blocks, daily agent draft, alignment contract, **responsive 10-device matrix + accessibility baseline** |

## 1. Running the tests

Prerequisites: Node 26 (`^26.13.1`), local PostgreSQL 16+ with `DATABASE_URL` in `.env` (`jacob_app`), seeded once, and Playwright Chromium installed once.

```bash
npm ci
npm run seed                  # admin + all seeded content + real media
npm run seed:home             # editable homepage blocks
npx playwright install chromium
npm run test:unit             # Vitest unit specs (fast, no DB)
npm run test:int              # Vitest unit + integration (needs DB)
npm run test:e2e              # Playwright full browser suite (uses/starts dev server on :3000)
npm run test                  # test:int + test:e2e
npm run lint && npx tsc --noEmit   # static gates
# Production build must run without a reachable DB (CI supplies dummy DB env):
DATABASE_URL='postgres://build:build@127.0.0.1:5432/build' PAYLOAD_SECRET='ci-build-secret' NEXT_PUBLIC_SITE_URL='https://jacobdesignstudio.example' npm run build
```

Playwright reuses a running `http://localhost:3000` server or starts `npm run dev` automatically. Override the target with `PLAYWRIGHT_BASE_URL=https://staging…` only against a seeded test DB (E2E writes and cleans QA records).

### Data hygiene
Integration/E2E records are prefixed **`TST-QA`** and cleaned in `afterAll` hooks (`cleanupTestLeads`, `cleanupTestApplications`): leads, lead activities, applications and their private CV files. E2E browsers send a per-spec `x-forwarded-for` header so parallel specs do not share the lead rate-limit bucket; forms respect the 1.2 s anti-bot timing window.

## 2. Responsive device matrix (Playwright)

`tests/e2e/responsive.e2e.spec.ts` checks **horizontal overflow, clipped elements, header/rail/drawer geometry, accessibility baseline and console errors** across:

| Device shape | Viewport |
|---|---|
| Galaxy Fold cover | 280 × 653 |
| Small phone | 320 × 568 |
| iPhone 14 | 390 × 844 |
| Large phone | 430 × 932 |
| Phone landscape | 844 × 390 |
| Tablet portrait | 768 × 1024 |
| Tablet landscape | 1024 × 768 |
| Laptop | 1366 × 768 |
| Desktop | 1440 × 900 |
| Ultrawide | 2560 × 1080 |

Every route in the responsive sweep is checked at each shape: home, offers, products hub, room, type and model, projects list + case study, gallery, blog index + post, locations, showroom, service detail, design & build, videos, referrals, about, studio & craft, contact, FAQ, career detail, testimonial detail, estimate, style quiz, search and sitemap.

Additional specs:
- **Header/bottom-nav/rails**: menu button visible & inside viewport < 992 px, desktop mega-menu at ≥ 992 px, mobile quick links bar only on phones, no overlap at 280–1440 px.
- **Accessibility baseline** on 28 routes × 2 viewports: `lang="en-IN"`, exactly one `<h1>`, no duplicate IDs, every `<img>` has `alt`, every link/button has an accessible name, zero console/runtime errors on key pages.
- **Alignment contract**: content clears the fixed rail at 390/576/768/1024/1440; no overflow at intermediate breakpoints 576/992/1200/1920; feature cards and CTA rows stay aligned.

## 3. Bugs found & fixed during the Jacob build

| Found by | Bug | Root cause → fix |
|---|---|---|
| `audit-tmp` route sweep | `GET /icons/process/*.svg` 404 on `/design-and-build`, home, locations | The icon set lived in the old `public/cnc` namespace and was removed in the asset restructure → restored the five process icons under `public/icons/process/` |
| `audit-tmp` route sweep | `GET /logo/btm-hump.svg` 404 (mobile bottom bar silhouette) | Shared CSS silhouette asset removed with the old logo folder → restored `public/logo/btm-hump.svg` |
| `npm run seed` | FAQ validation error `Category` | Seed used an FAQ category (`service`) not present in `FAQ_CATEGORIES` → renamed the category to `locations` and relabelled the admin FAQ categories for the studio |
| Unit tests (`agent.test.ts`) | Photo library picked unattributed files / tests referenced deleted CNF library | The 12 new Jacob project photographs were missing from `public/jds/photos/manifest.json` → added all 12 with subjects, credit & license metadata |
| Unit tests (`format.test.ts`) | Avatar initials for empty name returned `G` | Old brand initial fallback → changed fallback to `J` |
| Page titles | Titles repeated the brand (`… | Jacob Design Studio | Jacob Design Studio`) | Some page metadata titles embedded the brand inside `buildLocalizedMetadata`, which also applies the site title template → page titles now omit the brand prefix where the template appends it (checked in the audit sweep and E2E title assertions) |
| Language switcher (visual audit) | EN / தமிழ் / हिन्दी chips visible but /api/translate echoes English without an LLM key | Switcher is now hidden unless `NEXT_PUBLIC_ENABLE_I18N=true` is set together with a configured translation key |

> The full E2E + integration suite in CI runs on every push and covers the rest of the regression surface listed in §4.

## 4. What is covered

### Unit tests (`tests/unit/`)
- `format.test.ts` — Indian currency grouping, lakh formatting, EMI formula, `tel:`/`wa.me` links, slugify, media URL normalisation, initials.
- `video.test.ts` — YouTube ID extraction and embed/thumbnail URLs.
- `lexical-text.test.ts` — Lexical → plain text, reading time.
- `quiz.test.ts` — 6 questions × options, all 6 interior styles reachable (Contemporary, Warm Minimal, Classic Indian, Coastal, Industrial, Luxe), deterministic scoring.
- `seo.test.ts` — metadata/canonical/OG/hreflang, Organization/Website/LocalBusiness/Service/Product/Article/FAQ/HowTo/ItemList/Gallery schemas, package offers priced per sq.ft, 6-city service area, Jacob NAP.
- `blocks.test.ts` — Lexical block renderers.
- `agent*.test.ts`, `tinyfish.test.ts` — daily content agent utilities, local photo library (`public/jds/photos`), scheduler self-healing, slot locks, encrypted settings, provider headers.
- `visitor-tracking.test.ts` — estimate/quiz draft sanitising and computation against the new interior rate card, UTM attribution, bot detection.
- `i18n.test.ts` — locale path helpers.

### Integration tests (`tests/int/`)
Leads API validation/consent/rate limiting/duplicates/attribution, applications + PDF/CV private storage, role access-control matrix, seeded data layer (packages, rooms → types → models, blog, FAQs, pages, redirects, search, sitemap ≥70 URLs with new slugs, robots, llms.txt, RSS), content blocks, daily agent API auth/settings/persistence.

### End-to-end tests (`tests/e2e/`)
- **frontend**: all public routes 200, homepage sections & package pricing, offers packages + office fit-outs, product model details, 404 + redirects.
- **forms**: contact 3-step lead form with UTM attribution + persistence, callback form, product enquiry, careers apply with PDF upload.
- **navigation**: desktop mega-menus, primary nav active states, footer links, skip link, mobile drawer scroll-lock and navigation.
- **tools**: interior estimator recalculation + share link + WhatsApp + lead snapshot; style quiz → lead; gallery filters + lightbox; projects filters; header search; blog category/post; FAQ accordion.
- **seo-geo**: robots, sitemap, llms.txt/llms-full.txt, feed, manifest, JSON-LD template matrix, canonical/OG/hreflang, private API auth, admin redirect, security headers.
- **responsive / alignment**: 10-device overflow sweep, header breakpoint & controls, sticky mobile CTA, accessibility baseline, console errors, visual alignment contract.
- **admin / blocks / agent-draft**: admin login & screens, editor inserts & publishes content blocks, AI-generated draft review & publish.

## 5. Manual QA checklist
- [ ] Real devices: iPhone Safari (safe-area insets), Android Chrome, iPad portrait/landscape, Fold cover + unfolded, desktop 1366/1920/ultrawide.
- [ ] Tap Call and WhatsApp on a real phone (prefilled messages per page).
- [ ] Lead flow end-to-end with real email: submit → team notification + auto-reply (Resend).
- [ ] Turnstile enabled: form passes with widget, blocked when token missing.
- [ ] Admin: edit a package price, a product, homepage block order; verify the site updates.
- [ ] LMS: run `npm run test:e2e` against the production URL with a staging DB only.
- [ ] Verify https://jacobdesignstudio.203.57.85.52.sslip.io `/api/ready`, `/sitemap.xml`, `/llms.txt`, `/robots.txt` and structured data.
