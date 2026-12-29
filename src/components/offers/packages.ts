import type { Media, PackageDoc } from '@/lib/types'

export type InclusionType = 'included' | 'optional' | 'upgrade'

export type PackageRoomItemView = {
  name: string
  qty?: string | null
  inclusionType: InclusionType
  brand?: string | null
  warrantyNote?: string | null
  addOnPrice?: number | null
  removalCredit?: number | null
}

export type PackageRoomView = {
  name: string
  anchor?: string | null
  note?: string | null
  items: PackageRoomItemView[]
}

export type PackageView = {
  title: string
  slug: string
  eyebrow?: string | null
  bhk?: string | null
  badge?: string | null
  people?: string | null
  tagline?: string | null
  description?: string | null
  originalPrice?: number | null
  offerPrice: number
  highlights: string[]
  rooms: PackageRoomView[]
  customisationNote?: string | null
  footnotes: { mark: string; text: string }[]
  heroImage?: Media | null
}

export type OfficePackage = {
  title: string
  slug: string
  eyebrow: string
  badge?: string | null
  price: number
  people: string
  summary: string
  covers: string[]
}

export const PACKAGE_FOOTNOTE =
  'Indicative starting rate per sq.ft of built-up area for a turnkey interior; GST extra. Final quote confirmed after site measurement and lookbook approval.'

export function formatSqftRate(value?: number | null): string {
  if (value === null || value === undefined || Number.isNaN(value)) return 'On request'
  return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value)}`
}

export function officePackageAnchor(slug: string): string {
  return `office-${slug}`
}

export function toPackageView(pkg: PackageDoc): PackageView {
  return {
    title: pkg.title,
    slug: pkg.slug,
    eyebrow: pkg.eyebrow,
    bhk: pkg.bhk,
    badge: pkg.badge,
    people: pkg.people,
    tagline: pkg.tagline,
    description: pkg.description,
    originalPrice: pkg.originalPrice,
    offerPrice: pkg.offerPrice,
    highlights: (pkg.highlights ?? []).filter((value): value is string => Boolean(value && value.trim())),
    rooms: (pkg.rooms ?? []).map((room) => ({
      name: room.name,
      anchor: room.anchor,
      note: room.note,
      items: (room.items ?? []).map((item) => ({
        name: item.name,
        qty: item.qty,
        inclusionType:
          item.inclusionType === 'optional' || item.inclusionType === 'upgrade'
            ? item.inclusionType
            : 'included',
        brand: item.brand,
        warrantyNote: item.warrantyNote,
        addOnPrice: item.addOnPrice,
        removalCredit: item.removalCredit,
      })),
    })),
    customisationNote: pkg.customisationNote,
    footnotes: (pkg.footnotes ?? [])
      .filter((footnote) => Boolean(footnote && footnote.text))
      .map((footnote) => ({ mark: footnote.mark || '*', text: footnote.text })),
    heroImage: pkg.heroImage && typeof pkg.heroImage === 'object' ? pkg.heroImage : null,
  }
}

const RESIDENTIAL_FOOTNOTES = [{ mark: '*', text: PACKAGE_FOOTNOTE }]

/** Fallback content used only when the Packages collection has not been seeded yet. */
export const FALLBACK_PACKAGES: PackageView[] = [
  {
    title: 'Essential Interiors',
    slug: 'essential-interiors',
    eyebrow: 'Smart start',
    bhk: '1–2 BHK',
    badge: '',
    people: 'Ideal for compact homes and first-time buyers',
    tagline: 'Complete essential interiors, planned and delivered turnkey',
    description:
      'Complete essential interiors: modular kitchen, wardrobes, false ceiling in the living room, electrical planning and standard finishes. Every project begins with your personalised Design Lookbook and is handed over ready to live in.',
    originalPrice: 1499,
    offerPrice: 1499,
    highlights: [
      'Modular kitchen in a practical L-shape or straight layout',
      'Hinged wardrobes with loft storage in bedrooms',
      'False ceiling in the living room',
      'Complete electrical planning and switch layout',
      '3D Design Lookbook before work begins',
    ],
    rooms: [
      {
        name: 'Design & Lookbook',
        anchor: 'design-lookbook',
        items: [
          { name: '3D Design Lookbook with room renders', qty: 'Included', inclusionType: 'included' },
          { name: 'Material and finish board', qty: 'Included', inclusionType: 'included' },
          { name: 'Itemised transparent quote', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        items: [
          { name: 'Modular kitchen with laminate shutters', qty: 'Up to 8 running ft', inclusionType: 'included' },
          { name: 'Counter, sink and standard hardware', qty: 'Included', inclusionType: 'included' },
          { name: 'Tall pantry or appliance unit', qty: 'Per unit', inclusionType: 'optional', addOnPrice: 150 },
        ],
      },
      {
        name: 'Wardrobes & Storage',
        anchor: 'wardrobes-storage',
        items: [
          { name: 'Hinged wardrobe with loft', qty: 'Per bedroom', inclusionType: 'included' },
          { name: 'Sliding wardrobe upgrade', qty: 'Per sq.ft', inclusionType: 'upgrade', addOnPrice: 200 },
        ],
      },
      {
        name: 'Living & Dining',
        anchor: 'living-dining',
        items: [
          { name: 'TV unit with laminate finish', qty: 'Included', inclusionType: 'included' },
          { name: 'Foyer console or storage', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'False Ceiling & Lighting',
        anchor: 'false-ceiling-lighting',
        items: [
          { name: 'False ceiling in living room', qty: 'Per sq.ft', inclusionType: 'included' },
          { name: 'Profile light upgrade', qty: 'Per running ft', inclusionType: 'upgrade', addOnPrice: 60 },
        ],
      },
      {
        name: 'Electrical & Plumbing',
        anchor: 'electrical-plumbing',
        items: [
          { name: 'Electrical points and switch layout', qty: 'Included', inclusionType: 'included' },
          { name: 'Plumbing points for kitchen and baths', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'Site Execution & Handover',
        anchor: 'execution-handover',
        items: [
          { name: 'Site supervision and quality checks', qty: 'Included', inclusionType: 'included' },
          { name: 'Final handover and styling', qty: 'Included', inclusionType: 'included' },
        ],
      },
    ],
    customisationNote:
      'Every package is a starting point. Swap finishes, add rooms or upgrade hardware — your lookbook and written quote show the exact credits and add-ons before work starts.',
    footnotes: RESIDENTIAL_FOOTNOTES,
  },
  {
    title: 'Premium Interiors',
    slug: 'premium-interiors',
    eyebrow: 'Most popular',
    bhk: '2–3 BHK',
    badge: 'Most popular',
    people: 'Ideal for family homes that need more storage and polish',
    tagline: 'Premium finishes, smart storage and a designer eye for every room',
    description:
      'Premium modular kitchen, acrylic or membrane wardrobes, designer false ceiling, complete electricals, premium hardware, a 3D Design Lookbook and a 5-year warranty. Planned room by room and delivered turnkey.',
    originalPrice: 2499,
    offerPrice: 2499,
    highlights: [
      'Premium modular kitchen with acrylic or membrane finishes',
      'Acrylic and membrane wardrobes with premium hardware',
      'Designer false ceiling with cove lighting',
      'Complete electricals and lighting plan',
      '3D Design Lookbook and 5-year warranty',
    ],
    rooms: [
      {
        name: 'Design & Lookbook',
        anchor: 'design-lookbook',
        items: [
          { name: '3D Design Lookbook with renders for every room', qty: 'Included', inclusionType: 'included' },
          { name: 'Material, finish and hardware boards', qty: 'Included', inclusionType: 'included' },
          { name: 'Room-by-room itemised quote', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        items: [
          { name: 'Premium modular kitchen with acrylic or membrane shutters', qty: 'Up to 12 running ft', inclusionType: 'included' },
          { name: 'Quartz or granite counter and premium hardware', qty: 'Included', inclusionType: 'included' },
          { name: 'Tall unit, pull-out trolleys and chimney provision', qty: 'Included', inclusionType: 'included' },
          { name: 'Appliance tower or breakfast counter', qty: 'Per unit', inclusionType: 'optional', addOnPrice: 220 },
        ],
      },
      {
        name: 'Wardrobes & Storage',
        anchor: 'wardrobes-storage',
        items: [
          { name: 'Acrylic or membrane hinged wardrobe with loft', qty: 'Per bedroom', inclusionType: 'included' },
          { name: 'Sliding wardrobe with soft-close track', qty: 'Per sq.ft', inclusionType: 'upgrade', addOnPrice: 180 },
          { name: 'Dresser and study storage', qty: 'Per unit', inclusionType: 'optional', addOnPrice: 120 },
        ],
      },
      {
        name: 'Living & Dining',
        anchor: 'living-dining',
        items: [
          { name: 'Designer TV wall unit with storage', qty: 'Included', inclusionType: 'included' },
          { name: 'Crockery unit or bar sideboard', qty: 'Included', inclusionType: 'included' },
          { name: 'Feature wall panelling', qty: 'Per sq.ft', inclusionType: 'upgrade', addOnPrice: 160 },
        ],
      },
      {
        name: 'False Ceiling & Lighting',
        anchor: 'false-ceiling-lighting',
        items: [
          { name: 'Designer false ceiling with cove detail', qty: 'Living and bedrooms', inclusionType: 'included' },
          { name: 'Profile lighting and spot lights', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'Electrical & Plumbing',
        anchor: 'electrical-plumbing',
        items: [
          { name: 'Complete electricals with modular switches', qty: 'Included', inclusionType: 'included' },
          { name: 'Smart switch points', qty: 'Per point', inclusionType: 'optional', addOnPrice: 90 },
        ],
      },
      {
        name: 'Site Execution & Handover',
        anchor: 'execution-handover',
        items: [
          { name: 'Dedicated site supervisor and quality checks', qty: 'Included', inclusionType: 'included' },
          { name: '5-year warranty on modular woodwork', qty: 'Included', inclusionType: 'included' },
          { name: 'Deep clean, styling and handover', qty: 'Included', inclusionType: 'included' },
        ],
      },
    ],
    customisationNote:
      'Swap finishes, add rooms or upgrade hardware at any stage. Credits and add-ons are confirmed in your lookbook and written quote before work begins.',
    footnotes: RESIDENTIAL_FOOTNOTES,
  },
  {
    title: 'Luxe Interiors',
    slug: 'luxe-interiors',
    eyebrow: 'Signature luxury',
    bhk: '3–4 BHK & villas',
    badge: 'Signature luxury',
    people: 'Ideal for villas and large homes with bespoke finishes',
    tagline: 'Italian finishes, smart living and a dedicated project manager',
    description:
      'Italian modular kitchen, walk-in wardrobes, smart-home integration, imported finishes, a dedicated project manager, VR walkthrough, 10-year warranty and post-handover support. A bespoke turnkey interior from lookbook to final styling.',
    originalPrice: 4999,
    offerPrice: 4999,
    highlights: [
      'Italian modular kitchen with imported appliances provision',
      'Walk-in wardrobes with internal lighting',
      'Smart-home integration for lighting, AC and security',
      'Imported finishes and bespoke joinery',
      'VR walkthrough, dedicated project manager and 10-year warranty',
    ],
    rooms: [
      {
        name: 'Design & Lookbook',
        anchor: 'design-lookbook',
        items: [
          { name: 'Bespoke Design Lookbook with 3D renders', qty: 'Included', inclusionType: 'included' },
          { name: 'VR walkthrough of the approved design', qty: 'Included', inclusionType: 'included' },
          { name: 'Curated material, finish and lighting boards', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        items: [
          { name: 'Italian modular kitchen with premium finishes', qty: 'Included', inclusionType: 'included' },
          { name: 'Island or breakfast counter with quartz top', qty: 'Included', inclusionType: 'included' },
          { name: 'Appliance tower and built-in appliance provision', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'Wardrobes & Storage',
        anchor: 'wardrobes-storage',
        items: [
          { name: 'Walk-in wardrobe with internal lighting', qty: 'Per bedroom', inclusionType: 'included' },
          { name: 'Bespoke dresser, vanity and study units', qty: 'Included', inclusionType: 'included' },
          { name: 'Imported hardware and soft-close fittings', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'Living & Dining',
        anchor: 'living-dining',
        items: [
          { name: 'Bespoke TV wall with fluted or veneer finish', qty: 'Included', inclusionType: 'included' },
          { name: 'Bar sideboard, crockery unit and foyer feature', qty: 'Included', inclusionType: 'included' },
          { name: 'Imported stone or premium wall cladding', qty: 'Per sq.ft', inclusionType: 'optional', addOnPrice: 220 },
        ],
      },
      {
        name: 'False Ceiling & Lighting',
        anchor: 'false-ceiling-lighting',
        items: [
          { name: 'Designer ceiling with layered cove lighting', qty: 'All rooms', inclusionType: 'included' },
          { name: 'Profile, spot and decorative lighting plan', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'Smart Home & Electricals',
        anchor: 'smart-home-electricals',
        items: [
          { name: 'Complete electricals with smart switch points', qty: 'Included', inclusionType: 'included' },
          { name: 'Smart-home integration for lighting, AC and security', qty: 'Included', inclusionType: 'included' },
        ],
      },
      {
        name: 'Site Execution & Handover',
        anchor: 'execution-handover',
        items: [
          { name: 'Dedicated project manager and weekly site reviews', qty: 'Included', inclusionType: 'included' },
          { name: '10-year warranty on modular woodwork', qty: 'Included', inclusionType: 'included' },
          { name: 'Post-handover support and seasonal styling', qty: 'Included', inclusionType: 'included' },
        ],
      },
    ],
    customisationNote:
      'Mix imported and local finishes or add rooms as your brief evolves. Your dedicated project manager records every credit and add-on in the lookbook and written quote.',
    footnotes: RESIDENTIAL_FOOTNOTES,
  },
]

export const OFFICE_PACKAGES: OfficePackage[] = [
  {
    title: 'Starter Office',
    slug: 'starter-office',
    eyebrow: 'Small teams & studios',
    price: 1999,
    people: 'Up to 10 workstations',
    summary: 'A clean, functional office set up for small teams moving into their first dedicated space.',
    covers: ['Workstations and storage units', 'Partitions and acoustic dividers', 'Reception area and signage', 'Electrical and lighting plan'],
  },
  {
    title: 'Corporate',
    slug: 'corporate',
    eyebrow: 'Most popular',
    badge: 'Most popular',
    price: 3499,
    people: 'Growing teams and branch offices',
    summary: 'A complete corporate fit-out with cabins, meeting spaces and a welcoming client zone.',
    covers: [
      'Workstations with cable management',
      'Glass cabins and meeting rooms',
      'Conference room with AV-ready walls',
      'Reception and waiting lounge',
      'Cafeteria and breakout zone',
      'Acoustic ceiling and wall treatment',
    ],
  },
  {
    title: 'Flagship',
    slug: 'flagship',
    eyebrow: 'Signature workplace',
    price: 5999,
    people: 'Head offices, showrooms and cafés',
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
