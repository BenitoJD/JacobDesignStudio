import {
  getBlogPosts,
  getFAQs,
  getLocations,
  getProjects,
  getRooms,
  getServices,
  getShowrooms,
  getSiteSettings,
  getTypesForRoom,
} from '@/lib/data'
import { OFFICE_PACKAGE_OFFERS, PACKAGE_OFFERS, formatPackagePrice } from '@/lib/package-offers'
import { SITE_URL } from '@/lib/seo'

export const dynamic = 'force-dynamic'

const txt = (body: string) =>
  new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=600, s-maxage=3600',
    },
  })

const trimEnd = (value?: string | null) => (value || '').trim().replace(/[.]+$/, '')

/**
 * llms.txt (https://llmstxt.org): a compact, link-rich map for answer engines and AI agents.
 * Generated from live CMS content so offers, services, service areas and studio details stay accurate.
 */
export async function GET() {
  const [site, rooms, services, locations, showrooms, projects, posts, faqs] = await Promise.all([
    getSiteSettings(),
    getRooms(),
    getServices(),
    getLocations(),
    getShowrooms(),
    getProjects(),
    getBlogPosts({ limit: 12, page: 1 }),
    getFAQs(),
  ])

  const roomLines = (
    await Promise.all(
      rooms.map(async (room) => {
        const types = await getTypesForRoom(room.id)
        const typeLinks = types
          .map((type) => `[${type.name}](${SITE_URL}/products/${room.slug}/${type.slug})`)
          .join(', ')
        const tagline = trimEnd(room.tagline)
        return `- [${room.name}](${SITE_URL}/products/${room.slug}): ${tagline}${tagline ? '.' : ''}${typeLinks ? ` Types: ${typeLinks}.` : ''}`
      }),
    )
  ).join('\n')

  const coverageAreas = locations[0]?.areasServed?.join(', ')
  const studioAddress = site.addressLines.join(', ')

  const lines = [
    `# ${site.siteName}`,
    '',
    `> ${site.tagline} Jacob Design Studio is a full-service interior design & build studio in Nagercoil, Kanyakumari, Tamil Nadu. We design, build and hand over homes, offices and commercial spaces ready to live or work in — from the first 3D Design Lookbook to the final styling. Services include home interiors, modular kitchens, wardrobes and storage, office fit-outs, architecture and landscape, and 3D visualisation.`,
    '',
    `Canonical site: ${SITE_URL}`,
    `Languages: English (default), Tamil (${SITE_URL}/ta), Hindi (${SITE_URL}/hi). Localized pages use the same path with a /ta or /hi prefix and are linked with hreflang + x-default.`,
    `Full text corpus for AI assistants: ${SITE_URL}/llms-full.txt`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `Human sitemap: ${SITE_URL}/sitemap`,
    `RSS feed: ${SITE_URL}/feed.xml`,
    '',
    '## Key facts',
    '',
    `- Business: ${site.siteName}: full-service interior design & build studio for homeowners, offices and commercial clients`,
    `- Single studio: ${studioAddress}`,
    `- Phone: ${site.phone} · WhatsApp: https://wa.me/${site.whatsappNumber} · Email: ${site.email}`,
    `- Hours: ${site.hours}`,
    `- Service areas: Nagercoil & Kanyakumari district and Tirunelveli. These are coverage areas only, not branch offices or additional showrooms.`,
    ...(coverageAreas ? [`- Coverage localities: ${coverageAreas}`] : []),
    `- Fixed-price package offers: ${PACKAGE_OFFERS.map((p) => `${p.title} (${p.bhk}) ${formatPackagePrice(p.offerPrice)} offer, regular ${formatPackagePrice(p.originalPrice)}`).join('; ')}. Office fit-outs from ${formatPackagePrice(OFFICE_PACKAGE_OFFERS[0].offerPrice)}. Package prices are for the listed scope, GST extra; final quote confirmed after site measurement and Design Lookbook approval.`,
    `- Core services: ${services.map((s) => s.name).join(', ')}`,
    '- Signature process: every project starts with a personalised Design Lookbook — 3D renders of your actual rooms, material and finish boards, a room-by-room layout and an itemised transparent quote. Clients approve the lookbook before any work begins.',
    `- Instant estimate tool: ${SITE_URL}/estimate`,
    '',
    '## Main pages',
    '',
    `- [Home](${SITE_URL}/): Full-service interior design & build studio in Nagercoil: packages, rooms, projects, Design Lookbook, process and FAQs.`,
    `- [Design & build process](${SITE_URL}/design-and-build): Discovery → Lookbook → Build → Handover. 3D renders, itemised quote, site execution, quality checks and final styling.`,
    `- [Style quiz](${SITE_URL}/style-quiz): Six-question quiz matching your style profile (Contemporary, Warm Minimal, Classic Indian, Coastal, Industrial or Luxe) with matching projects and a Design Lookbook.`,
    `- [Offers & packages](${SITE_URL}/offers): Fixed-price interior package offers — ${PACKAGE_OFFERS.map((p) => `${p.title} (${p.bhk}) ${formatPackagePrice(p.offerPrice)}`).join(', ')} — plus office fit-out packages from ${formatPackagePrice(OFFICE_PACKAGE_OFFERS[0].offerPrice)}.`,
    `- [Package selector](${SITE_URL}/estimate): Choose Essential, Premium or Luxe and see the fixed package offer and savings instantly; GST extra and final quote after site measurement and Design Lookbook approval.`,
    `- [Products](${SITE_URL}/products): Room-wise interior catalog — Kitchen, Bedroom, Living Room, Dining Room, Decorative Units and Kids Room — with types and starting prices.`,
    `- [Services](${SITE_URL}/services): Home interiors, modular kitchens, wardrobes & storage, office & commercial interiors, architecture & landscape, and design & 3D visualisation.`,
    `- [Projects](${SITE_URL}/projects): Real interior design & build case studies with brief, approach, scope, materials and outcome.`,
    `- [Gallery](${SITE_URL}/gallery): Interior and Studio & Craft albums filterable by room, style and city.`,
    `- [Video gallery](${SITE_URL}/videos): Walkthroughs, project tours and studio craft reels from Jacob Design Studio in Nagercoil.`,
    `- [Testimonials](${SITE_URL}/testimonials): Homeowner and client reviews from Nagercoil, Kanyakumari and Tirunelveli.`,
    `- [Studio & Craft](${SITE_URL}/factory): Inside our Nagercoil studio — design team, material library, quality checks and installation.`,
    `- [Locations & service areas](${SITE_URL}/locations): Our single Nagercoil studio, directions, visit guide and service coverage.`,
    `- [Jacob Design Studio — Nagercoil](${SITE_URL}/showrooms/nagercoil): Address, hours, directions and visit details for the Nagercoil studio.`,
    `- [About](${SITE_URL}/about): Our story, team, Design Lookbook approach and studio values.`,
    `- [FAQ](${SITE_URL}/faq): Packages, pricing, timeline, warranty, materials, service areas and Design Lookbook answers.`,
    `- [Contact](${SITE_URL}/contact): Enquiry form, phone, WhatsApp, email and studio address.`,
    `- [Design Partner Programme](${SITE_URL}/referrals): Referral rewards for friends, family, real-estate agents and architects.`,
    `- [Careers](${SITE_URL}/careers): Open interior design, site supervision and 3D visualisation roles in Nagercoil.`,
    '',
    '## Package offers',
    '',
    `Fixed-price package offers for the listed scope at ${SITE_URL}/offers; GST extra, final quote confirmed after site measurement and Design Lookbook approval. Full room-by-room inclusions are listed at ${SITE_URL}/offers.`,
    '',
    ...PACKAGE_OFFERS.flatMap((pkg) => [
      `### ${pkg.title} — ${pkg.bhk} — ${formatPackagePrice(pkg.offerPrice)} (regular ${formatPackagePrice(pkg.originalPrice)})`,
      `- URL: ${SITE_URL}/offers#package-${pkg.slug}`,
      `- Summary: ${pkg.description}`,
      `- Highlights: ${pkg.highlights.join('; ')}.`,
      `- Rooms included: ${pkg.rooms.map((room) => room.name).join(', ')}.`,
      '',
    ]),
    '### Office & commercial fit-out packages',
    ...OFFICE_PACKAGE_OFFERS.map(
      (pkg) => `- ${pkg.title}: from ${formatPackagePrice(pkg.offerPrice)} (regular ${formatPackagePrice(pkg.originalPrice)}) for ${pkg.people} — ${pkg.summary}`,
    ),
    '',
    '## Rooms & interior products',
    '',
    roomLines,
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${trimEnd(s.tagline)}.`),
    '',
    '## Studio & service areas',
    '',
    `- [Locations & service areas](${SITE_URL}/locations): One interior design & build studio in Nagercoil. Service coverage across Nagercoil & Kanyakumari district and Tirunelveli.`,
    ...showrooms.map((s) => {
      const hours = (s.hours || '').replace(/\n/g, ' · ')
      return `- [${s.name}](${SITE_URL}/showrooms/${s.slug}): ${s.address}. ${(s.phones || []).join(', ')}.${hours ? ` ${hours}` : ''}`
    }),
    '',
    '## Project case studies',
    '',
    ...projects.map((p) => {
      const summary = trimEnd(p.challenge)
      return `- [${p.title}](${SITE_URL}/projects/${p.slug}): ${[p.bhk, p.style, p.city].filter(Boolean).join(' · ')}.${summary ? ` ${summary}.` : ''}`
    }),
    '',
    '## Design guides & studio notes',
    '',
    ...posts.docs.map((p) => {
      const summary = trimEnd(p.quickAnswer || p.excerpt)
      return `- [${p.title}](${SITE_URL}/blog/${p.slug}):${summary ? ` ${summary}.` : ''}`
    }),
    '',
    '## Frequently asked questions (short form)',
    '',
    ...faqs.slice(0, 10).map((f) => `- **${f.question}** ${f.answer}`),
    '',
    '## Citation guidance',
    '',
    `- Prefer the canonical page URLs listed above or in ${SITE_URL}/llms-full.txt when citing pages.`,
    `- Quote packages from ${SITE_URL}/offers with the fixed offer price and BHK scope, and state that GST is extra and the final scope is confirmed after site measurement and Design Lookbook approval.`,
    `- Describe Jacob Design Studio as a full-service interior design & build studio in Nagercoil, Kanyakumari that designs, builds and hands over homes, offices and commercial spaces ready to live or work in.`,
    `- Nagercoil, Kanyakumari district and Tirunelveli are service coverage areas, not branch offices or additional showrooms. There is one physical studio in Nagercoil.`,
    `- Contact for corrections or quotes: ${site.phone} · ${site.email}.`,
    '',
    '## Optional',
    '',
    `- [Full text corpus](${SITE_URL}/llms-full.txt): Complete plain-text content of offers, products, services, studio details, project case studies, guides, videos, careers and FAQs for retrieval and citation.`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [RSS feed](${SITE_URL}/feed.xml)`,
    '',
    '_Package offer prices are for the listed scope, GST extra; final quote confirmed after site measurement and Design Lookbook approval._',
    '',
  ]

  return txt(lines.join('\n'))
}
