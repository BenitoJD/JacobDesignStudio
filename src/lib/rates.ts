export type RateCategoryId =
  | 'modular-kitchen'
  | 'wardrobes-storage'
  | 'ceilings-panelling'
  | 'flooring-painting'
  | 'electrical-lighting'

export type RateItem = {
  id: string
  category: RateCategoryId
  label: string
  price: number
  /** Display suffix for the planning unit, e.g. "/Running ft", "/Sq.ft", "/Point". */
  unit?: string
  /** Short card caption — factual, planning-level guidance. */
  note: string
  image: string
  alt: string
}

export type RateCategory = {
  id: RateCategoryId
  name: string
  eyebrow: string
  items: RateItem[]
}

export const RATE_CATEGORIES: RateCategory[] = [
  {
    id: 'modular-kitchen',
    name: 'Modular Kitchen',
    eyebrow: 'Modular kitchen',
    items: [
      {
        id: 'l-shape-kitchen',
        category: 'modular-kitchen',
        label: 'L-Shape Kitchen',
        price: 2100,
        unit: '/Running ft',
        note: 'Base cabinets, counter and overheads along an L layout',
        image: '/jds/photos/jacob-kitchen.jpg',
        alt: 'L-shape modular kitchen with base and overhead cabinets',
      },
      {
        id: 'parallel-kitchen',
        category: 'modular-kitchen',
        label: 'Parallel Kitchen',
        price: 2200,
        unit: '/Running ft',
        note: 'Two parallel counters with separate sink and hob zones',
        image: '/jds/photos/after-kitchen.jpg',
        alt: 'Parallel modular kitchen with two facing counters',
      },
      {
        id: 'straight-kitchen',
        category: 'modular-kitchen',
        label: 'Straight Kitchen',
        price: 2000,
        unit: '/Running ft',
        note: 'Single-wall kitchen for compact homes and utility corners',
        image: '/jds/photos/pressed-kitchen-shutter-1.jpg',
        alt: 'Straight-line modular kitchen with laminate shutters',
      },
      {
        id: 'island-kitchen',
        category: 'modular-kitchen',
        label: 'Island Kitchen',
        price: 2600,
        unit: '/Running ft',
        note: 'Island counter with breakfast seating and extra storage',
        image: '/jds/photos/jacob-kitchen.jpg',
        alt: 'Island modular kitchen with breakfast counter',
      },
      {
        id: 'tall-unit',
        category: 'modular-kitchen',
        label: 'Tall Unit',
        price: 1750,
        unit: '/Sq.ft',
        note: 'Full-height pantry or appliance tower with pull-out storage',
        image: '/jds/photos/tall-pantry-panel-set-1.jpg',
        alt: 'Full-height kitchen pantry and appliance tower',
      },
    ],
  },
  {
    id: 'wardrobes-storage',
    name: 'Wardrobes & Storage',
    eyebrow: 'Wardrobes & storage',
    items: [
      {
        id: 'hinged-wardrobe',
        category: 'wardrobes-storage',
        label: 'Hinged Wardrobe',
        price: 1650,
        unit: '/Sq.ft',
        note: 'Hinged shutters with loft, shelves and standard hardware',
        image: '/jds/photos/jacob-wardrobe.jpg',
        alt: 'Hinged bedroom wardrobe with loft storage',
      },
      {
        id: 'sliding-wardrobe',
        category: 'wardrobes-storage',
        label: 'Sliding Wardrobe',
        price: 1850,
        unit: '/Sq.ft',
        note: 'Sliding doors with soft-close tracks for tighter rooms',
        image: '/jds/photos/pressed-wardrobe-shutter-1.jpg',
        alt: 'Sliding door wardrobe with finish options',
      },
      {
        id: 'walk-in-wardrobe',
        category: 'wardrobes-storage',
        label: 'Walk-in Wardrobe',
        price: 1950,
        unit: '/Sq.ft',
        note: 'Open wardrobe system with shelving, drawers and dressing space',
        image: '/jds/photos/hinge-bored-wardrobe-side-1.jpg',
        alt: 'Walk-in wardrobe system with open shelving',
      },
      {
        id: 'loft-storage',
        category: 'wardrobes-storage',
        label: 'Loft Storage',
        price: 1250,
        unit: '/Sq.ft',
        note: 'Overhead loft units for seasonal and suitcase storage',
        image: '/jds/photos/wardrobe-loft-panel-1.jpg',
        alt: 'Overhead loft storage above a bedroom wardrobe',
      },
      {
        id: 'tv-unit',
        category: 'wardrobes-storage',
        label: 'TV Unit',
        price: 1800,
        unit: '/Sq.ft',
        note: 'Wall-mounted TV unit with drawers and display shelving',
        image: '/jds/photos/jacob-living-room.jpg',
        alt: 'Wall-mounted TV unit in a living room',
      },
    ],
  },
  {
    id: 'ceilings-panelling',
    name: 'Ceilings & Panelling',
    eyebrow: 'Ceilings & panelling',
    items: [
      {
        id: 'false-ceiling',
        category: 'ceilings-panelling',
        label: 'False Ceiling',
        price: 95,
        unit: '/Sq.ft',
        note: 'Gypsum or POP ceiling with cove provision for lighting',
        image: '/jds/photos/jacob-living-room.jpg',
        alt: 'False ceiling with cove lighting in a living room',
      },
      {
        id: 'fluted-panelling',
        category: 'ceilings-panelling',
        label: 'Fluted Panelling',
        price: 1250,
        unit: '/Sq.ft',
        note: 'Fluted wall feature with backing, trim and finish',
        image: '/jds/photos/fluted-feature-panel-1.jpg',
        alt: 'Fluted wall panelling feature in a living area',
      },
      {
        id: 'pooja-unit',
        category: 'ceilings-panelling',
        label: 'Pooja Unit',
        price: 38000,
        unit: '/Unit',
        note: 'Pooja mandir unit with carved detail and storage',
        image: '/jds/photos/pooja-mandir-panel-kit-1.jpg',
        alt: 'Carved pooja mandir unit for a home',
      },
    ],
  },
  {
    id: 'flooring-painting',
    name: 'Flooring & Painting',
    eyebrow: 'Flooring & painting',
    items: [
      {
        id: 'vitrified-tiling',
        category: 'flooring-painting',
        label: 'Vitrified Tiling',
        price: 135,
        unit: '/Sq.ft',
        note: 'Vitrified tile laying with skirting and standard grouting',
        image: '/jds/photos/jacob-bathroom.jpg',
        alt: 'Finished vitrified tile flooring in a home',
      },
      {
        id: 'interior-painting',
        category: 'flooring-painting',
        label: 'Interior Painting',
        price: 38,
        unit: '/Sq.ft',
        note: 'Putty, primer and two coats of interior emulsion',
        image: '/jds/photos/jacob-bedroom.jpg',
        alt: 'Freshly painted bedroom walls',
      },
      {
        id: 'wallpaper',
        category: 'flooring-painting',
        label: 'Wallpaper',
        price: 85,
        unit: '/Sq.ft',
        note: 'Wallpaper supply and pasting for feature walls',
        image: '/jds/photos/wall-panelling-kit-1.jpg',
        alt: 'Feature wall with wallpaper finish',
      },
    ],
  },
  {
    id: 'electrical-lighting',
    name: 'Electrical & Lighting',
    eyebrow: 'Electrical & lighting',
    items: [
      {
        id: 'electrical-point',
        category: 'electrical-lighting',
        label: 'Electrical Point',
        price: 850,
        unit: '/Point',
        note: 'Concealed wiring point with modular switch box',
        image: '/jds/photos/hero-showroom.jpg',
        alt: 'Modular switch and electrical point detail',
      },
      {
        id: 'profile-light',
        category: 'electrical-lighting',
        label: 'Profile Light',
        price: 650,
        unit: '/Running ft',
        note: 'Aluminium profile light with warm-white LED strip',
        image: '/jds/photos/jacob-living-room.jpg',
        alt: 'Profile lighting along a ceiling cove',
      },
      {
        id: 'smart-switch-point',
        category: 'electrical-lighting',
        label: 'Smart Switch Point',
        price: 2400,
        unit: '/Point',
        note: 'Smart switch module with app and voice control',
        image: '/jds/photos/hero-office.jpg',
        alt: 'Smart switch point on a finished wall',
      },
    ],
  },
]

export const RATE_ITEMS: RateItem[] = RATE_CATEGORIES.flatMap((category) => category.items)

export const RATE_FOOTNOTE =
  '*Indicative rates for planning only, GST extra. Final quote confirmed after site measurement and lookbook approval.'

export function rateAmount(item: Pick<RateItem, 'price'>): string {
  return `₹${new Intl.NumberFormat('en-IN').format(item.price)}`
}

export function formatRate(item: Pick<RateItem, 'price' | 'unit'>): string {
  return `${rateAmount(item)}${item.unit ? ` ${item.unit}` : ''}`
}

export function rateItemById(id: string): RateItem | undefined {
  return RATE_ITEMS.find((item) => item.id === id)
}

/** Compact text lines used by llms.txt, JSON-LD and quote descriptions. */
export function rateSummaryLines(): string[] {
  return RATE_CATEGORIES.flatMap((category) => [
    `${category.name}:`,
    ...category.items.map((item) => `- ${item.label}: ${formatRate(item)}`),
  ])
}
