/**
 * Fixed-price interior package offers (D'LIFE-style "set of packages").
 *
 * Shared by the seed scripts, the /offers and home package cards, the package selector on /estimate,
 * llms.txt / llms-full.txt and the daily content agent prompts so every surface quotes the same
 * package offers. Everything is a one-time package price in rupees — never a per-sq.ft rate.
 */

export type PackageOfferInclusionType = 'included' | 'optional' | 'upgrade'

export type PackageOfferItem = {
  name: string
  qty?: string
  inclusionType?: PackageOfferInclusionType
  brand?: string
  warrantyNote?: string
}

export type PackageOfferRoom = {
  name: string
  anchor: string
  note?: string
  items: PackageOfferItem[]
}

export type PackageOffer = {
  title: string
  slug: string
  eyebrow: string
  bhk: string
  badge: string
  people: string
  tagline: string
  description: string
  originalPrice: number
  offerPrice: number
  sortOrder: number
  isFeatured: boolean
  highlights: string[]
  customisationNote: string
  footnotes: { mark: string; text: string }[]
  rooms: PackageOfferRoom[]
}

export type OfficePackageOffer = {
  title: string
  slug: string
  eyebrow: string
  badge?: string
  originalPrice: number
  offerPrice: number
  people: string
  summary: string
  covers: string[]
}

const inc = (name: string, qty = 'Included', extra: Partial<PackageOfferItem> = {}): PackageOfferItem => ({
  name,
  qty,
  inclusionType: 'included',
  ...extra,
})

export const PACKAGE_OFFER_FOOTNOTES = [
  {
    mark: '*',
    text: 'Offer price is for the listed package scope; GST extra. Final scope and price are confirmed after site visit, measurement and Design Lookbook approval.',
  },
  {
    mark: '**',
    text: 'Electrical points, civil work, plumbing changes, loose appliances (except chimney and hob where listed), site-specific carpentry and extra rooms are quoted separately unless listed in your package.',
  },
]

const LOOKBOOK_ESSENTIAL: PackageOfferRoom = {
  name: 'Design & Lookbook',
  anchor: 'design-lookbook',
  items: [
    inc('Site visit, measurement & requirement study'),
    inc('Personalised Design Lookbook with photoreal 3D renders of your rooms'),
    inc('Material, colour & finish board'),
    inc('Design revisions before approval', '2 rounds'),
  ],
}

export const PACKAGE_OFFERS: PackageOffer[] = [
  {
    title: 'Essential Interiors',
    slug: 'essential-interiors',
    eyebrow: 'Everything essential',
    bhk: '2 BHK',
    badge: '',
    people: 'Essential interiors for a 2 BHK home',
    tagline: 'Essential woodwork & interiors for a 2 BHK',
    description:
      'A complete, move-in-ready interior for a 2 BHK — foyer shoe rack, premium TV display unit, 6-seater dining set, soft-close wardrobes and queen beds in both bedrooms, and a full modular kitchen with chimney, hob and six premium soft-close accessories. Every project starts with a personalised 3D Design Lookbook.',
    originalPrice: 849000,
    offerPrice: 599000,
    sortOrder: 1,
    isFeatured: true,
    highlights: [
      'Foyer shoe rack, premium TV display unit & 6-seater dining set',
      'Wardrobes, queen beds & bedside tables in both bedrooms',
      'Modular kitchen with top & bottom cabinets, countertop, sink, chimney and hob',
      'Premium soft-close accessories — 6 Nos included',
      'Personalised 3D Design Lookbook included',
      '5-year workmanship warranty on modular woodwork',
    ],
    customisationNote:
      'Swap finishes, add a room or include furnishing — every addition or removal is adjusted in your Design Lookbook and written quote before work starts. Extra rooms and villas are quoted separately.',
    footnotes: PACKAGE_OFFER_FOOTNOTES,
    rooms: [
      LOOKBOOK_ESSENTIAL,
      {
        name: 'Foyer',
        anchor: 'foyer',
        items: [inc('Shoe rack unit with cabinets and shutters', '1 No')],
      },
      {
        name: 'Living Room',
        anchor: 'living-room',
        items: [inc('Premium TV display unit with aluminium profile & glass shutters', '1 No')],
      },
      {
        name: 'Dining Room',
        anchor: 'dining-room',
        items: [
          inc('6-seater dining table in matte black finish', '1 No'),
          inc('Dining chairs', '3 Nos'),
          inc('3-seater dining bench', '1 No'),
        ],
      },
      {
        name: 'Master Bedroom',
        anchor: 'master-bedroom',
        items: [
          inc('Soft-close 3-door hinged wardrobe with wood-grain handles & loft', '1 No'),
          inc('Queen-size bed with headboard and under-bed storage', '1 No'),
          inc('Open bedside tables', '2 Nos'),
        ],
      },
      {
        name: 'Guest Bedroom',
        anchor: 'guest-bedroom',
        items: [
          inc('Soft-close 3-door hinged wardrobe with wood-grain handles & loft', '1 No'),
          inc('Queen-size bed with headboard and under-bed storage', '1 No'),
          inc('Open bedside tables', '2 Nos'),
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        note: 'Cabinet quantities are planned to your measured layout; major layout changes are adjusted in your written quote.',
        items: [
          inc('Overhead cabinets in laminate finish'),
          inc('Bottom cabinets in laminate finish'),
          inc(
            'Premium soft-close accessories — cutlery tray, plain basket, plate rack, bottle pull-out, pull-out waste bin & detergent holder',
            '6 Nos',
          ),
          inc('Granite countertop with sink', '1 set'),
          inc('Chimney and hob', '1 set'),
        ],
      },
      {
        name: 'Finishes & Handover',
        anchor: 'finishes-handover',
        items: [
          inc('Standard laminate and finish options'),
          inc('Site supervision, installation, final cleaning and handover'),
          inc('5-year workmanship warranty on modular woodwork'),
        ],
      },
    ],
  },
  {
    title: 'Premium Interiors',
    slug: 'premium-interiors',
    eyebrow: 'Detailed interiors',
    bhk: '3 BHK',
    badge: 'Most popular',
    people: 'Detailed interiors for a 3 BHK home',
    tagline: 'Detailed woodwork & interiors for a 3 BHK',
    description:
      'Our most-loved package for a 3 BHK — everything in Essential plus a prayer unit, living-dining partition, dressing and study units, a dedicated kids room and designer false ceilings with layered lighting. Includes a VR walkthrough, dedicated project manager and 10-year warranty on modular woodwork.',
    originalPrice: 1549000,
    offerPrice: 1099000,
    sortOrder: 2,
    isFeatured: true,
    highlights: [
      'Premium TV display unit, prayer unit & living-dining partition',
      'Dressing unit, study tables & soft-close wardrobes across 3 bedrooms',
      'Designer false ceilings with cove & profile lighting',
      'Premium modular kitchen with tall pantry, countertop, chimney & hob',
      'Detailed 3D Design Lookbook + VR walkthrough included',
      '10-year warranty on modular woodwork & dedicated project manager',
    ],
    customisationNote:
      'Upgrade selected rooms to Luxe finishes or add furnishing without changing the whole package. Every credit and add-on is recorded in your Design Lookbook and written quote before work starts.',
    footnotes: PACKAGE_OFFER_FOOTNOTES,
    rooms: [
      {
        name: 'Design & Lookbook',
        anchor: 'design-lookbook',
        items: [
          inc('Site visit, measurement & requirement study'),
          inc('Personalised Design Lookbook with photoreal 3D renders of every room'),
          inc('VR walkthrough of your approved design'),
          inc('Material, colour, finish & hardware boards'),
          inc('Design revisions before approval', '3 rounds'),
        ],
      },
      {
        name: 'Foyer',
        anchor: 'foyer',
        items: [inc('Shoe rack unit with cabinets and shutters', '1 No')],
      },
      {
        name: 'Living Room',
        anchor: 'living-room',
        items: [
          inc('Premium TV display unit with aluminium profile & glass shutters', '1 No'),
          inc('Prayer unit with open storage', '1 No'),
          inc('Designer false ceiling with cove and profile lighting', 'Living & dining'),
        ],
      },
      {
        name: 'Dining Room',
        anchor: 'dining-room',
        items: [
          inc('6-seater dining table in matte black finish', '1 No'),
          inc('Dining chairs', '3 Nos'),
          inc('3-seater dining bench', '1 No'),
          inc('Custom-made living-dining partition', '1 No'),
        ],
      },
      {
        name: 'Master Bedroom',
        anchor: 'master-bedroom',
        items: [
          inc('Soft-close 3-door hinged wardrobe with wood-grain handles & loft', '1 No'),
          inc('Dressing unit with cabinet and drawer', '1 No'),
          inc('Custom-made study table', '1 No'),
          inc('Queen-size bed with headboard', '1 No'),
          inc('Bedside tables', '2 Nos'),
        ],
      },
      {
        name: 'Kids Bedroom',
        anchor: 'kids-bedroom',
        items: [
          inc('Soft-close hinged wardrobe up to ceiling with wood-grain handles', '1 No'),
          inc('Custom-made study table', '1 No'),
          inc('Queen-size bed with headboard', '1 No'),
          inc('Bedside table', '1 No'),
        ],
      },
      {
        name: 'Guest Bedroom',
        anchor: 'guest-bedroom',
        items: [
          inc('Soft-close hinged wardrobe up to ceiling with wood-grain handles', '1 No'),
          inc('Queen-size bed with headboard', '1 No'),
          inc('Bedside table', '1 No'),
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        note: 'Cabinet quantities are planned to your measured layout; major layout changes are adjusted in your written quote.',
        items: [
          inc('Overhead cabinets in acrylic or membrane finish'),
          inc('Bottom cabinets in acrylic or membrane finish'),
          inc(
            'Premium soft-close accessories — cutlery tray, plain basket, plate rack, bottle pull-out, pull-out waste bin & detergent holder',
            '6 Nos',
          ),
          inc('Quartz or granite countertop with sink', '1 set'),
          inc('Chimney and hob', '1 set'),
          inc('Tall pantry unit with pull-out storage', '1 No'),
        ],
      },
      {
        name: 'Site Execution & Handover',
        anchor: 'site-execution-handover',
        items: [
          inc('Dedicated project manager and scheduled site supervision'),
          inc('Quality checks at carpentry, finishing and installation stages'),
          inc('Final styling, deep clean and handover walkthrough'),
          inc('10-year warranty on modular woodwork'),
          inc('Post-handover support'),
        ],
      },
    ],
  },
  {
    title: 'Luxe Interiors',
    slug: 'luxe-interiors',
    eyebrow: 'Signature luxury',
    bhk: '3 BHK',
    badge: 'Signature',
    people: 'Woodwork, furnishing & beautification for a 3 BHK home',
    tagline: 'Woodwork, furnishing & beautification for a 3 BHK',
    description:
      'Everything in Premium plus complete home furnishing and beautification — designer sofa set and cushions, premium mattresses and bed settings, curtains and Roman blinds, wall panelling, wallpapers, layered false ceilings and interior painting — for a finished, camera-ready 3 BHK.',
    originalPrice: 2299000,
    offerPrice: 1599000,
    sortOrder: 3,
    isFeatured: true,
    highlights: [
      'Everything in Premium, plus complete home furnishing',
      'Designer sofa set, carpets, curtains, Roman blinds & cushions',
      '6-inch mattresses, premium bed settings & designer wallpapers',
      'Super-premium wall panelling, layered false ceilings & designer lighting',
      'Interior painting — primer + two coats premium emulsion',
      'VR walkthrough, project manager, 10-year warranty & aftercare',
    ],
    customisationNote:
      'Luxe is fully customisable — your Design Lookbook defines every finish, furnishing and light fitting. Extra rooms, villas and imported fittings are quoted separately after the design freeze.',
    footnotes: PACKAGE_OFFER_FOOTNOTES,
    rooms: [
      {
        name: 'Design & Lookbook',
        anchor: 'design-lookbook',
        items: [
          inc('Detailed site study, measurement & services check'),
          inc('Fully customised Design Lookbook with photoreal 3D renders'),
          inc('VR walkthrough and material library session'),
          inc('Curated material, finish and lighting boards'),
          inc('Design consultations before approval'),
        ],
      },
      {
        name: 'Foyer',
        anchor: 'foyer',
        items: [
          inc('Shoe rack unit with display ledges', '1 No'),
          inc('Round mirror', '1 No'),
          inc('Textured cement-finish accent wall', '1 wall'),
        ],
      },
      {
        name: 'Living Room',
        anchor: 'living-room',
        items: [
          inc('Premium TV display unit with aluminium profile & glass shutters', '1 No'),
          inc('Prayer unit with open storage', '1 No'),
          inc('Curtains with premium lining', '1 set'),
          inc('Super-premium wall panelling feature', '1 wall'),
          inc('Designer decorative wall clock', '1 No'),
          inc('Premium sofa set with lounge seating & designer upholstery', '1 set'),
          inc('Additional cushions for sofa', '4 Nos'),
          inc('Designer carpet & large centre table', '1 set'),
          inc('Layered false ceiling with cove & designer lighting', '1 set'),
        ],
      },
      {
        name: 'Dining Room',
        anchor: 'dining-room',
        items: [
          inc('6-seater dining table in matte black finish', '1 No'),
          inc('Dining chairs', '3 Nos'),
          inc('3-seater dining bench', '1 No'),
          inc('Custom-made living-dining partition', '1 No'),
          inc('Common wash area with frameless mirror', '1 No'),
          inc('Textured cement-finish accent wall', '1 wall'),
        ],
      },
      {
        name: 'Kids Bedroom',
        anchor: 'kids-bedroom',
        items: [
          inc('Queen-size bed with headboard', '1 No'),
          inc('Bedside tables', '2 Nos'),
          inc('Premium bed setting — cushions & linen', '1 set'),
          inc('6-inch premium mattress', '1 No'),
          inc('Soft-close hinged wardrobe with wood-grain handles', '1 No'),
          inc('Custom-made study unit', '1 No'),
          inc('Designer wallpaper', '3 rolls'),
          inc('Premium Roman blinds', '1 set'),
        ],
      },
      {
        name: 'Master Bedroom',
        anchor: 'master-bedroom',
        items: [
          inc('Soft-close hinged wardrobe with wood-grain handles', '1 No'),
          inc('Dressing unit with cabinet and drawer', '1 No'),
          inc('Custom-made study unit', '1 No'),
          inc('King-size bed with headboard & bottom storage drawer', '1 No'),
          inc('Double-drawer bedside tables', '2 Nos'),
          inc('Premium Roman blinds', '1 set'),
          inc('Accent lounge chair', '1 No'),
          inc('Designer wallpaper', '3 rolls'),
          inc('6-inch premium mattress', '1 No'),
          inc('Coordinated bed setting — cushions & linen', '1 set'),
          inc('Layered false ceiling with cove lighting', '1 set'),
        ],
      },
      {
        name: 'Guest Bedroom',
        anchor: 'guest-bedroom',
        items: [
          inc('Queen-size bed with headboard', '1 No'),
          inc('Bedside tables', '2 Nos'),
          inc('Premium Roman blinds', '1 set'),
          inc('Designer wallpaper', '3 rolls'),
          inc('6-inch premium mattress', '1 No'),
          inc('Coordinated bed setting — cushions & linen', '1 set'),
          inc('Soft-close hinged wardrobe with wood-grain handles', '1 No'),
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        note: 'Cabinet quantities are planned to your measured layout; major layout changes are adjusted in your written quote.',
        items: [
          inc('Overhead cabinets with handle-less acrylic or lacquered glass shutters'),
          inc('Bottom cabinets with handle-less acrylic or lacquered glass shutters'),
          inc(
            'Premium soft-close accessories — cutlery tray, plain basket, plate rack, bottle pull-out, pull-out waste bin & detergent holder',
            '6 Nos',
          ),
          inc('Quartz or engineered stone countertop & stone backsplash', '1 set'),
          inc('Chimney and hob', '1 set'),
          inc('Tall pantry unit with appliance housing', '1 No'),
          inc('Under-cabinet task lighting', '1 set'),
        ],
      },
      {
        name: 'Finishes, Styling & Handover',
        anchor: 'finishes-styling-handover',
        items: [
          inc('Interior painting — 1 coat primer + 2 coats premium emulsion'),
          inc('Wallpapers and trims as listed in the room scope'),
          inc('Smart switch points for living-room lighting'),
          inc('Deep clean, styling and handover walkthrough'),
          inc('Dedicated project manager and scheduled site supervision'),
          inc('10-year warranty on modular woodwork & post-handover support'),
        ],
      },
    ],
  },
]

export const OFFICE_PACKAGE_OFFERS: OfficePackageOffer[] = [
  {
    title: 'Starter Office',
    slug: 'starter-office',
    eyebrow: 'Small teams & studios',
    originalPrice: 349000,
    offerPrice: 249000,
    people: 'Up to 10 workstations',
    summary: 'A clean, functional office set up for small teams moving into their first dedicated space.',
    covers: [
      'Workstations and storage units',
      'Partitions and acoustic dividers',
      'Reception area and signage',
      'Electrical and lighting plan',
      'Design Lookbook and site supervision',
    ],
  },
  {
    title: 'Corporate',
    slug: 'corporate',
    eyebrow: 'Most popular',
    badge: 'Most popular',
    originalPrice: 749000,
    offerPrice: 549000,
    people: '11–30 workstations with cabins',
    summary: 'A complete corporate fit-out with cabins, meeting spaces and a welcoming client zone.',
    covers: [
      'Workstations with cable management',
      'Glass cabins and meeting rooms',
      'Conference room with AV-ready walls',
      'Reception and waiting lounge',
      'Cafeteria and breakout zone',
      'Acoustic ceiling and wall treatment',
      'Dedicated project manager',
    ],
  },
  {
    title: 'Flagship',
    slug: 'flagship',
    eyebrow: 'Signature workplace',
    originalPrice: 1399000,
    offerPrice: 999000,
    people: '30+ workstations, showrooms & cafés',
    summary: 'A signature workplace that brings your brand into every material, light and finish.',
    covers: [
      'Executive suites and cabins',
      'Smart conference rooms',
      'Brand integration across walls and signage',
      'Lounge and experience zones',
      'Imported finishes and bespoke joinery',
      'Dedicated project manager and lookbook',
    ],
  },
]

export function formatPackagePrice(value?: number | null): string {
  if (value === null || value === undefined || Number.isNaN(value)) return 'On request'
  if (value >= 100000) {
    const lakhs = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(
      value / 100000,
    )
    return `₹${lakhs} Lac`
  }
  return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value)}`
}

export function packageSavings(originalPrice?: number | null, offerPrice?: number | null): number | null {
  if (!originalPrice || !offerPrice || originalPrice <= offerPrice) return null
  return originalPrice - offerPrice
}

export function packagePriceSummary(pkg: Pick<PackageOffer, 'title' | 'offerPrice' | 'bhk'>): string {
  return `${pkg.title} (${pkg.bhk}) — ${formatPackagePrice(pkg.offerPrice)}*`
}
