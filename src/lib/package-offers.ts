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

const opt = (name: string, qty = 'Optional add-on'): PackageOfferItem => ({
  name,
  qty,
  inclusionType: 'optional',
})

const upgrade = (name: string, qty = 'Upgrade'): PackageOfferItem => ({
  name,
  qty,
  inclusionType: 'upgrade',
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

export const PACKAGE_OFFERS: PackageOffer[] = [
  {
    title: 'Essential Interiors',
    slug: 'essential-interiors',
    eyebrow: 'Smart start',
    bhk: '2 BHK',
    badge: '',
    people: 'Essential interiors for a 2 BHK home',
    tagline: 'Essential interiors for a 2 BHK',
    description:
      'A complete, move-in-ready interior for a 2 BHK — modular kitchen, wardrobes, beds, dining set, TV unit, foyer storage and a personalised Design Lookbook, built and installed by our in-house team.',
    originalPrice: 849000,
    offerPrice: 599000,
    sortOrder: 1,
    isFeatured: true,
    highlights: [
      'Modular kitchen with chimney, hob, countertop and sink',
      'Hinged wardrobes with loft in both bedrooms',
      'Queen beds, bedside tables and dining set',
      'TV unit, foyer shoe rack and living-room false ceiling',
      'Personalised 3D Design Lookbook included',
      '5-year workmanship warranty on modular woodwork',
    ],
    customisationNote:
      'Swap finishes, add a room or include furnishing — every addition or removal is adjusted in your Design Lookbook and written quote before work starts. Extra rooms and villas are quoted separately.',
    footnotes: PACKAGE_OFFER_FOOTNOTES,
    rooms: [
      {
        name: 'Design & Lookbook',
        anchor: 'design-lookbook',
        items: [
          inc('Site visit, measurement & requirement study'),
          inc('Personalised Design Lookbook with 3D renders of your rooms'),
          inc('Material, colour & finish board'),
          inc('Design revisions before approval', '2 rounds'),
        ],
      },
      {
        name: 'Foyer',
        anchor: 'foyer',
        items: [
          inc('Shoe rack unit with cabinets and shutters', '1 No'),
          opt('Foyer mirror and console'),
        ],
      },
      {
        name: 'Living Room',
        anchor: 'living-room',
        items: [
          inc('Wall-mounted TV display unit with cabinet storage', '1 No'),
          inc('Basic false ceiling with cove provision', 'Living room'),
          opt('Accent wall panelling'),
        ],
      },
      {
        name: 'Dining Room',
        anchor: 'dining-room',
        items: [
          inc('6-seater dining table', '1 No'),
          inc('Dining chairs', '3 Nos'),
          inc('3-seater dining bench', '1 No'),
          opt('Crockery unit with glass-front display'),
        ],
      },
      {
        name: 'Master Bedroom',
        anchor: 'master-bedroom',
        items: [
          inc('3-door hinged wardrobe with loft storage', '1 No'),
          inc('Queen-size bed with headboard and under-bed storage', '1 No'),
          inc('Bedside tables', '2 Nos'),
          opt('Dressing unit with drawer'),
        ],
      },
      {
        name: 'Guest Bedroom',
        anchor: 'guest-bedroom',
        items: [
          inc('2-door hinged wardrobe with loft storage', '1 No'),
          inc('Queen-size bed with headboard', '1 No'),
          inc('Bedside table', '1 No'),
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        note: 'Kitchen cabinet quantities are planned to your measured layout; major layout changes are adjusted in your written quote.',
        items: [
          inc('Base cabinets and overhead cabinets in laminate finish'),
          inc(
            'Soft-close hinges and internal accessories — cutlery tray, plain basket, plate rack, bottle pull-out, waste bin and detergent holder',
            '6 Nos',
          ),
          inc('Chimney and hob', '1 set'),
          inc('Granite countertop with stainless steel sink', '1 set'),
          opt('Tall pantry unit with pull-out storage'),
        ],
      },
      {
        name: 'Finishes & Handover',
        anchor: 'finishes-handover',
        items: [
          inc('Standard laminate and finish options'),
          inc('Site supervision, installation, final cleaning and handover'),
          inc('5-year workmanship warranty on modular woodwork'),
          opt('Interior painting and wallpaper'),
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
    tagline: 'Detailed interiors for a 3 BHK',
    description:
      'Our most popular package — everything in Essential plus a kids room, pooja unit, living-dining partition, designer false ceilings, premium kitchen and wardrobes, and a VR walkthrough of your approved design.',
    originalPrice: 1549000,
    offerPrice: 1099000,
    sortOrder: 2,
    isFeatured: true,
    highlights: [
      'Premium modular kitchen with tall pantry and premium shutters',
      'Wardrobes in all three bedrooms with loft storage',
      'Kids room, pooja unit and living-dining partition',
      'Designer false ceilings with profile and cove lighting',
      'Detailed 3D Design Lookbook and VR walkthrough',
      '10-year warranty on modular woodwork',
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
          inc('Personalised Design Lookbook with 3D renders of every room'),
          inc('VR walkthrough of your approved design'),
          inc('Material, colour, finish & hardware boards'),
          inc('Design revisions before approval', '3 rounds'),
        ],
      },
      {
        name: 'Foyer',
        anchor: 'foyer',
        items: [
          inc('Shoe rack unit with cabinets and shutters', '1 No'),
          inc('Foyer console with mirror', '1 No'),
        ],
      },
      {
        name: 'Living Room',
        anchor: 'living-room',
        items: [
          inc('Premium TV display unit with aluminium profile and glass shutters', '1 No'),
          inc('Pooja unit with open storage', '1 No'),
          inc('Custom-made living-dining partition', '1 No'),
          inc('Designer false ceiling with cove and profile lighting', 'Living & dining'),
          opt('Fluted wall panelling or accent wall'),
        ],
      },
      {
        name: 'Dining Room',
        anchor: 'dining-room',
        items: [
          inc('6-seater dining table', '1 No'),
          inc('Dining chairs', '3 Nos'),
          inc('3-seater dining bench', '1 No'),
          inc('Crockery unit with glass-front display', '1 No'),
        ],
      },
      {
        name: 'Master Bedroom',
        anchor: 'master-bedroom',
        items: [
          inc('4-door hinged wardrobe with loft storage', '1 No'),
          inc('Dressing unit with cabinet and drawer', '1 No'),
          inc('Study table', '1 No'),
          inc('Queen-size bed with headboard and storage', '1 No'),
          inc('Bedside tables', '2 Nos'),
          inc('False ceiling with cove lighting'),
        ],
      },
      {
        name: 'Kids Bedroom',
        anchor: 'kids-bedroom',
        items: [
          inc('Hinged wardrobe up to ceiling', '1 No'),
          inc('Study table', '1 No'),
          inc('Queen-size bed with headboard and storage', '1 No'),
          inc('Bedside table', '1 No'),
          inc('False ceiling with cove lighting'),
        ],
      },
      {
        name: 'Guest Bedroom',
        anchor: 'guest-bedroom',
        items: [
          inc('Hinged wardrobe up to ceiling', '1 No'),
          inc('Queen-size bed with headboard', '1 No'),
          inc('Bedside table', '1 No'),
          inc('False ceiling with cove lighting'),
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        note: 'Kitchen cabinet quantities are planned to your measured layout; major layout changes are adjusted in your written quote.',
        items: [
          inc('Base cabinets and overhead cabinets in acrylic or membrane finish'),
          inc('Premium soft-close hardware and tandem drawer units'),
          inc(
            'Internal accessories — cutlery tray, plain basket, plate rack, bottle pull-out, waste bin and detergent holder',
            '6 Nos',
          ),
          inc('Chimney and hob', '1 set'),
          inc('Quartz or granite countertop with sink', '1 set'),
          inc('Tall unit with pull-out pantry', '1 No'),
          opt('Built-in appliance housing'),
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
    people: 'Woodwork, furnishing and beautification for a 3 BHK home',
    tagline: 'Interiors & beautification for a 3 BHK',
    description:
      'Everything in Premium plus furnishing and beautification — sofa set, mattresses, curtains, wall panelling, wallpapers, layered lighting and interior painting — for a finished, camera-ready 3 BHK home.',
    originalPrice: 2299000,
    offerPrice: 1599000,
    sortOrder: 3,
    isFeatured: true,
    highlights: [
      'Everything in Premium, including kitchen upgrades and tall pantry',
      'Complete furnishing: sofa set, mattresses, curtains and blinds',
      'Wall panelling, wallpapers, carpets and décor',
      'Interior painting with primer and two coats of premium emulsion',
      'Smart lighting scenes, VR walkthrough and dedicated project manager',
      '10-year warranty on modular woodwork and post-handover support',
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
          inc('Textured accent wall'),
        ],
      },
      {
        name: 'Living Room',
        anchor: 'living-room',
        items: [
          inc('Premium TV display unit with fluted veneer and lighting', '1 No'),
          inc('Pooja unit with open storage', '1 No'),
          inc('Custom-made living-dining partition', '1 No'),
          inc('Sofa set with additional cushions', '1 set'),
          inc('Designer carpet and centre table', '1 set'),
          inc('Curtains with lining'),
          inc('Designer wall panelling feature'),
          inc('Layered false ceiling with cove and designer lighting'),
        ],
      },
      {
        name: 'Dining Room',
        anchor: 'dining-room',
        items: [
          inc('6-seater dining table', '1 No'),
          inc('Dining chairs', '3 Nos'),
          inc('3-seater dining bench', '1 No'),
          inc('Crockery and bar unit with glass display', '1 No'),
        ],
      },
      {
        name: 'Master Bedroom',
        anchor: 'master-bedroom',
        items: [
          inc('Walk-in wardrobe with internal lighting', '1 No'),
          inc('Dressing unit with cabinet and drawer', '1 No'),
          inc('Study unit', '1 No'),
          inc('King-size bed with headboard and hydraulic storage', '1 No'),
          inc('Double-drawer bedside tables', '2 Nos'),
          inc('Roman blinds and wallpaper', '3 rolls'),
          inc('Mattress and coordinated bed setting', '1 set'),
          inc('False ceiling with cove lighting'),
        ],
      },
      {
        name: 'Kids Bedroom',
        anchor: 'kids-bedroom',
        items: [
          inc('Queen-size bed with headboard and storage', '1 No'),
          inc('Bedside tables', '2 Nos'),
          inc('Hinged wardrobe with loft and hardwood handles', '1 No'),
          inc('Study unit', '1 No'),
          inc('Roman blinds and wallpaper', '3 rolls'),
          inc('Mattress and coordinated bed setting', '1 set'),
        ],
      },
      {
        name: 'Guest Bedroom',
        anchor: 'guest-bedroom',
        items: [
          inc('Queen-size bed with headboard', '1 No'),
          inc('Bedside tables', '2 Nos'),
          inc('Hinged wardrobe with loft and hardwood handles', '1 No'),
          inc('Roman blinds and wallpaper', '3 rolls'),
          inc('Mattress and coordinated bed setting', '1 set'),
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        note: 'Kitchen cabinet quantities are planned to your measured layout; major layout changes are adjusted in your written quote.',
        items: [
          inc('Handle-less acrylic or lacquered glass shutters'),
          inc('Premium soft-close hardware, lift-ups and internal lighting'),
          inc(
            'Internal accessories — cutlery tray, plain basket, plate rack, bottle pull-out, waste bin and detergent holder',
            '6 Nos',
          ),
          inc('Quartz or engineered stone countertop and stone backsplash', '1 set'),
          inc('Chimney and hob', '1 set'),
          inc('Tall pantry unit with appliance housing', '1 No'),
          inc('Under-cabinet task lighting'),
        ],
      },
      {
        name: 'Finishes, Styling & Handover',
        anchor: 'finishes-handover',
        items: [
          inc('Interior painting — one coat primer and two coats premium emulsion'),
          inc('Wallpapers and trims as listed in the room scope'),
          inc('Deep clean, styling and handover walkthrough'),
          inc('Smart switch points for living-room lighting'),
          inc('Dedicated project manager and scheduled site supervision'),
          inc('10-year warranty on modular woodwork and post-handover support'),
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
