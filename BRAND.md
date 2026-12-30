# Jacob Design Studio — Brand & Content Brief (source of truth)

This app is a rebrand of the Gracewood Industry platform for **Jacob Design Studio**, a full-service interior design & build studio in Nagercoil, Kanyakumari. The information architecture mirrors D'LIFE Interiors (packages, room-wise product catalog, gallery, projects, testimonials, locations, design & build, blog, FAQ, careers, contact) with Jacob's own unique touch.

> **Hard rule for all copy and code:** no Gracewood, no CNC job-work, no "trade-only", no "cut list / DXF / nesting / edge banding / cold press / side boring / panels / carpenters as customers / Chettikulam / 63740 43346". Every user-facing string must describe **interior design & build for homeowners, offices and commercial clients** in Nagercoil.

## 1. Business facts

| Field | Value |
|---|---|
| Name | Jacob Design Studio (short: Jacob Design) |
| Tagline | Designing Spaces That Define Your Lifestyle |
| Descriptor | Full-service interior design & build studio in Nagercoil, Kanyakumari |
| Positioning | We design it, build it and hand over your space ready to live or work in — from the first 3D lookbook to the final styling. |
| Address | 10/177K, Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil, Kanyakumari, Tamil Nadu 629201 |
| Landmark | Near MJ Hospital, Colachel Main Road, Pambanvilai |
| Phone | +91 93445 55508 (E.164: `+919344555508`) |
| WhatsApp | `919344555508` |
| Email | info.jacobdesignstudio@gmail.com |
| Hours | Mon–Sat: 9:30 AM – 7:00 PM · Sunday: By appointment |
| Instagram | https://www.instagram.com/jacobdesignstudio2021 |
| YouTube | https://www.youtube.com/@jacobdesignstudio2966 |
| Maps | https://maps.google.com/?q=8.0846,77.2657 (lat 8.0846, lng 77.2657) |
| Service area | Nagercoil, Kanyakumari district (Kanyakumari, Thuckalay, Marthandam, Padmanabhapuram, Colachel, Kuzhithurai, Karungal, Palliyadi, Thovalai, Boothapandi), Tirunelveli |
| Admin email | admin@jacobdesignstudio.com (local seed) |
| Default admin password (local seed only) | `JacobStudio@2026!` (env `SEED_ADMIN_PASSWORD`) |

### Jacob's unique touch — "The Design Lookbook"
Every Jacob project starts with a **personalised Design Lookbook**: a curated digital lookbook with 3D renders of your actual rooms, material and finish boards, a room-by-room layout and an itemised transparent quote. Clients approve the lookbook before any work begins. This is Jacob's signature differentiator and should be mentioned on Home, About, Design & Build (`/design-and-build`), Services and the Style Quiz result.

Other differentiators (same feature set as the original app):
1. **Instant Estimate + Build-My-Package + EMI** (`/estimate`, `/offers`)
2. **WhatsApp-first lead engine** (prefilled contextual messages, reply-time promise)
3. **Style quiz → lookbook** (`/style-quiz`): 6 questions, 6 styles, matching projects
4. **Verified proof stack**: project case studies (before/after), tied testimonials, trust stats
5. **SEO engine**: per-template JSON-LD, dynamic sitemap, robots, llms.txt, RSS
6. **Single-studio location strategy**: one Nagercoil studio + delivery/service areas shown as coverage zones (never claim branches/franchises)
7. **Performance & accessibility**: 280 px → 4K responsive, keyboard-accessible, reduced motion

## 2. Colour palette (replaces the old wood palette everywhere)

| Token (`globals.css`) | Hex | Use |
|---|---|---|
| `--color-evergreen` | `#123B44` | Primary deep petrol (buttons, header/footer, headings accent) |
| `--color-evergreen-soft` | `#1B5461` | Hover / soft primary |
| `--color-evergreen-deep` | `#0B2228` | Deepest ink petrol |
| `--color-brass` | `#1AA3C8` | Jacob cyan (logo colour) — accents, highlights |
| `--color-brass-dark` | `#0E7F9E` | Cyan hover |
| `--color-brass-light` | `#BFE6F2` | Pale cyan |
| `--color-ink` | `#0B2228` | Body headings |
| `--color-body` | `#33474D` | Body text |
| `--color-muted` | `#5F7479` | Muted text |
| `--color-line` | `#D6E4E8` | Borders / hairlines |
| `--color-canvas` | `#F6FAFB` | Page background |
| `--color-sand` | `#EAF4F7` | Pale aqua section background |
| `--color-card` | `#FFFFFF` | Cards |
| `--color-dark` | `#0E2C34` | Dark surfaces |
| `--dl-purple` / `--dl-purple-dark` / `--dl-yellow` | `#123B44` / `#0B2228` / `#1AA3C8` | D'LIFE-parity aliases |

Old hard-coded warm hexes map as: `#5a3522`→`#123B44`, `#4a4038`→`#33474D`, `#6e665c`→`#5F7479`, `#e4d9cb`→`#D6E4E8`, `#241c16`→`#0B2228`, `#f7f2e9`→`#F4F9FA`, `#7a5235`→`#1B5461`, `#d9a441`→`#1AA3C8`, `#2a1e16`→`#0B2228`, `#efe6d8`→`#E3F0F4`, `#f0e9de`→`#E8F1F4`, `#d9cdbc`→`#C7DBE0`, `#f3ede3`→`#EDF6F8`, `#1b1611`→`#081A1E`, `#ece2d6`→`#E4F0F3`, `#14110d`→`#06151A`, `#e8c892`→`#A9DDEC`, `#4b3929`→`#173F4A`, `#8c5e1f`→`#0E7F9E`, `#fdfbf7`→`#FCFEFE`, `#f5efe6`→`#EFF7F9`, `#d8c9b5`→`#C7DBE0`, `#6d4428`→`#1B5461`.

Fonts stay: **Fraunces** (display) + **Plus Jakarta Sans** (sans).
Logo: `public/logo/jacob-logo.png` (cyan monogram, for light header/footer tones) and `public/logo/jacob-logo-white.png` (white lockup for dark surfaces). Text lockup name: **Jacob Design Studio**, subtitle **Interior Design & Build · Nagercoil**.

## 3. Packages (`PACKAGES` in seed + `/offers` page)

Fixed-price package offers (D'LIFE-style "set of packages"; one-time package price in ₹, GST extra; final scope after site visit & Design Lookbook approval). Shared data lives in `src/lib/package-offers.ts`:

| # | Title | Slug | Eyebrow / badge | BHK | Regular ₹ | Offer ₹ | Summary |
|---|---|---|---|---|---|---|---|
| 1 | Essential Interiors | `essential-interiors` | Everything essential | 2 BHK | 8.49 Lac | 5.99 Lac | Everything essential for a 2 BHK (D'LIFE Essential scope): foyer shoe rack with cabinets & shutters; premium TV display unit with aluminium profile & glass shutters; 6-seater matte-black dining table with 3 chairs & 3-seater bench; 3-door soft-close hinged wardrobes, queen beds & bedside tables in master + guest bedrooms; modular kitchen with overhead/bottom cabinets, 6 premium soft-close accessories, granite countertop & sink, chimney & hob; 3D Design Lookbook; 5-year modular woodwork warranty. |
| 2 | Premium Interiors | `premium-interiors` | Detailed interiors / Most popular | 3 BHK | 15.49 Lac | 10.99 Lac | Detailed woodwork & interiors for a 3 BHK (D'LIFE Eleganza scope): everything in Essential plus prayer unit with open storage, living-dining partition, dressing unit with drawer, study tables, kids room (wardrobe up to ceiling, study table, queen bed, bedside table), designer false ceilings with cove & profile lighting, premium acrylic/membrane kitchen with tall pantry + quartz/granite countertop, VR walkthrough, project manager & 10-year warranty on modular woodwork. |
| 3 | Luxe Interiors | `luxe-interiors` | Signature luxury / Signature | 3 BHK | 22.99 Lac | 15.99 Lac | Woodwork, furnishing & beautification for a 3 BHK (D'LIFE Eleganza Plus scope): everything in Premium plus designer sofa set with lounge seating & 4 cushions, 6-inch mattresses & coordinated bed settings in all bedrooms, curtains with lining, Roman blinds, super-premium wall panelling, decorative wall clock, designer carpet & large centre table, wallpaper (3 rolls per bedroom), common-wash frameless mirror, accent lounge chair, layered false ceilings, handle-less acrylic/lacquered glass kitchen with stone countertop/backsplash & under-cabinet lighting, interior painting (primer + 2 coats premium emulsion), smart switch points, deep clean & aftercare. |

- Package offer images: real premium interiors from Unsplash (Unsplash License) stored in `public/jds/photos/package-*.jpg` and mapped in `refresh-media.ts`; production uploads live as Payload media docs and are shown on home / offers cards + offers detail panels.

- Package `rooms[]` groups: **Design & Lookbook**, **Foyer**, **Living Room**, **Dining Room**, **Master Bedroom**, **Kids Bedroom**, **Guest Bedroom**, **Modular Kitchen**, **Finishes & Handover** (varies by package). Optional add-ons are listed without prices ("quoted separately in your written quote"); no per-sq.ft or per-running-ft rates are shown anywhere.
- Footnotes: “*Offer price is for the listed package scope; GST extra. Final scope and price are confirmed after site visit, measurement and Design Lookbook approval.” + “**Electrical points, civil work, plumbing changes, loose appliances (except chimney and hob where listed), site-specific carpentry and extra rooms are quoted separately unless listed in your package.”
- `/offers` also shows **Office & Commercial fit-out packages**: Starter Office ₹2.49 Lac* (regular ₹3.49 Lac), Corporate ₹5.49 Lac* (regular ₹7.49 Lac, most popular), Flagship ₹9.99 Lac* (regular ₹13.99 Lac).
- `/estimate` is a fixed-package selector (choose Essential / Premium / Luxe → sees offer price, savings and WhatsApp enquiry). The old per-unit rate grid and rate estimator were removed; `src/lib/rates.ts` survives only for legacy visitor-draft validation.

## 4. Services (`SERVICES` in seed, `/services`, `/services/[slug]`, header mega-menu)

Six services (use these exact slugs; icons from the existing set `cnc`, `panel`, `furniture`, `kitchen`, `assembly`, `quality`):

1. **Home Interiors** — `home-interiors` — icon `furniture` — full-home turnkey interiors (living, dining, bedrooms, kitchen, kids room).
2. **Modular Kitchens** — `modular-kitchens` — icon `kitchen` — L-shape, parallel, straight and island kitchens, trolleys, chimneys, quartz/granite counters.
3. **Wardrobes & Storage** — `wardrobes-storage` — icon `panel` — hinged, sliding and walk-in wardrobes, loft storage, utility units.
4. **Office & Commercial Interiors** — `office-commercial` — icon `quality` — workspaces, cabins, reception, showrooms, cafés, retail and hospitality.
5. **Architecture, Exteriors & Landscape** — `architecture-exteriors` — icon `cnc` — plans, elevations, façades, gates, terrace gardens and landscape design.
6. **Design, 3D Visualisation & Lookbook** — `design-visualisation` — icon `assembly` — concept design, 3D renders, material boards, VR walkthrough and the Design Lookbook.

## 5. Product catalog: 6 rooms → 4 types each → 1 product each (24 products)

Use these exact slugs for rooms, types and products. Prices are indicative starting prices in ₹ (whole numbers).

### Room 1 — `kitchen` — **Kitchen** (name: "Kitchen")
tagline: "Modular kitchens planned around how you cook, store and host."
- `l-shape-kitchen` / **L-Shape Kitchen** → product **L-Shape Modular Kitchen** (`l-shape-modular-kitchen`, from ₹2,10,000, 25 days, 10-year warranty)
- `parallel-kitchen` / **Parallel Kitchen** → product **Parallel Modular Kitchen** (`parallel-modular-kitchen`, from ₹2,25,000)
- `straight-kitchen` / **Straight-Line Kitchen** → product **Straight-Line Modular Kitchen** (`straight-line-modular-kitchen`, from ₹1,65,000)
- `island-kitchen` / **Island & Breakfast Counter** → product **Island Kitchen with Breakfast Counter** (`island-kitchen-breakfast-counter`, from ₹2,95,000)

### Room 2 — `bedroom` — **Bedroom**
tagline: "Wardrobes, beds and bedroom storage that make every inch count."
- `hinged-wardrobe` / **Hinged Wardrobe** → product **Hinged Wardrobe with Loft** (`hinged-wardrobe-with-loft`, from ₹78,000)
- `sliding-wardrobe` / **Sliding Wardrobe** → product **Sliding Door Wardrobe** (`sliding-door-wardrobe`, from ₹92,000)
- `walk-in-wardrobe` / **Walk-In Wardrobe** → product **Walk-In Wardrobe System** (`walk-in-wardrobe-system`, from ₹1,45,000)
- `bed-storage` / **Bed with Storage** → product **Hydraulic Bed with Storage & Headboard** (`hydraulic-bed-with-storage`, from ₹68,000)

### Room 3 — `living-room` — **Living Room**
tagline: "TV walls, panelling and foyers that set the tone for your home."
- `tv-units` / **TV Units** → product **Wall-Mounted TV Unit** (`wall-mounted-tv-unit`, from ₹52,000)
- `sofa-sets` / **Sofa Sets** → product **L-Shape Lounge Sofa** (`l-shape-lounge-sofa`, from ₹74,000)
- `foyer-console` / **Foyer Console** → product **Foyer Console & Mirror Unit** (`foyer-console-mirror-unit`, from ₹28,000)
- `partition-screens` / **Partition Screens** → product **Jaali Partition Screen** (`jaali-partition-screen`, from ₹34,000)

### Room 4 — `dining-room` — **Dining Room**
tagline: "Dining storage, counters and crockery units for a welcoming table."
- `crockery-units` / **Crockery Units** → product **Glass-Front Crockery Unit** (`glass-front-crockery-unit`, from ₹64,000)
- `dining-sets` / **Dining Sets** → product **Eight-Seater Dining Set** (`eight-seater-dining-set`, from ₹86,000)
- `bar-sideboard` / **Bar & Sideboard** → product **Bar Cabinet & Sideboard** (`bar-cabinet-sideboard`, from ₹58,000)
- `dining-storage` / **Dining Storage** → product **Dining Bench & Storage Console** (`dining-bench-storage-console`, from ₹42,000)

### Room 5 — `decorative-units` — **Decorative Units**
tagline: "Pooja units, ceilings and wall features that finish a room."
- `pooja-units` / **Pooja Units** → product **Carved Pooja Mandir Unit** (`carved-pooja-mandir-unit`, from ₹46,000)
- `false-ceilings` / **False Ceilings** → product **Cove & Tray False Ceiling** (`cove-tray-false-ceiling`, pricing quoted after measurement)
- `wall-panelling` / **Wall Panelling** → product **Fluted Wall Panelling Set** (`fluted-wall-panelling-set`, pricing quoted after measurement)
- `study-tables` / **Study Tables** → product **Study Table with Bookshelf** (`study-table-with-bookshelf`, from ₹26,000)

### Room 6 — `kids-room` — **Kids Room**
tagline: "Playful, safe and clutter-free rooms that grow with your child."
- `kids-bedroom` / **Kids Bedroom** → product **Kids Bedroom Set** (`kids-bedroom-set`, from ₹72,000)
- `study-desk` / **Study Desk** → product **Ergonomic Kids Study Desk** (`ergonomic-kids-study-desk`, from ₹18,000)
- `loft-bunk` / **Loft & Bunk Beds** → product **Loft Bed with Bunk & Ladder** (`loft-bed-with-bunk`, from ₹54,000)
- `toy-storage` / **Toy Storage** → product **Toy Storage & Reading Nook** (`toy-storage-reading-nook`, from ₹22,000)

Every product needs: shortDescription, description (2–3 sentences), materials (array, e.g. BWP/MR plywood, HDHMR, laminate…), finishes (array, e.g. matte laminate, acrylic, PU lacquer, veneer…), specs (4 label/value pairs like Size, Finish, Hardware, Delivery), startingPrice, leadTimeDays (20–40), warranty ("10-year warranty on woodwork" or similar), isFeatured for ~6 hero products.

## 6. Locations & studio

- One `LOCATIONS` entry: city **Nagercoil**, slug `nagercoil`, state Tamil Nadu, isServiceArea false; tagline/intro/description about the Nagercoil studio and service coverage; `areasServed`: Nagercoil town, Pambanvilai, Vetturnimadam, Kottar, Vadasery, Chettikulam, Suchindram, Agastheeswaram, Kanyakumari, Thuckalay, Marthandam, Kuzhithurai, Colachel, Karungal, Palliyadi, Thovalai, Boothapandi, Tirunelveli.
- `SHOWROOM`: name **Jacob Design Studio — Nagercoil**, slug `nagercoil`, address as above, phones `['+91 93445 55508']`, whatsapp `919344555508`, email, hours `Mon–Sat: 9:30 AM – 7:00 PM\nSunday: By appointment`, mapsUrl, lat 8.0846, lng 77.2657.
- Never claim multiple branches or franchises; coverage towns are service areas only.

## 7. Projects, gallery, videos, testimonials

- **Projects (3–4 case studies)**: e.g. `three-bhk-nagercoil` (Warm Minimal family home, 3 BHK, Nagercoil, Premium Interiors), `kitchen-makeover-kanyakumari` (Compact kitchen, Kanyakumari, Essential Interiors), `tech-office-trivandrum` (office, Trivandrum/Tirunelveli? use "Tirunelveli" or "Trivandrum"), `villa-lookbook-pambanvilai` (villa). Use valid propertyType values (`apartment`, `villa`, `independent-house`, `commercial`), style in `['Contemporary','Warm Minimal','Classic Indian','Coastal','Industrial','Luxe']`, budgetBand in `['under-5l','5-10l','10-15l','15-25l','25l-plus']`, numeric areaSqft (e.g. 1480), bhk "3 BHK". Must include challenge/approach/outcome, scope list, materials list.
- **Gallery albums**: 2 albums — `signature-interiors` (albumType `interior`) and `studio-and-craft` (albumType `factory`) with 8–10 items each (caption/room/style/city in Nagercoil etc.).
- **Videos**: 6 mp4 videos using existing stock interior clips in `public/jds/videos/` (see file list below). Categories: `walkthrough`, `project-tour`, `factory` (use for "studio / behind the scenes"). Provide title/description/slug/videoUrl/posterUrl/duration/orientation/category.
- **Testimonials**: 12–16 sample homeowner/client testimonials with `authorName`, `slug`, `portraitKey` (existing keys `01`–`50`), `city`, `homeType` (e.g. "3 BHK apartment · Nagercoil"), `rating` 5, `quote`, `source: 'direct'`, `verified: false`, `isFeatured` on ~5.

## 8. FAQs, blog, jobs, legal pages

- **FAQs** (~12): categories `general`, `process`, `products`, `cost`, `service`. Cover: what Jacob Design Studio does, how the Design Lookbook works, fixed package offers (Essential ₹5.99 Lac* / Premium ₹10.99 Lac* / Luxe ₹15.99 Lac*), timeline (40–45 working days), warranty (5/10 years), which cities served, 3D visualisation, EMI/financing, site supervision, customisation, WhatsApp/call contact, materials & finishes.
- **Blog categories**: `design-ideas` (Design Ideas), `room-guides` (Room Guides), `cost-finance` (Cost & Finance), `studio-notes` (Studio Notes).
- **Author**: "Jacob Design Studio Team", slug `jacob-design-studio-team`, role "Interior Design & Build, Jacob Design Studio", bio.
- **Blog posts**: 6 posts with title, slug, category, excerpt, quickAnswer, keyTakeaways, faqQuestions, readTimeMinutes, isFeatured, and Lexical `content` via `lexicalDoc([...])` (h2/paragraph/list blocks). Ideas: "Interior Design Cost in Nagercoil (2026): 2BHK & 3BHK Guide", "Modular Kitchen Layouts Explained: L-Shape vs Parallel vs Straight", "Hinged or Sliding Wardrobe: Which Should You Choose?", "How Our Design Lookbook Works: From 3D Renders to Handover", "False Ceiling Designs for Indian Homes: Cost & Ideas", "Small Bedroom Storage Ideas That Actually Work". Do **not** use `['` style URLs in Markdown; no special Tailwind tokens.
- **Jobs** (3): e.g. `interior-designer`, `site-supervisor` (Interior Site Supervisor), `3d-visualiser` (3D Visualiser / Render Artist); department "Design", "Projects", "Design"; location Nagercoil; full-time; experience; salaryRange; requirements; Lexical description.
- **PAGES**: `about`, `privacy-policy`, `terms`, `referrals` (Design Partner Programme) with title/slug/eyebrow/heroHeading/heroSubheading + Lexical content.
- **REDIRECTS**: `/packages` → `/offers`, old Lovable SPA routes if useful (`/services`, `/projects`, `/gallery`, `/about`, `/contact` already exist — skip), plus `/jobs` → `/careers`.

## 9. Routes & wording map (navigation)

- `/` Home
- `/about` About Us ("Our Story")
- `/design-and-build` Design & Build (our process: Discovery → Lookbook → Build → Handover)
- `/services` Services → "What We Do" in nav
- `/products` Products → "Products" (rooms menu: Kitchen, Bedroom, Living Room, Dining Room, Decorative Units, Kids Room)
- `/offers` Offers (packages)
- `/gallery` Gallery
- `/projects` Projects
- `/testimonials` Testimonials
- `/locations` Locations
- `/estimate` Instant Estimate ("Cost Estimator")
- `/style-quiz` Style Quiz ("Find Your Style")
- `/blog` Blogs
- `/faq` FAQs
- `/careers` Careers
- `/contact` Contact
- `/videos` Videos
- `/referrals` Design Partner Programme (referral rewards for friends, family, real-estate agents, architects; NOT "trade partner / job work")
- `/factory` → keep the route, but brand it **"Studio & Craft"** ("Inside our Nagercoil studio: design team, material library, quality checks and installation"). Nav label: "Studio & Craft" (or link from About/Company).
- `/offers/[slug]` currently redirects to `/offers` — keep as-is.
- `/showrooms/nagercoil` is the studio detail page (CMS showroom).
- `/locations/nagercoil` is the location page.

## 10. Visual asset map (for seed scripts)

- Hero/stock photos live in `public/jds/photos/` after the repo restructure. Seed media keys resolve to these files via `src/scripts/refresh-media.ts` (renamed from refresh-cnc-media). Asset names will be registered there. Until then refer to semantic keys such as `hero-living`, `hero-office`, `hero-showroom`, `kitchen`, `bedroom`, `wardrobe`, `living-room`, `dining`, `bathroom`, `cafe`, `package-essential`, `package-premium`, `package-luxe`, room slugs, product slugs, service slugs, project slugs, gallery items, blog slugs. If a specific key is missing, the media script falls back to a close room/category photo.
- Videos live in `public/jds/videos/` (interior walkthrough clips + posters).

## 11. Voice & style

- Warm, clear, confident Indian English; short sentences; concrete numbers; no jargon.
- Always use ₹ and Indian grouping (e.g. ₹2,49,000).
- No unverifiable claims like "No.1 in India" or "300 projects/month". Trust stats to use: `10+` Years of design experience? → prefer factual/neutral: "40 Working days to handover", "10-Year warranty on modular woodwork", "3D Lookbook for every project", "5+ Years serving Nagercoil & Kanyakumari" (studio in business ~5 yrs per listings), "500+ Spaces designed & delivered" (use carefully as "500+"), "4.8/5 Client rating" only if needed. Keep stats aligned with `trustStats` seeded in `seed.ts`.
