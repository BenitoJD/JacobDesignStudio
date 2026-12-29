import { lexicalDoc } from './lexical'

/* ------------------------------------------------------------------ */
/* Packages (D'LIFE-style turnkey interior packages)                   */
/* ------------------------------------------------------------------ */

type SeedItem = {
  name: string
  qty?: string
  inclusionType?: 'included' | 'optional' | 'upgrade'
  brand?: string
  warrantyNote?: string
  allowRemove?: boolean
  removalCredit?: number
  addOnPrice?: number
}

const inc = (name: string, qty: string, removalCredit: number, extra: Partial<SeedItem> = {}): SeedItem => ({
  name,
  qty,
  inclusionType: 'included',
  allowRemove: true,
  removalCredit,
  ...extra,
})
const locked = (name: string, qty: string, extra: Partial<SeedItem> = {}): SeedItem => ({
  name,
  qty,
  inclusionType: 'included',
  allowRemove: false,
  ...extra,
})
const opt = (name: string, qty: string, addOnPrice: number): SeedItem => ({
  name,
  qty,
  inclusionType: 'optional',
  addOnPrice,
})

const PACKAGE_FOOTNOTES = [
  { mark: '*', text: 'Indicative starting rate per sq.ft of built-up area for a turnkey interior; GST extra. Final quote confirmed after site measurement and lookbook approval.' },
  { mark: '*', text: 'Civil work, loose furniture, appliances, curtains and painting are quoted separately unless included in your package.' },
  { mark: '*', text: 'Rates vary with home size, site condition, finish selection and scope; your itemised quote lists every inclusion and exclusion.' },
]

const LOOKBOOK_ROOM = {
  name: 'Design & Lookbook',
  anchor: 'design-lookbook',
  items: [
    locked('Site visit, measurement & requirement study', 'Included'),
    locked('Personalised Design Lookbook with 3D renders of your rooms', 'Included'),
    locked('Material, colour & finish board', 'Included'),
    locked('Design revisions before approval', '2 rounds included'),
  ],
}

export const PACKAGES = [
  {
    title: 'Essential Interiors',
    slug: 'essential-interiors',
    eyebrow: 'Smart start',
    bhk: '1–2 BHK',
    badge: '',
    people: 'Ideal for first homes and compact 1–2 BHK apartments',
    tagline: 'Everything essential, designed and delivered',
    originalPrice: 1499,
    offerPrice: 1499,
    sortOrder: 1,
    isFeatured: true,
    description:
      'A complete, thoughtfully planned interior for your 1–2 BHK — modular kitchen, wardrobes, living room storage, false ceiling and electrical planning in clean, durable finishes. We start with your personalised Design Lookbook so you can see every room before we build.',
    highlights: [
      'Modular kitchen with laminate shutters and soft-close hardware',
      'Hinged wardrobes with loft storage in every bedroom',
      'Living room TV unit and basic false ceiling',
      'Electrical point planning with branded switches',
      '3D Design Lookbook and 5-year workmanship warranty',
    ],
    customisationNote:
      'Swap any item in your lookbook or add a room and we rebuild the quote item by item. The starting rate is per sq.ft of built-up area; civil work, appliances and GST are extra.',
    footnotes: PACKAGE_FOOTNOTES,
    rooms: [
      LOOKBOOK_ROOM,
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        items: [
          inc('Modular kitchen cabinets in laminate finish', 'Per running ft', 110),
          inc('Soft-close hinges & telescopic drawer channels', 'Per kitchen', 35),
          locked('Countertop layout & backsplash planning', 'Included'),
          opt('Acrylic or membrane shutter upgrade', 'Per running ft', 95),
          opt('Tall unit / pantry pull-out', 'Per unit', 45),
        ],
      },
      {
        name: 'Wardrobes & Storage',
        anchor: 'wardrobes-storage',
        items: [
          inc('Hinged wardrobe with loft storage', 'Per bedroom', 130),
          locked('Internal shelving, hanging rods & drawers', 'Included'),
          opt('Sliding wardrobe upgrade', 'Per bedroom', 110),
          opt('Dressing unit with mirror', 'Per unit', 40),
        ],
      },
      {
        name: 'Living Room',
        anchor: 'living-room',
        items: [
          inc('Wall-mounted TV unit with storage', 'Per home', 55),
          inc('Basic false ceiling in living room', 'Per home', 40),
          opt('Fluted wall panelling or accent wall', 'Per sq.ft', 12),
          opt('Foyer console & mirror unit', 'Per unit', 28),
        ],
      },
      {
        name: 'Electrical & Finishing',
        anchor: 'electrical-finishing',
        items: [
          inc('Electrical point planning & switches', 'Per home', 45),
          locked('Standard laminate & PU finish options', 'Included'),
          inc('Final styling & handover clean-up', 'Per home', 20),
        ],
      },
    ],
  },
  {
    title: 'Premium Interiors',
    slug: 'premium-interiors',
    eyebrow: 'Most popular',
    bhk: '2–3 BHK',
    badge: 'Most popular',
    people: 'Ideal for 2–3 BHK family homes',
    tagline: 'Premium finishes, full-home comfort',
    originalPrice: 2499,
    offerPrice: 2499,
    sortOrder: 2,
    isFeatured: true,
    description:
      'Our most-loved package for 2–3 BHK homes: a premium modular kitchen, acrylic or membrane wardrobes, designer false ceiling with profile lighting, complete electrical work, premium hardware and a detailed Design Lookbook with a VR walkthrough.',
    highlights: [
      'Premium modular kitchen with acrylic or membrane shutters',
      'Acrylic, membrane or veneer wardrobes with premium hardware',
      'Designer false ceiling with profile lighting in living & dining',
      'Complete electrical work with branded switches and sockets',
      'Detailed 3D Design Lookbook and VR walkthrough',
      'Dedicated project manager and 5-year warranty',
    ],
    customisationNote:
      'Upgrade selected rooms to Luxe finishes (imported laminates, PU lacquer, smart lighting) without changing the whole package. The starting rate is per sq.ft of built-up area; GST and civil work are extra.',
    footnotes: PACKAGE_FOOTNOTES,
    rooms: [
      {
        name: 'Design & Lookbook',
        anchor: 'design-lookbook',
        items: [
          locked('Site visit, measurement & requirement study', 'Included'),
          locked('Personalised Design Lookbook with 3D renders of every room', 'Included'),
          locked('VR walkthrough of your approved design', 'Included'),
          locked('Material, colour & finish board with curated samples', 'Included'),
          locked('Design revisions before approval', '3 rounds included'),
        ],
      },
      {
        name: 'Modular Kitchen',
        anchor: 'modular-kitchen',
        items: [
          inc('Premium modular kitchen with acrylic / membrane shutters', 'Per running ft', 160),
          inc('Premium soft-close hardware & tandem drawer units', 'Per kitchen', 60),
          inc('Under-sink & overhead cabinet organisers', 'Per kitchen', 25),
          locked('Countertop, backsplash & chimney planning', 'Included'),
          opt('Tall unit with built-in appliance housing', 'Per unit', 55),
        ],
      },
      {
        name: 'Wardrobes & Storage',
        anchor: 'wardrobes-storage',
        items: [
          inc('Wardrobes in acrylic, membrane or veneer finish', 'Per bedroom', 150),
          locked('Internal drawers, pull-out trays, hanging rods & loft', 'Included'),
          opt('Walk-in wardrobe conversion', 'Per bedroom', 130),
          opt('Sliding wardrobe with soft-close track', 'Per bedroom', 90),
        ],
      },
      {
        name: 'Living & Dining',
        anchor: 'living-dining',
        items: [
          inc('Designer TV unit with fluted panelling & storage', 'Per home', 85),
          inc('Crockery unit with glass-front display', 'Per home', 60),
          opt('Pooja mandir unit', 'Per unit', 38),
          opt('Dining bench & console storage', 'Per unit', 32),
        ],
      },
      {
        name: 'False Ceiling & Lighting',
        anchor: 'false-ceiling-lighting',
        items: [
          inc('Designer false ceiling in living & dining', 'Per home', 75),
          inc('Profile lighting in living room & cove lighting in bedrooms', 'Per home', 55),
          opt('Smart lighting scenes & dimmers', 'Per home', 45),
        ],
      },
      {
        name: 'Electrical & Plumbing',
        anchor: 'electrical-plumbing',
        items: [
          inc('Complete electrical work with branded switches and sockets', 'Per home', 70),
          locked('Module-wise point planning for every room', 'Included'),
          inc('Basic plumbing fittings & kitchen sink installation', 'Per home', 30),
          opt('Smart switch upgrade', 'Per home', 40),
        ],
      },
      {
        name: 'Site Execution & Handover',
        anchor: 'site-execution-handover',
        items: [
          locked('Dedicated project manager & scheduled site supervision', 'Included'),
          locked('Quality checks at carpentry, finishing & installation stages', 'Included'),
          inc('Final styling, deep clean & handover walkthrough', 'Per home', 25),
          locked('5-year warranty on modular woodwork', 'Included'),
        ],
      },
    ],
  },
  {
    title: 'Luxe Interiors',
    slug: 'luxe-interiors',
    eyebrow: 'Signature luxury',
    bhk: '3–4 BHK & villas',
    badge: 'Signature',
    people: 'Ideal for villas, 3–4 BHK homes and premium renovations',
    tagline: 'Imported finishes, smart living, crafted details',
    originalPrice: 4999,
    offerPrice: 4999,
    sortOrder: 3,
    isFeatured: true,
    description:
      'A bespoke, design-led interior for villas and large homes: Italian modular kitchen, walk-in wardrobes, integrated smart-home features, imported materials and finishes, a dedicated project manager, VR walkthrough and post-handover support.',
    highlights: [
      'Italian modular kitchen with premium appliances planning',
      'Walk-in wardrobes with dressing areas',
      'Smart-home integration for lighting, curtains & climate',
      'Premium imported materials, veneers & PU lacquer finishes',
      'Dedicated project manager and VR walkthrough',
      '10-year warranty and post-handover support',
    ],
    customisationNote:
      'Luxe is fully customisable: your lookbook defines every finish, light fitting and piece of storage. The starting rate is per sq.ft of built-up area; site-specific civil changes and imported fittings are quoted after the design freeze.',
    footnotes: PACKAGE_FOOTNOTES,
    rooms: [
      {
        name: 'Design & Lookbook',
        anchor: 'design-lookbook',
        items: [
          locked('Detailed site study, structural & services check', 'Included'),
          locked('Fully customised Design Lookbook with photoreal 3D renders', 'Included'),
          locked('VR walkthrough & material library session', 'Included'),
          locked('Unlimited design consultations before approval', 'Included'),
          opt('Architectural 3D walkthrough film', 'Per home', 80),
        ],
      },
      {
        name: 'Italian Modular Kitchen',
        anchor: 'modular-kitchen',
        items: [
          inc('Italian modular kitchen with handle-less acrylic / lacquered glass shutters', 'Per running ft', 240),
          inc('Imported soft-close hardware, lift-ups & internal lighting', 'Per kitchen', 95),
          inc('Quartz / engineered stone countertop & stone backsplash', 'Per running ft', 80),
          locked('Appliance planning for oven, hob, dishwasher & chimney', 'Included'),
          opt('Tall pantry with motorised pull-outs', 'Per unit', 70),
        ],
      },
      {
        name: 'Wardrobes & Walk-in Dressing',
        anchor: 'wardrobes-storage',
        items: [
          inc('Walk-in wardrobes with island & dressing area', 'Per bedroom', 260),
          inc('Veneer / PU lacquer / tinted glass wardrobe finishes', 'Per bedroom', 140),
          locked('LED profile lighting, soft-close hardware & internal organisers', 'Included'),
          opt('Motorised shutter / lift system', 'Per wardrobe', 85),
        ],
      },
      {
        name: 'Living, Dining & Feature Rooms',
        anchor: 'living-dining',
        items: [
          inc('Designer TV wall with fluted veneer / stone & lighting', 'Per home', 150),
          inc('Statement crockery & bar unit with glass display', 'Per home', 95),
          inc('Carved pooja mandir unit', 'Per unit', 65),
          inc('False ceiling with cove, profile & designer pendant lighting', 'Per home', 120),
          opt('Home theatre / acoustic panelling', 'Per room', 110),
        ],
      },
      {
        name: 'Smart Home & Electricals',
        anchor: 'smart-home',
        items: [
          inc('Smart lighting scenes, motorised curtains & smart switches', 'Per home', 150),
          inc('Complete electrical & low-voltage planning', 'Per home', 85),
          inc('Smart video door phone & security-ready wiring', 'Per home', 55),
          opt('HVAC / climate control integration', 'Per home', 90),
        ],
      },
      {
        name: 'Finishes, Execution & Aftercare',
        anchor: 'execution-aftercare',
        items: [
          locked('Dedicated project manager & weekly site reviews', 'Included'),
          locked('Stage-wise quality audits & snag list closure', 'Included'),
          inc('Imported wall finishes, wallpapers & designer accents', 'Per home', 90),
          locked('10-year warranty on modular woodwork', 'Included'),
          locked('Post-handover support & annual maintenance check-in', 'Included'),
        ],
      },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Product catalog (rooms → types → models), D'LIFE-style room browse  */
/* ------------------------------------------------------------------ */

export const ROOMS = [
  {
    name: 'Kitchen',
    slug: 'kitchen',
    tagline: 'Modular kitchens planned around how you cook, store and host.',
    description:
      'From compact straight kitchens to islands with breakfast counters, we plan every cabinet, drawer and appliance around your daily cooking. Choose shutters, countertops and storage that suit your family and your space.',
    sortOrder: 1,
  },
  {
    name: 'Bedroom',
    slug: 'bedroom',
    tagline: 'Wardrobes, beds and storage that make every inch count.',
    description:
      'Hinged, sliding and walk-in wardrobes, hydraulic storage beds and headboard panelling designed to keep your bedroom calm, organised and easy to live in.',
    sortOrder: 2,
  },
  {
    name: 'Living Room',
    slug: 'living-room',
    tagline: 'TV walls, seating and foyers that set the tone for your home.',
    description:
      'Living rooms are where your home makes its first impression. We design TV units, sofa layouts, foyer consoles and partition screens that balance comfort, storage and style.',
    sortOrder: 3,
  },
  {
    name: 'Dining Room',
    slug: 'dining-room',
    tagline: 'Dining storage, counters and crockery units for a welcoming table.',
    description:
      'Crockery units, dining sets, sideboards and bar cabinets that make hosting effortless — planned around your table size, family size and the way you serve and store.',
    sortOrder: 4,
  },
  {
    name: 'Decorative Units',
    slug: 'decorative-units',
    tagline: 'Pooja units, ceilings and wall features that finish a room.',
    description:
      'The details that make a room feel complete: carved pooja mandirs, cove and tray false ceilings, fluted wall panelling and study tables built to fit.',
    sortOrder: 5,
  },
  {
    name: 'Kids Room',
    slug: 'kids-room',
    tagline: 'Playful, safe and clutter-free rooms that grow with your child.',
    description:
      'Kids bedrooms, study desks, loft and bunk beds and clever toy storage designed with rounded edges, child-safe finishes and room to play, learn and grow.',
    sortOrder: 6,
  },
]

export const TYPES: { name: string; slug: string; room: string; tagline: string }[] = [
  // Kitchen
  { name: 'L-Shape Kitchen', slug: 'l-shape-kitchen', room: 'kitchen', tagline: 'Two walls, a corner work zone and efficient storage' },
  { name: 'Parallel Kitchen', slug: 'parallel-kitchen', room: 'kitchen', tagline: 'Cook on one wall, prep and store on the other' },
  { name: 'Straight-Line Kitchen', slug: 'straight-kitchen', room: 'kitchen', tagline: 'A single-wall layout for compact homes' },
  { name: 'Island & Breakfast Counter', slug: 'island-kitchen', room: 'kitchen', tagline: 'An open kitchen with a social island and seating' },

  // Bedroom
  { name: 'Hinged Wardrobe', slug: 'hinged-wardrobe', room: 'bedroom', tagline: 'Classic hinged shutters with full-height storage and loft' },
  { name: 'Sliding Wardrobe', slug: 'sliding-wardrobe', room: 'bedroom', tagline: 'Space-saving sliding doors with mirror and internal drawers' },
  { name: 'Walk-In Wardrobe', slug: 'walk-in-wardrobe', room: 'bedroom', tagline: 'A dedicated dressing room with zones for every outfit' },
  { name: 'Bed with Storage', slug: 'bed-storage', room: 'bedroom', tagline: 'Hydraulic-storage beds with upholstered headboards' },

  // Living Room
  { name: 'TV Units', slug: 'tv-units', room: 'living-room', tagline: 'Wall-mounted consoles with display and hidden storage' },
  { name: 'Sofa Sets', slug: 'sofa-sets', room: 'living-room', tagline: 'Made-to-fit sofas and lounge seating for your room' },
  { name: 'Foyer Console', slug: 'foyer-console', room: 'living-room', tagline: 'A practical, welcoming entryway with mirror and seating' },
  { name: 'Partition Screens', slug: 'partition-screens', room: 'living-room', tagline: 'Jaali and fluted partitions that divide space without closing it' },

  // Dining Room
  { name: 'Crockery Units', slug: 'crockery-units', room: 'dining-room', tagline: 'Glass-front display and closed storage for your serveware' },
  { name: 'Dining Sets', slug: 'dining-sets', room: 'dining-room', tagline: 'Tables and seating sized for your family and gatherings' },
  { name: 'Bar & Sideboard', slug: 'bar-sideboard', room: 'dining-room', tagline: 'A statement bar cabinet and sideboard for hosting' },
  { name: 'Dining Storage', slug: 'dining-storage', room: 'dining-room', tagline: 'Benches and consoles that hide everyday clutter' },

  // Decorative Units
  { name: 'Pooja Units', slug: 'pooja-units', room: 'decorative-units', tagline: 'Carved mandirs with brass detailing and silent-close drawers' },
  { name: 'False Ceilings', slug: 'false-ceilings', room: 'decorative-units', tagline: 'Cove, tray and profile-lit ceilings that transform a room' },
  { name: 'Wall Panelling', slug: 'wall-panelling', room: 'decorative-units', tagline: 'Fluted, beaded and laminates panels for feature walls' },
  { name: 'Study Tables', slug: 'study-tables', room: 'decorative-units', tagline: 'Work-from-home desks with cable management and shelves' },

  // Kids Room
  { name: 'Kids Bedroom', slug: 'kids-bedroom', room: 'kids-room', tagline: 'A complete play-and-sleep room in safe, cheerful finishes' },
  { name: 'Study Desk', slug: 'study-desk', room: 'kids-room', tagline: 'Height-friendly desks that grow with your child' },
  { name: 'Loft & Bunk Beds', slug: 'loft-bunk', room: 'kids-room', tagline: 'Loft beds with bunk, ladder and built-in storage' },
  { name: 'Toy Storage', slug: 'toy-storage', room: 'kids-room', tagline: 'Low, accessible units and a cosy reading nook' },
]

export const PRODUCTS: {
  name: string
  slug: string
  type: string
  shortDescription: string
  description: string
  materials: string[]
  finishes: string[]
  specs: { label: string; value: string }[]
  startingPrice: number | null
  leadTimeDays: number
  warranty: string
  isFeatured?: boolean
}[] = [
  // ---------------- Kitchen ----------------
  {
    name: 'L-Shape Modular Kitchen',
    slug: 'l-shape-modular-kitchen',
    type: 'l-shape-kitchen',
    shortDescription: 'A corner kitchen that makes the most of two walls, with smart storage in every cabinet.',
    description:
      'Our most popular layout for Indian homes: cooking on one leg, prep and storage on the other, with a clear work triangle. We plan the tall units, drawers, corner carousels and lighting around your appliances and cooking style.',
    materials: ['BWP marine plywood', 'HDHMR', 'Quartz countertop'],
    finishes: ['Acrylic', 'Matte laminate', 'PU lacquer', 'High-gloss membrane'],
    specs: [
      { label: 'Typical size', value: '8–10 ft × 6–8 ft' },
      { label: 'Hardware', value: 'Soft-close hinges, tandem drawers' },
      { label: 'Delivery', value: '25–30 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 210000,
    leadTimeDays: 28,
    warranty: '10-year warranty on modular woodwork',
    isFeatured: true,
  },
  {
    name: 'Parallel Modular Kitchen',
    slug: 'parallel-modular-kitchen',
    type: 'parallel-kitchen',
    shortDescription: 'Two parallel counters with dedicated cooking and preparation zones.',
    description:
      'A galley kitchen that keeps everything within arm’s reach: hob and chimney on one side, sink, chopping and plating on the other. Ideal for long, narrow kitchens and open-plan apartments.',
    materials: ['BWP plywood', 'HDHMR', 'Granite or quartz countertop'],
    finishes: ['Acrylic', 'Laminate', 'Membrane', 'Veneer'],
    specs: [
      { label: 'Typical size', value: '8–11 ft × 7–8 ft' },
      { label: 'Hardware', value: 'Soft-close, lift-up units' },
      { label: 'Delivery', value: '25–30 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 225000,
    leadTimeDays: 28,
    warranty: '10-year warranty on modular woodwork',
  },
  {
    name: 'Straight-Line Modular Kitchen',
    slug: 'straight-line-modular-kitchen',
    type: 'straight-kitchen',
    shortDescription: 'A single-wall kitchen with full-height storage and a tidy, clutter-free counter.',
    description:
      'Perfect for compact apartments and studio homes, a straight-line kitchen packs base units, wall cabinets and tall storage into one wall without making the room feel cramped. Add an island or a breakfast ledge later if space allows.',
    materials: ['BWP plywood', 'HDHMR', 'Granite countertop'],
    finishes: ['Laminate', 'Acrylic', 'Membrane'],
    specs: [
      { label: 'Typical size', value: '6–9 ft run' },
      { label: 'Hardware', value: 'Soft-close hinges, wire baskets' },
      { label: 'Delivery', value: '20–25 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 165000,
    leadTimeDays: 24,
    warranty: '10-year warranty on modular woodwork',
  },
  {
    name: 'Island Kitchen with Breakfast Counter',
    slug: 'island-kitchen-breakfast-counter',
    type: 'island-kitchen',
    shortDescription: 'An open kitchen with a sociable island and a built-in breakfast counter.',
    description:
      'Designed for open-plan living and hosting: a central island with prep space, storage and seating for two or three. We integrate the sink, hob and power points so the island works as hard as you do.',
    materials: ['BWP plywood', 'Quartz surface', 'Toughened glass'],
    finishes: ['Lacquered glass', 'Acrylic', 'PU lacquer', 'Veneer'],
    specs: [
      { label: 'Island size', value: '5–7 ft × 2.5–3 ft' },
      { label: 'Seating', value: '2–4 stools or chairs' },
      { label: 'Delivery', value: '30–35 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 295000,
    leadTimeDays: 32,
    warranty: '10-year warranty on modular woodwork',
    isFeatured: true,
  },

  // ---------------- Bedroom ----------------
  {
    name: 'Hinged Wardrobe with Loft',
    slug: 'hinged-wardrobe-with-loft',
    type: 'hinged-wardrobe',
    shortDescription: 'Tall hinged wardrobes with full-height shutters and a loft for seasonal storage.',
    description:
      'The classic bedroom wardrobe: hinged shutters that open fully, a loft that stores suitcases and winter bedding, and an interior planned around hanging, folding and accessories. Choose mirror shutters, drawer inners and soft-close hinges.',
    materials: ['BWP plywood', 'HDHMR', 'MDF'],
    finishes: ['Acrylic', 'Membrane', 'Matte laminate', 'Veneer'],
    specs: [
      { label: 'Typical size', value: '6–8 ft wide × 7–8 ft high' },
      { label: 'Interior', value: 'Shelves, hang rods, drawers' },
      { label: 'Delivery', value: '20–25 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 78000,
    leadTimeDays: 24,
    warranty: '10-year warranty on modular woodwork',
    isFeatured: true,
  },
  {
    name: 'Sliding Door Wardrobe',
    slug: 'sliding-door-wardrobe',
    type: 'sliding-wardrobe',
    shortDescription: 'Slim sliding wardrobes that save floor space and keep the bedroom uncluttered.',
    description:
      'When door swing space is tight, sliding wardrobes give you the same storage without the clearance. We build two- and three-track doors with soft-close sliders, full-length mirrors and interiors tailored to your clothes and accessories.',
    materials: ['BWP plywood', 'HDHMR', 'Aluminium track'],
    finishes: ['Acrylic', 'Laminate', 'Fabric laminate', 'Tinted glass'],
    specs: [
      { label: 'Typical size', value: '6–10 ft wide × 7–8 ft high' },
      { label: 'Doors', value: '2 or 3 sliding tracks' },
      { label: 'Delivery', value: '22–28 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 92000,
    leadTimeDays: 26,
    warranty: '10-year warranty on modular woodwork',
  },
  {
    name: 'Walk-In Wardrobe System',
    slug: 'walk-in-wardrobe-system',
    type: 'walk-in-wardrobe',
    shortDescription: 'A dedicated dressing room with hanging zones, drawers, island and mirror.',
    description:
      'For master bedrooms with space to spare, a walk-in wardrobe turns storage into a ritual. We plan open shelving, glass-front cabinets, a vanity or island, and lighting that makes every shelf easy to see.',
    materials: ['BWP plywood', 'Tinted glass', 'Veneer', 'LED profiles'],
    finishes: ['Veneer', 'PU lacquer', 'Tinted glass', 'Lacquered glass'],
    specs: [
      { label: 'Typical size', value: '8–10 ft × 6–8 ft room' },
      { label: 'Zones', value: 'Hanging, fold, accessories, dresser' },
      { label: 'Delivery', value: '30–35 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 145000,
    leadTimeDays: 32,
    warranty: '10-year warranty on modular woodwork',
  },
  {
    name: 'Hydraulic Bed with Storage & Headboard',
    slug: 'hydraulic-bed-with-storage',
    type: 'bed-storage',
    shortDescription: 'A lift-up storage bed with an upholstered headboard and space-saving drawers.',
    description:
      'A full-width hydraulic storage bed that lifts effortlessly to hold suitcases, bedding and out-of-season clothes. Choose a fabric or leatherette headboard, side drawers and bedside tables to match your bedroom.',
    materials: ['BWP plywood', 'Engineered wood', 'Foam & fabric upholstery'],
    finishes: ['Fabric', 'Leatherette', 'Laminate', 'PU finish'],
    specs: [
      { label: 'Sizes', value: 'Queen / King (5×6.5, 6×6.5 ft)' },
      { label: 'Lift', value: 'Hydraulic gas-lift mechanism' },
      { label: 'Delivery', value: '15–20 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 68000,
    leadTimeDays: 18,
    warranty: '5-year warranty on mechanism & woodwork',
  },

  // ---------------- Living Room ----------------
  {
    name: 'Wall-Mounted TV Unit',
    slug: 'wall-mounted-tv-unit',
    type: 'tv-units',
    shortDescription: 'A floating TV console with display shelves and hidden cable management.',
    description:
      'Slim, wall-mounted media units designed around your TV size and living room wall. Mix fluted panels, backlit niches and closed drawers to hide remotes, routers and everyday clutter.',
    materials: ['BWP plywood', 'HDHMR', 'Veneer', 'LED profile lighting'],
    finishes: ['Laminate', 'Veneer', 'Acrylic', 'PU lacquer'],
    specs: [
      { label: 'Wall width', value: '5–9 ft' },
      { label: 'Storage', value: 'Open shelves + closed drawers' },
      { label: 'Delivery', value: '15–20 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 52000,
    leadTimeDays: 18,
    warranty: '10-year warranty on modular woodwork',
    isFeatured: true,
  },
  {
    name: 'L-Shape Lounge Sofa',
    slug: 'l-shape-lounge-sofa',
    type: 'sofa-sets',
    shortDescription: 'A made-to-fit L-shape sofa with deep cushions and a lounger.',
    description:
      'Built to fit your living room exactly, with a chaise on the side of your choice, high-density foam and durable upholstery. Choose a fabric, leatherette or performance weave that suits your family.',
    materials: ['Kiln-dried hardwood frame', 'High-density foam', 'Premium upholstery'],
    finishes: ['Cotton blend', 'Chenille', 'Leatherette', 'Performance fabric'],
    specs: [
      { label: 'Seating', value: '5–6 seater with chaise' },
      { label: 'Filling', value: '32/40 density foam + fibre' },
      { label: 'Delivery', value: '20–25 working days' },
      { label: 'Warranty', value: '5-year frame warranty' },
    ],
    startingPrice: 74000,
    leadTimeDays: 22,
    warranty: '5-year warranty on frame',
  },
  {
    name: 'Foyer Console & Mirror Unit',
    slug: 'foyer-console-mirror-unit',
    type: 'foyer-console',
    shortDescription: 'A compact entryway unit with drawer storage, mirror and a place for keys.',
    description:
      'First impressions matter. This entryway console pairs a full-length mirror with a slim drawer unit, a seat or shoe rack and a tray for keys and masks — all sized to your foyer wall.',
    materials: ['BWP plywood', 'HDHMR', 'Beveled mirror'],
    finishes: ['Fluted laminate', 'Acrylic', 'Veneer'],
    specs: [
      { label: 'Typical size', value: '3–4 ft wide' },
      { label: 'Features', value: 'Mirror, drawers, shoe rack' },
      { label: 'Delivery', value: '12–18 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 28000,
    leadTimeDays: 16,
    warranty: '5-year warranty on woodwork',
  },
  {
    name: 'Jaali Partition Screen',
    slug: 'jaali-partition-screen',
    type: 'partition-screens',
    shortDescription: 'A decorative partition that separates the living and dining zones gently.',
    description:
      'Precision-cut jaali and fluted screens that define spaces — between living and dining, foyer and lounge, or pooja and living — while letting light and air flow through. Finished in laminate, veneer or PU paint.',
    materials: ['MDF / HDHMR', 'Veneer', 'Metal frame'],
    finishes: ['PU paint', 'Veneer', 'Laminate', 'Metallic finish'],
    specs: [
      { label: 'Typical size', value: '4–8 ft wide × 7–10 ft high' },
      { label: 'Patterns', value: 'Jaali, fluted, geometric' },
      { label: 'Delivery', value: '15–20 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 34000,
    leadTimeDays: 18,
    warranty: '5-year warranty on woodwork',
  },

  // ---------------- Dining Room ----------------
  {
    name: 'Glass-Front Crockery Unit',
    slug: 'glass-front-crockery-unit',
    type: 'crockery-units',
    shortDescription: 'A display crockery cabinet with glass shutters, lighting and drawer storage.',
    description:
      'Show off your best dinnerware behind fluted or clear glass and store everyday dishes in closed drawers below. Internal LED lighting, adjustable shelves and soft-close hinges make it a pleasure to use.',
    materials: ['BWP plywood', 'Toughened glass', 'Aluminium profile'],
    finishes: ['Acrylic', 'Veneer', 'PU lacquer', 'Laminate'],
    specs: [
      { label: 'Typical size', value: '4–6 ft wide × 7–8 ft high' },
      { label: 'Features', value: 'Glass shutters, LED lighting' },
      { label: 'Delivery', value: '20–25 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 64000,
    leadTimeDays: 22,
    warranty: '10-year warranty on modular woodwork',
  },
  {
    name: 'Eight-Seater Dining Set',
    slug: 'eight-seater-dining-set',
    type: 'dining-sets',
    shortDescription: 'A solid, generously sized dining table with eight matching chairs.',
    description:
      'A family dining table built for long meals and celebrations: a sturdy top with rounded edges, seating for eight and a matching bench option. Choose wood, stone or laminate tops with upholstered chairs.',
    materials: ['Solid hardwood / engineered wood', 'Stone or laminate top', 'Upholstered seats'],
    finishes: ['Walnut', 'Teak', 'Oak', 'PU matte'],
    specs: [
      { label: 'Table size', value: '7–8 ft × 3–3.5 ft' },
      { label: 'Seating', value: '8 chairs (or 6 + bench)' },
      { label: 'Delivery', value: '20–25 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 86000,
    leadTimeDays: 22,
    warranty: '5-year warranty on frame',
  },
  {
    name: 'Bar Cabinet & Sideboard',
    slug: 'bar-cabinet-sideboard',
    type: 'bar-sideboard',
    shortDescription: 'A hosting-ready bar cabinet with glass display and a sleek sideboard counter.',
    description:
      'Store glassware, bottles and bar tools behind tinted glass or in illuminated niches, with a sideboard top for serving. We size it to your dining wall and add soft-close drawers, bottle racks and interior lighting.',
    materials: ['BWP plywood', 'Tinted glass', 'Metal handles'],
    finishes: ['PU lacquer', 'Veneer', 'Lacquered glass'],
    specs: [
      { label: 'Typical size', value: '4–6 ft wide' },
      { label: 'Features', value: 'Bottle rack, glass display, LED' },
      { label: 'Delivery', value: '20–25 working days' },
      { label: 'Warranty', value: '10-year woodwork warranty' },
    ],
    startingPrice: 58000,
    leadTimeDays: 22,
    warranty: '10-year warranty on modular woodwork',
  },
  {
    name: 'Dining Bench & Storage Console',
    slug: 'dining-bench-storage-console',
    type: 'dining-storage',
    shortDescription: 'A space-saving dining bench with hidden storage and a slim console.',
    description:
      'A smart bench that doubles as storage for table linen, serving dishes and extra cushions. Pairs with the console against your dining wall for a clean, clutter-free zone.',
    materials: ['BWP plywood', 'Engineered wood', 'Foam upholstery'],
    finishes: ['Fabric', 'Laminate', 'PU paint'],
    specs: [
      { label: 'Bench size', value: '4–6 ft wide' },
      { label: 'Storage', value: 'Lift-up seat + drawer console' },
      { label: 'Delivery', value: '12–18 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 42000,
    leadTimeDays: 16,
    warranty: '5-year warranty on woodwork',
  },

  // ---------------- Decorative Units ----------------
  {
    name: 'Carved Pooja Mandir Unit',
    slug: 'carved-pooja-mandir-unit',
    type: 'pooja-units',
    shortDescription: 'A traditional carved mandir with brass detailing, storage and soft lighting.',
    description:
      'A pooja space designed with devotion and detail: carved jali, arched niches, a marble-finish base and silent-close drawers for prayer essentials. Sizes available for a corner niche or a full wall.',
    materials: ['Teak / Burma teak', 'HDHMR', 'Marble-finish top', 'Brass'],
    finishes: ['Natural wood polish', 'PU lacquer', 'Gold accents'],
    specs: [
      { label: 'Sizes', value: 'Corner, 3 ft, 4–6 ft wall units' },
      { label: 'Features', value: 'Jali carving, brass lamps, drawers' },
      { label: 'Delivery', value: '20–25 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 46000,
    leadTimeDays: 22,
    warranty: '5-year warranty on woodwork',
    isFeatured: true,
  },
  {
    name: 'Cove & Tray False Ceiling',
    slug: 'cove-tray-false-ceiling',
    type: 'false-ceilings',
    shortDescription: 'A gypsum and POP false ceiling with cove lighting and a crisp tray design.',
    description:
      'Layered cove and tray ceilings that add height, hide wiring and make profile lighting glow. We design around your AC vents, fans and lights, then finish with premium emulsion and clean edges.',
    materials: ['Gypsum board', 'POP', 'GI framework', 'LED profile lighting'],
    finishes: ['Emulsion paint', 'PU border', 'Cove lighting'],
    specs: [
      { label: 'Rate', value: 'From ₹75 / sq.ft' },
      { label: 'Lighting', value: 'Cove, profile, recessed spotlights' },
      { label: 'Delivery', value: '10–15 working days' },
      { label: 'Warranty', value: '2-year warranty' },
    ],
    startingPrice: 75,
    leadTimeDays: 14,
    warranty: '2-year warranty on workmanship',
  },
  {
    name: 'Fluted Wall Panelling Set',
    slug: 'fluted-wall-panelling-set',
    type: 'wall-panelling',
    shortDescription: 'A fluted feature wall with a calming texture behind the TV or bed.',
    description:
      'Fluted, ribbed or beaded panelling for TV walls, headboards and console backdrops. Add a matching laminate, veneer or PU finish with backlit edging for a designer look that hides wall imperfections.',
    materials: ['WPC / HDHMR fluted panels', 'Veneer', 'Laminate'],
    finishes: ['Veneer', 'PU lacquer', 'Ash wood laminate', 'Walnut'],
    specs: [
      { label: 'Rate', value: 'From ₹1,250 / sq.ft' },
      { label: 'Typical wall', value: '6–10 ft wide' },
      { label: 'Delivery', value: '10–15 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 1250,
    leadTimeDays: 14,
    warranty: '5-year warranty on panels',
  },
  {
    name: 'Study Table with Bookshelf',
    slug: 'study-table-with-bookshelf',
    type: 'study-tables',
    shortDescription: 'A work-from-home desk with cable management and built-in shelving.',
    description:
      'A solid, generously sized desk sized for laptops, monitors and books, with drawers, cable routing and a bookshelf above. Perfect for a bedroom corner or a dedicated home office.',
    materials: ['BWP plywood', 'HDHMR', 'Laminate / veneer'],
    finishes: ['Laminate', 'Veneer', 'PU lacquer'],
    specs: [
      { label: 'Table size', value: '4–5 ft × 2 ft' },
      { label: 'Features', value: 'Drawers, cable port, shelf' },
      { label: 'Delivery', value: '12–18 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 26000,
    leadTimeDays: 16,
    warranty: '5-year warranty on woodwork',
  },

  // ---------------- Kids Room ----------------
  {
    name: 'Kids Bedroom Set',
    slug: 'kids-bedroom-set',
    type: 'kids-bedroom',
    shortDescription: 'A cheerful, child-safe bedroom with bed, wardrobe and study corner.',
    description:
      'A complete kids room planned to grow with your child: a low bed with storage, a wardrobe at their height, a study desk and open shelves for favourite toys and books. Rounded edges, lead-free paints and safe hardware throughout.',
    materials: ['BWP plywood', 'HDHMR', 'Child-safe laminate'],
    finishes: ['Pastel laminate', 'PU paint', 'Soft-touch finishes'],
    specs: [
      { label: 'Includes', value: 'Bed, wardrobe, study desk, shelves' },
      { label: 'Safety', value: 'Rounded edges, child-safe hardware' },
      { label: 'Delivery', value: '25–30 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 72000,
    leadTimeDays: 26,
    warranty: '5-year warranty on woodwork',
    isFeatured: true,
  },
  {
    name: 'Ergonomic Kids Study Desk',
    slug: 'ergonomic-kids-study-desk',
    type: 'study-desk',
    shortDescription: 'A height-friendly study desk with shelves, corkboard and cable safety.',
    description:
      'Designed for school-age kids: a roomy desktop, storage for books and stationery, a pin-up board and rounded edges. Optional height-adjustable legs that grow from primary to secondary school.',
    materials: ['BWP plywood', 'Laminate', 'Powder-coated steel legs'],
    finishes: ['Pastel laminate', 'Woodgrain laminate', 'PU paint'],
    specs: [
      { label: 'Table size', value: '3.5–4.5 ft wide' },
      { label: 'Features', value: 'Bookshelf, drawer, corkboard' },
      { label: 'Delivery', value: '10–15 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 18000,
    leadTimeDays: 14,
    warranty: '5-year warranty on woodwork',
  },
  {
    name: 'Loft Bed with Bunk & Ladder',
    slug: 'loft-bed-with-bunk',
    type: 'loft-bunk',
    shortDescription: 'A space-saving loft bed with a safe ladder and built-in storage below.',
    description:
      'Raise the bed and free up the floor for study and play. We build sturdy loft and bunk beds with full-length guard rails, wide-step ladders, under-bed storage and study corners sized to your room.',
    materials: ['Engineered hardwood', 'BWP plywood', 'Powder-coated steel'],
    finishes: ['PU paint', 'Laminate', 'Natural wood polish'],
    specs: [
      { label: 'Sizes', value: 'Single / twin loft, bunk' },
      { label: 'Safety', value: 'Guard rails, wide-step ladder' },
      { label: 'Delivery', value: '18–24 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 54000,
    leadTimeDays: 20,
    warranty: '5-year warranty on frame',
  },
  {
    name: 'Toy Storage & Reading Nook',
    slug: 'toy-storage-reading-nook',
    type: 'toy-storage',
    shortDescription: 'Low open bins, cubbies and a cushioned reading corner kids can reach.',
    description:
      'Keep toys, books and art supplies organised with low open cubbies, pull-out bins and a cushioned reading bench. Everything is sized for little hands and finished in easy-to-wipe, child-safe materials.',
    materials: ['BWP plywood', 'Laminate', 'Foam cushion'],
    finishes: ['Pastel laminate', 'Fabric cushion', 'PU paint'],
    specs: [
      { label: 'Typical size', value: '4–6 ft wide × 3–4 ft high' },
      { label: 'Features', value: 'Cubbies, bins, reading bench' },
      { label: 'Delivery', value: '12–18 working days' },
      { label: 'Warranty', value: '5-year warranty' },
    ],
    startingPrice: 22000,
    leadTimeDays: 14,
    warranty: '5-year warranty on woodwork',
  },
]

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const SERVICES = [
  {
    name: 'Home Interiors',
    slug: 'home-interiors',
    tagline: 'Complete turnkey interiors for apartments, independent houses and villas — designed, built and handed over ready to live in.',
    icon: 'furniture',
    sortOrder: 1,
    description:
      'From the first site visit to the final cushion, we design and deliver your entire home: living room, dining, kitchen, bedrooms, kids room and pooja space. Your personalised Design Lookbook shows every room in 3D before work starts, so you approve the design, materials and budget up front.',
    features: [
      'Personalised Design Lookbook with 3D renders of every room',
      'Modular kitchen, wardrobes, TV units, crockery and pooja units',
      'False ceilings, profile lighting and electrical planning',
      'Transparent package pricing — Essential, Premium and Luxe',
      'One project manager from design freeze to handover',
      '10-year warranty on Premium and Luxe modular woodwork',
    ],
  },
  {
    name: 'Modular Kitchens',
    slug: 'modular-kitchens',
    tagline: 'L-shape, parallel, straight and island kitchens with intelligent storage and durable finishes.',
    icon: 'kitchen',
    sortOrder: 2,
    description:
      'We plan kitchens around how you actually cook — work triangle, appliance placement, storage for Indian utensils and easy-to-clean surfaces. Choose from laminate, acrylic, membrane or PU shutters, quartz or granite counters and soft-close hardware from trusted brands.',
    features: [
      'L-shape, parallel, straight-line and island layouts',
      'Acrylic, membrane, laminate and PU-lacquer shutters',
      'Tall units, pantry pull-outs, corner carousels and cutting boards',
      'Chimney, hob, sink and appliance planning',
      'Quartz and granite countertops with matching backsplash',
      '5–10 year warranty depending on package',
    ],
  },
  {
    name: 'Wardrobes & Storage',
    slug: 'wardrobes-storage',
    tagline: 'Hinged, sliding and walk-in wardrobes designed to keep every bedroom calm and organised.',
    icon: 'panel',
    sortOrder: 3,
    description:
      'Every wardrobe is built to your room and your wardrobe habits: hanging space, fold shelves, accessory trays, lofts for suitcases and mirror shutters. We match the finish to your bedroom palette and add soft-close hardware for years of smooth use.',
    features: [
      'Hinged wardrobes with full-height shutters and loft',
      'Sliding wardrobes with soft-close tracks and mirrors',
      'Walk-in wardrobes with dresser and island storage',
      'Moisture-resistant BWP plywood and HDHMR options',
      'Internal lighting and pull-out organisers',
      '10-year woodwork warranty on Premium and Luxe packages',
    ],
  },
  {
    name: 'Office & Commercial Interiors',
    slug: 'office-commercial',
    tagline: 'Workspaces, showrooms, cafés and retail interiors that work as hard as your team.',
    icon: 'quality',
    sortOrder: 4,
    description:
      'From start-up offices to flagship showrooms, we plan space, acoustics, lighting and brand expression so your customers and team feel at home. Our fit-out packages cover workstations, cabins, reception, conference rooms, cafeterias and hospitality interiors.',
    features: [
      'Office fit-out packages — Starter, Corporate and Flagship',
      'Workstations, glass cabins, conference rooms and reception',
      'Showroom and retail display units with lighting',
      'Café and restaurant interiors built for high footfall',
      'Acoustic panelling, signage and brand integration',
      'Phased execution to keep your business running',
    ],
  },
  {
    name: 'Architecture, Exteriors & Landscape',
    slug: 'architecture-exteriors',
    tagline: 'Plans, elevations, façades, gates and terrace gardens that connect your home to its surroundings.',
    icon: 'cnc',
    sortOrder: 5,
    description:
      'Beyond the front door, we design practical site layouts, façades and outdoor spaces suited to Kanyakumari’s coastal climate. From parking and gate design to a shaded sit-out or terrace garden, we plan drainage, lighting and planting so outdoor spaces stay beautiful through the monsoon.',
    features: [
      'Site study, floor plans and elevation drawings',
      'Modern and traditional façade design',
      'Gate, grille, pergola and courtyard planning',
      'Terrace gardens, landscaping and outdoor lighting',
      'Coastal-friendly materials for salt air and monsoon',
      'Coordination with local vendors and contractors',
    ],
  },
  {
    name: 'Design, 3D Visualisation & Lookbook',
    slug: 'design-visualisation',
    tagline: 'Concept design, photoreal 3D renders, material boards, VR walkthroughs and your personal Design Lookbook.',
    icon: 'assembly',
    sortOrder: 6,
    description:
      'Our signature first step. We translate your brief, measurements and photos into a curated Design Lookbook: room-by-room 3D renders, material and finish boards, a furniture layout and an itemised quote. Approve the lookbook from home before a single nail is driven.',
    features: [
      'Requirement study and measured site survey',
      'Photoreal 3D renders and VR walkthrough',
      'Personalised Design Lookbook PDF for every project',
      'Material, colour and finish samples to touch and feel',
      'Design revisions until the look is right',
      'Itemised quote with every inclusion and exclusion',
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Locations & studio                                                  */
/* ------------------------------------------------------------------ */

export const LOCATIONS = [
  {
    city: 'Nagercoil',
    slug: 'nagercoil',
    state: 'Tamil Nadu',
    isServiceArea: false,
    sortOrder: 1,
    tagline: 'Our design studio in Nagercoil — interior design & build across Kanyakumari district.',
    intro:
      'Jacob Design Studio is a full-service interior design and build studio in Pambanvilai, Nagercoil. Meet our designers, browse material and finish samples in the studio, and walk through your 3D Design Lookbook with us before work begins. We serve homes, offices and commercial spaces across Nagercoil and the rest of Kanyakumari district.',
    description:
      'From apartments and independent houses in Nagercoil town to villas in Kanyakumari and workspaces in Tirunelveli, our design and site teams handle everything from 3D visualisation to installation and styling. Visit the studio at Family Plaza on Colachel Main Road, or call +91 93445 55508 to book a free design consultation.',
    whyChooseUs: [
      'Personalised 3D Design Lookbook before a single nail is driven',
      'Transparent package pricing from ₹1,499 per sq.ft',
      'In-house designers, carpenters and site supervisors',
      'Single studio in Nagercoil — no franchise, no middlemen',
    ],
    areasServed: [
      'Pambanvilai',
      'Nagercoil town',
      'Vetturnimadam',
      'Kottar',
      'Vadasery',
      'Chettikulam',
      'Suchindram',
      'Agastheeswaram',
      'Kanyakumari',
      'Thuckalay',
      'Marthandam',
      'Kuzhithurai',
      'Colachel',
      'Karungal',
      'Palliyadi',
      'Thovalai',
      'Boothapandi',
      'Tirunelveli',
    ],
  },
]

export const SHOWROOM = {
  name: 'Jacob Design Studio — Nagercoil',
  slug: 'nagercoil',
  address: '10/177K, Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil, Kanyakumari, Tamil Nadu 629201',
  landmark: 'Family Plaza, Colachel Main Road — near MJ Hospital',
  phones: ['+91 93445 55508'],
  whatsapp: '919344555508',
  email: 'info.jacobdesignstudio@gmail.com',
  hours: 'Mon–Sat: 9:30 AM – 7:00 PM\nSunday: By appointment',
  mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJM6YOOlHxBDsRG4bmm_dA5dM',
  lat: 8.1685033,
  lng: 77.3853138,
  sortOrder: 1,
}

/* ------------------------------------------------------------------ */
/* Projects, gallery (case studies and lookbook transformations)      */
/* ------------------------------------------------------------------ */

export const PROJECTS = [
  {
    title: 'Warm Minimal 3 BHK Family Home in Nagercoil',
    slug: 'three-bhk-nagercoil',
    client: 'Mr. & Mrs. Arun',
    city: 'Nagercoil',
    propertyType: 'apartment',
    bhk: '3 BHK',
    areaSqft: 1480,
    style: 'Warm Minimal',
    budgetBand: '10-15l',
    startDate: '2026-02-09',
    handoverDate: '2026-04-04',
    scope: ['Turnkey home interiors', 'Modular kitchen', 'Hinged wardrobes with loft', 'TV unit & foyer console', 'False ceiling with cove lighting'],
    challenge:
      'A newly purchased 3 BHK apartment felt cold and impersonal, with a long living-dining area and bedrooms that needed serious storage for a family of five.',
    approach:
      'We started with a Design Lookbook built on warm oak laminates, soft beige walls and a muted green accent. The kitchen became a parallel layout with a tall pantry; bedrooms got full-height hinged wardrobes and a hydraulic storage bed; the living room got a fluted TV wall and a low foyer console with a mirror.',
    outcome:
      'The family moved in 40 working days after the lookbook was approved — with every corner designed around their routine. “Every corner tells our story,” they said at handover.',
    materials: ['Warm oak laminate', 'BWP plywood', 'Quartz countertop', 'Matte PU paint', 'Profile lighting'],
    isFeatured: true,
  },
  {
    title: 'Compact Kitchen Makeover in Kanyakumari',
    slug: 'kitchen-makeover-kanyakumari',
    client: 'Mrs. Priya Kumar',
    city: 'Kanyakumari',
    propertyType: 'apartment',
    bhk: '2 BHK',
    areaSqft: 920,
    style: 'Contemporary',
    budgetBand: 'under-5l',
    startDate: '2026-03-02',
    handoverDate: '2026-03-28',
    scope: ['L-shape modular kitchen', 'Acrylic shutters', 'Tall pantry unit', 'Under-cabinet lighting', 'Quartz countertop'],
    challenge:
      'An outdated kitchen had poor storage, awkward work zones and little ventilation — and the family cooked every day while the renovation had to be quick.',
    approach:
      'A compact L-shape layout moved the sink under the window and put the hob on the longer leg with a chimney above. Handle-less acrylic shutters, a tall pantry with pull-outs, corner carousels and quartz counters made every inch work harder. We added warm under-cabinet lights and a wipe-clean glass backsplash.',
    outcome:
      'A bright, chef-friendly kitchen handed over in 26 days. “My new kitchen is not just beautiful but incredibly functional — best investment ever,” says Mrs. Priya.',
    materials: ['Acrylic shutters', 'BWP marine plywood', 'Quartz countertop', 'Glass backsplash', 'LED profile lights'],
    isFeatured: true,
  },
  {
    title: 'Tech Office Transformation in Trivandrum',
    slug: 'tech-office-trivandrum',
    client: 'TechVibe Solutions',
    city: 'Trivandrum',
    propertyType: 'commercial',
    bhk: 'Office · 40 seats',
    areaSqft: 3200,
    style: 'Contemporary',
    budgetBand: '15-25l',
    startDate: '2026-01-12',
    handoverDate: '2026-03-20',
    scope: ['Office fit-out', 'Workstations & glass cabins', 'Conference room', 'Reception & lounge', 'Acoustic panelling'],
    challenge:
      'A fast-growing tech team was working in a traditional office that cramped collaboration, with poor acoustics and no space to receive candidates or clients.',
    approach:
      'We opened up the floor into a collaborative workstation zone, added two glass-walled cabins and a smart conference room, and designed a welcoming reception and breakout lounge. Acoustic panelling and linear lighting softened the space; brand colours appeared as subtle accents in each zone.',
    outcome:
      'The new office opened 10 weeks after the lookbook sign-off. “Our new office has become our biggest recruitment tool — candidates love it,” says the founding team.',
    materials: ['Commercial laminate', 'Toughened glass partitions', 'Acoustic panels', 'Linear LED lighting', 'Vinyl flooring'],
    isFeatured: true,
  },
  {
    title: 'Luxe Villa with Walk-In Wardrobes in Nagercoil',
    slug: 'luxe-villa-lookbook-nagercoil',
    client: 'Dr. & Mrs. Samuel',
    city: 'Nagercoil',
    propertyType: 'villa',
    bhk: '4 BHK Villa',
    areaSqft: 2850,
    style: 'Luxe',
    budgetBand: '25l-plus',
    startDate: '2026-05-04',
    handoverDate: '2026-08-08',
    scope: ['Turnkey luxury interiors', 'Italian modular kitchen', 'Walk-in wardrobes', 'Smart-home lighting & curtains', 'Pooja mandir & feature walls'],
    challenge:
      'A newly built villa needed a complete interior identity — imported finishes, smart-home integration and a pooja space — without losing the warm, family feel of a Nagercoil home.',
    approach:
      'An Italian handle-less kitchen anchors the open dining area, while the master suite has a glass-front walk-in wardrobe and a fluted veneer TV wall. Smart lighting scenes and motorised curtains run through the living spaces. Imported wallpapers, PU-lacquer joinery and a carved pooja mandir complete the lookbook.',
    outcome:
      'Delivered over 14 weeks with a dedicated project manager and post-handover check-ins. The family now runs the home’s lighting, curtains and climate from a single panel — and the Lookbook became their go-to before every party.',
    materials: ['Italian acrylic shutters', 'Veneer', 'PU lacquer', 'Imported wallpapers', 'Smart lighting & motorised curtains', 'Carved teak pooja unit'],
    isFeatured: true,
  },
]

export const GALLERY_ALBUMS = [
  {
    title: 'Signature Interiors',
    slug: 'signature-interiors',
    albumType: 'interior',
    description:
      'A look through completed Jacob Design Studio homes, kitchens, bedrooms and commercial spaces — the finishes, layouts and details our clients now live with every day.',
    items: [
      { caption: 'Warm Minimal living room with a fluted TV wall and low seating', room: 'Living Room', style: 'Warm Minimal', city: 'Nagercoil' },
      { caption: 'Parallel modular kitchen with a tall pantry and quartz counter', room: 'Kitchen', style: 'Contemporary', city: 'Nagercoil' },
      { caption: 'Hinged wardrobe with loft in a light-oak laminate finish', room: 'Bedroom', style: 'Warm Minimal', city: 'Nagercoil' },
      { caption: 'Sliding wardrobe with mirror shutters and soft-close track', room: 'Bedroom', style: 'Contemporary', city: 'Kanyakumari' },
      { caption: 'Walk-in wardrobe with glass-front units and dresser lighting', room: 'Bedroom', style: 'Luxe', city: 'Nagercoil' },
      { caption: 'Glass-front crockery unit with warm internal lighting', room: 'Dining Room', style: 'Contemporary', city: 'Kanyakumari' },
      { caption: 'Carved pooja mandir unit with brass detailing', room: 'Pooja', style: 'Classic Indian', city: 'Nagercoil' },
      { caption: 'Kids bedroom with study desk and open toy cubbies', room: 'Kids Room', style: 'Coastal', city: 'Nagercoil' },
      { caption: 'Reception and lounge for a tech office in Trivandrum', room: 'Office', style: 'Contemporary', city: 'Trivandrum' },
      { caption: 'Foyer console with mirror and shoe storage', room: 'Foyer', style: 'Warm Minimal', city: 'Nagercoil' },
      { caption: 'Cove and tray false ceiling with profile lighting', room: 'False Ceiling', style: 'Luxe', city: 'Nagercoil' },
      { caption: 'Fluted wall panelling behind the bed headboard', room: 'Bedroom', style: 'Warm Minimal', city: 'Kanyakumari' },
    ],
  },
  {
    title: 'Studio & Craft',
    slug: 'studio-and-craft',
    albumType: 'factory',
    description:
      'A peek inside our Nagercoil studio and workshop: design reviews, the material library, 3D lookbooks and the joinery checks that happen before every installation.',
    items: [
      { caption: 'Design team reviewing 3D renders with a client at the studio', room: 'Studio', style: 'Design', city: 'Nagercoil' },
      { caption: 'Material and finish samples laid out for a lookbook session', room: 'Material Library', style: 'Design', city: 'Nagercoil' },
      { caption: 'Carpentry workshop cutting and edge-banding wardrobe panels', room: 'Workshop', style: 'Craft', city: 'Nagercoil' },
      { caption: 'Soft-close hardware and hinge alignment check before packing', room: 'Workshop', style: 'Quality', city: 'Nagercoil' },
      { caption: 'Installation team setting the kitchen carcass on site', room: 'Site', style: 'Installation', city: 'Nagercoil' },
      { caption: 'Final styling and snag-list walkthrough before handover', room: 'Site', style: 'Handover', city: 'Nagercoil' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Videos (studio & project reels)                                     */
/* ------------------------------------------------------------------ */

export const VIDEOS = [
  {
    title: 'Inside our Nagercoil studio: where your design begins',
    slug: 'inside-nagercoil-studio',
    source: 'mp4',
    videoUrl: '/jds/videos/studio-tour.mp4',
    posterUrl: '/jds/videos/studio-tour.jpg',
    orientation: 'landscape',
    duration: '0:19',
    category: 'walkthrough',
    description:
      'A walk through the Jacob Design Studio workspace — meeting rooms, sample drawers and the big screen where we walk you through your Design Lookbook.',
    isFeatured: true,
    sortOrder: 1,
  },
  {
    title: 'On the craft floor: joinery coming together',
    slug: 'on-the-craft-floor',
    source: 'mp4',
    videoUrl: '/jds/videos/craft-floor.mp4',
    posterUrl: '/jds/videos/craft-floor.jpg',
    orientation: 'landscape',
    duration: '0:24',
    category: 'factory',
    description:
      'A look at the precision joinery behind our modular kitchens and wardrobes — measured, machined and finished under one roof before it reaches your site.',
    isFeatured: true,
    sortOrder: 2,
  },
  {
    title: 'Precision detail: every edge and alignment checked',
    slug: 'precision-detail-checked',
    source: 'mp4',
    videoUrl: '/jds/videos/precision-detail.mp4',
    posterUrl: '/jds/videos/precision-detail.jpg',
    orientation: 'landscape',
    duration: '0:19',
    category: 'factory',
    description:
      'Quality checks in motion: hardware, shelves and panel edges are verified against your approved lookbook before anything is packed for site.',
    isFeatured: true,
    sortOrder: 3,
  },
  {
    title: 'Custom feature walls: routing the details',
    slug: 'custom-feature-walls-routing',
    source: 'mp4',
    videoUrl: '/jds/videos/detail-work.mp4',
    posterUrl: '/jds/videos/detail-work.jpg',
    orientation: 'landscape',
    duration: '0:18',
    category: 'project-tour',
    description:
      'Fluted panels, jaali screens and carved pooja units take shape on the workshop floor, ready to become the backdrop of your living room or bedroom.',
    isFeatured: false,
    sortOrder: 4,
  },
  {
    title: 'From sheet to storage: preparing a custom wardrobe build',
    slug: 'from-sheet-to-storage',
    source: 'mp4',
    videoUrl: '/jds/videos/sheet-setup.mp4',
    posterUrl: '/jds/videos/sheet-setup.jpg',
    orientation: 'landscape',
    duration: '0:17',
    category: 'factory',
    description:
      'A panel is laid up for a fitted wardrobe — the start of a journey that ends with soft-close shutters and storage planned around your clothes.',
    isFeatured: false,
    sortOrder: 5,
  },
  {
    title: 'From screen to site: consistent, every time',
    slug: 'from-screen-to-site',
    source: 'mp4',
    videoUrl: '/jds/videos/workshop-desk.mp4',
    posterUrl: '/jds/videos/workshop-desk.jpg',
    orientation: 'landscape',
    duration: '0:20',
    category: 'walkthrough',
    description:
      'Our project team works from the same drawings you approved in the Design Lookbook — so what we build on site matches what you saw on screen.',
    isFeatured: false,
    sortOrder: 6,
  },
]

/* ------------------------------------------------------------------ */
/* Testimonials (sample content — replace with verified reviews in     */
/* Admin before launch)                                                */
/* ------------------------------------------------------------------ */

export const TESTIMONIALS = [
  {
    authorName: 'Arun K.',
    slug: 'arun-three-bhk-nagercoil',
    portraitKey: '32',
    city: 'Nagercoil',
    homeType: '3 BHK apartment · Nagercoil',
    rating: 5,
    quote:
      'Jacob Design Studio transformed our house into a home. Every corner tells our story — the kitchen, the wardrobes and even the foyer feel exactly like us. The Design Lookbook made it easy to imagine the finished rooms before work started.',
    source: 'direct',
    verified: false,
    isFeatured: true,
  },
  {
    authorName: 'Priya Kumar',
    slug: 'priya-kitchen-kanyakumari',
    portraitKey: '08',
    city: 'Kanyakumari',
    homeType: '2 BHK apartment · Kanyakumari',
    rating: 5,
    quote:
      'My new kitchen is not just beautiful but incredibly functional. Every drawer and pull-out is where I would have put it myself, and the team finished exactly when they promised. Best investment ever!',
    source: 'direct',
    verified: false,
    isFeatured: true,
  },
  {
    authorName: 'S. Karthik',
    slug: 'karthik-wardrobes-nagercoil',
    city: 'Nagercoil',
    homeType: 'Independent house · Nagercoil',
    rating: 5,
    quote:
      'The wardrobes are the highlight of our bedrooms — full-height shutters, soft-close hinges and a loft that finally hides our suitcases. The team sent regular site updates on WhatsApp, which made the whole build stress-free.',
    source: 'direct',
    verified: false,
    isFeatured: true,
    portraitKey: '11',
  },
  {
    authorName: 'Revathi R.',
    slug: 'revathi-living-marthandam',
    city: 'Marthandam',
    homeType: '3 BHK home · Marthandam',
    rating: 5,
    quote:
      'I was nervous about the TV wall looking too busy, but the 3D render in the lookbook showed exactly how the fluted panelling and lighting would sit. The finished living room looks even better than the render.',
    source: 'direct',
    verified: false,
    isFeatured: false,
    portraitKey: '04',
  },
  {
    authorName: 'Vignesh S.',
    slug: 'vignesh-home-interiors-tirunelveli',
    city: 'Tirunelveli',
    homeType: '3 BHK apartment · Tirunelveli',
    rating: 5,
    quote:
      'We compared a few designers before choosing Jacob. Their quote was itemised, the package was transparent, and there were no surprise costs at delivery. The team also coordinated the false ceiling and electrical work without us chasing anyone.',
    source: 'direct',
    verified: false,
    isFeatured: true,
    portraitKey: '07',
  },
  {
    authorName: 'M. Prabhu',
    slug: 'prabhu-kitchen-kanyakumari',
    city: 'Kanyakumari',
    homeType: '2 BHK home · Kanyakumari',
    rating: 5,
    quote:
      'The acrylic kitchen shutters look premium and the tall pantry pull-out is a game-changer for our monthly groceries. My parents use the kitchen every day and it still looks new after months.',
    source: 'direct',
    verified: false,
    isFeatured: false,
    portraitKey: '07',
  },
  {
    authorName: 'Lakshmi R.',
    slug: 'lakshmi-pooja-unit-nagercoil',
    city: 'Nagercoil',
    homeType: 'Independent house · Nagercoil',
    rating: 5,
    quote:
      'The carved pooja mandir is the heart of our home now. The brass detailing, soft lighting and silent-close drawers were finished so carefully. They respected our traditions and suggested details we had not thought of.',
    source: 'direct',
    verified: false,
    isFeatured: true,
    portraitKey: '01',
  },
  {
    authorName: 'T. Suresh',
    slug: 'suresh-kids-room-thuckalay',
    city: 'Thuckalay',
    homeType: 'Kids room · Thuckalay',
    rating: 5,
    quote:
      'Our daughter’s room is exactly what she dreamed of — the loft bed, the study desk and the reading nook. The finishes are easy to clean and the rounded edges give us peace of mind.',
    source: 'direct',
    verified: false,
    isFeatured: false,
    portraitKey: '35',
  },
  {
    authorName: 'A. Fathima',
    slug: 'fathima-office-trivandrum',
    city: 'Trivandrum',
    homeType: 'Office · Trivandrum',
    rating: 5,
    quote:
      'Our new office has become our biggest recruitment tool. Candidates love the reception and the glass meeting rooms. The team handled the entire fit-out while we kept working — smooth, professional and on schedule.',
    source: 'direct',
    verified: false,
    isFeatured: true,
    portraitKey: '14',
  },
  {
    authorName: 'Deepa Nair',
    slug: 'deepa-dining-colachel',
    city: 'Colachel',
    homeType: '3 BHK home · Colachel',
    rating: 5,
    quote:
      'The glass-front crockery unit and bar cabinet turned our dining wall into our favourite corner. The internal lighting was a lovely touch. Small details everywhere show the designers really listened.',
    source: 'direct',
    verified: false,
    isFeatured: false,
    portraitKey: '19',
  },
  {
    authorName: 'J. Beno',
    slug: 'beno-villa-nagercoil',
    city: 'Nagercoil',
    homeType: '4 BHK villa · Nagercoil',
    rating: 5,
    quote:
      'The Luxe villa package was worth every rupee. Walk-in wardrobes, smart lighting and an Italian kitchen — everything came together from one lookbook, with a dedicated manager who knew every detail.',
    source: 'direct',
    verified: false,
    isFeatured: true,
    portraitKey: '22',
  },
  {
    authorName: 'K. Anitha',
    slug: 'anitha-bedroom-renovation-padmanabhapuram',
    city: 'Padmanabhapuram',
    homeType: '2 BHK home · Padmanabhapuram',
    rating: 5,
    quote:
      'We only renovated our bedrooms and wardrobes, but they treated it like a full project. The sliding wardrobe with mirror shutters makes the room feel twice as big, and the team left the house spotless.',
    source: 'direct',
    verified: false,
    isFeatured: false,
    portraitKey: '26',
  },
  {
    authorName: 'R. Ganesh',
    slug: 'ganesh-showroom-kuzhithurai',
    city: 'Kuzhithurai',
    homeType: 'Showroom interior · Kuzhithurai',
    rating: 5,
    quote:
      'The display units and track lighting made our products stand out immediately. Our monthly walk-ins have improved since the redesign — customers notice the difference the moment they step in.',
    source: 'direct',
    verified: false,
    isFeatured: false,
    portraitKey: '29',
  },
  {
    authorName: 'S. Meena',
    slug: 'meena-rental-apartment-nagercoil',
    city: 'Nagercoil',
    homeType: '1 BHK apartment · Nagercoil',
    rating: 5,
    quote:
      'For my compact 1 BHK, the straight-line kitchen and the TV unit with closed storage were exactly right. The estimate they gave after the visit was close to the final bill, and everything was delivered in time.',
    source: 'direct',
    verified: false,
    isFeatured: false,
    portraitKey: '33',
  },
]

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

export const FAQS = [
  {
    question: 'What does Jacob Design Studio do?',
    answer:
      'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. We design and deliver turnkey home interiors — modular kitchens, wardrobes, living and dining spaces, kids rooms, pooja units, false ceilings and lighting — as well as office, showroom and commercial interiors. Every project starts with a personalised 3D Design Lookbook, and we take it from design to installation and handover.',
    category: 'general',
    sortOrder: 1,
  },
  {
    question: 'How does the Design Lookbook work?',
    answer:
      'After a free site visit and measurement, our designers translate your brief into a Design Lookbook: room-by-room 3D renders of your actual spaces, material and finish boards, a furniture layout and an itemised quote. You review it at the studio or from home, ask for revisions and approve it before any work starts. Only after you sign off do we begin production and installation.',
    category: 'process',
    sortOrder: 2,
  },
  {
    question: 'How much does interior design cost in Nagercoil?',
    answer:
      'Our residential packages start at ₹1,499 per sq.ft for Essential Interiors, ₹2,499 per sq.ft for Premium Interiors and ₹4,999 per sq.ft for Luxe Interiors. The rate depends on the scope — kitchen, wardrobes, TV units, false ceilings, electrical work — finishes and package. Use our online estimator for an instant budget, then we confirm an itemised quote after the site visit and lookbook. Office fit-out packages start at ₹1,999 per sq.ft.',
    category: 'cost',
    sortOrder: 3,
  },
  {
    question: 'What is included in the Essential, Premium and Luxe packages?',
    answer:
      'Essential covers the foundations for a 1–2 BHK: a modular kitchen with laminate shutters, hinged wardrobes with loft, TV unit, basic false ceiling, electrical planning and a Design Lookbook. Premium adds premium kitchen shutters, acrylic or membrane wardrobes, designer false ceiling with profile lighting, complete electrical work, premium hardware, VR walkthrough and a dedicated project manager. Luxe includes an Italian modular kitchen, walk-in wardrobes, smart-home integration, imported finishes, VR walkthrough and post-handover support.',
    category: 'products',
    sortOrder: 4,
  },
  {
    question: 'How long does a full home interior take?',
    answer:
      'Most full-home interiors are handed over in around 40–45 working days from lookbook approval, depending on the size of the home, scope and material availability. Kitchens and single rooms typically take 20–30 working days. Your schedule is confirmed in writing once the lookbook and final measurements are approved, and we share regular progress updates.',
    category: 'process',
    sortOrder: 5,
  },
  {
    question: 'Do you provide 3D visualisation before starting work?',
    answer:
      'Yes. Photoreal 3D renders of your rooms are a core part of every project and are included in your Design Lookbook. Premium and Luxe packages also include a VR walkthrough. You can see exactly how your kitchen, wardrobes, TV wall and lighting will look before approving the design.',
    category: 'process',
    sortOrder: 6,
  },
  {
    question: 'Is EMI or interior financing available?',
    answer:
      'Yes — interiors can be paid in easy milestones across the project, starting with a booking advance and stage payments linked to design approval, production and installation. We also help you compare no-cost EMI and consumer-finance options from partner banks and NBFCs for eligible customers. Talk to our team for the current options and monthly plans.',
    category: 'cost',
    sortOrder: 7,
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'Our design studio is in Nagercoil (Family Plaza, Colachel Main Road, Pambanvilai), and we serve clients across Kanyakumari district — Nagercoil, Kanyakumari, Thuckalay, Marthandam, Padmanabhapuram, Colachel, Kuzhithurai, Karungal, Thovalai, Boothapandi and nearby towns — as well as Tirunelveli. We have one studio and no franchise; site visits are arranged by appointment.',
    category: 'locations',
    sortOrder: 8,
  },
  {
    question: 'Do you handle both design and execution?',
    answer:
      'Yes. Jacob Design Studio is a design-and-build studio: our in-house designers create your lookbook and drawings, our project managers plan the schedule, and our carpenters and installation team execute the work. You have a single point of contact from design to handover, and we coordinate associated electrical, false ceiling and finishing trades.',
    category: 'general',
    sortOrder: 9,
  },
  {
    question: 'What warranty do I get on my interiors?',
    answer:
      'Woodwork and modular fitments carry a 5-year workmanship warranty under the Premium package and a 10-year warranty under the Luxe package, with manufacturer warranties on hardware and appliances as applicable. False ceiling workmanship carries a 2-year warranty. Warranty terms are listed in your written quote and lookbook approval document.',
    category: 'products',
    sortOrder: 10,
  },
  {
    question: 'Can I customise a package or design only a few rooms?',
    answer:
      'Absolutely. Every package is a starting point: our estimator lets you add or remove rooms and items, and your final quote is built item by item from your lookbook. Many clients start with the kitchen and wardrobes, or upgrade selected rooms to premium finishes. We are happy to design only the rooms you need.',
    category: 'products',
    sortOrder: 11,
  },
  {
    question: 'How do I book a free design consultation?',
    answer:
      'Call or WhatsApp +91 93445 55508, email info.jacobdesignstudio@gmail.com, or send an enquiry from this website. We will ask about your home, timeline and budget, schedule a free site visit in Nagercoil or nearby, and walk you through what comes next. You can also visit our studio at Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil — Monday to Saturday, 9:30 AM to 7 PM.',
    category: 'general',
    sortOrder: 12,
  },
]

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

export const BLOG_CATEGORIES = [
  { name: 'Design Ideas', slug: 'design-ideas', description: 'Fresh room-by-room design inspiration, colour palettes and styling ideas for Indian homes.' },
  { name: 'Room Guides', slug: 'room-guides', description: 'Practical guides to kitchens, wardrobes, living rooms and every other space in your home.' },
  { name: 'Cost & Finance', slug: 'cost-finance', description: 'Interior costs, package comparisons, budgeting tips and EMI options in Nagercoil and beyond.' },
  { name: 'Studio Notes', slug: 'studio-notes', description: 'How Jacob Design Studio works — the Design Lookbook, materials, site updates and handover stories.' },
]

export const AUTHOR = {
  name: 'Jacob Design Studio Team',
  slug: 'jacob-design-studio-team',
  role: 'Interior Design & Build, Jacob Design Studio',
  bio: 'Our designers, 3D visualisers and project managers share practical ideas from the Nagercoil studio: room planning, materials, budgets and the Design Lookbook process behind every home and workspace we deliver.',
}

export const BLOG_POSTS = [
  {
    title: 'Interior Design Cost in Nagercoil (2026): A Complete 2BHK & 3BHK Guide',
    slug: 'interior-design-cost-nagercoil-2026',
    category: 'cost-finance',
    excerpt:
      'What full-home interiors cost in Nagercoil in 2026 — package rates per sq.ft, what is included, how to budget by room and where to save without compromising on quality.',
    quickAnswer:
      'In 2026, Jacob Design Studio’s turnkey interior packages start at ₹1,499 per sq.ft (Essential Interiors), ₹2,499 per sq.ft (Premium Interiors) and ₹4,999 per sq.ft (Luxe Interiors), measured on built-up area. For a typical 2 BHK of about 1,000 sq.ft, that works out to roughly ₹15 lakh for Essential and ₹25 lakh for Premium before GST; your final quote is itemised after a site visit and Design Lookbook approval.',
    keyTakeaways: [
      'Essential Interiors starts at ₹1,499/sq.ft, Premium at ₹2,499/sq.ft and Luxe at ₹4,999/sq.ft',
      'Your package rate depends on scope, finishes, hardware and home size',
      'Kitchen, wardrobes, TV unit, false ceiling and electrical work are usually the biggest cost drivers',
      'Ask for an itemised quote and a 3D lookbook before paying any advance',
      'Stage-linked payments and EMI options make budgeting easier',
    ],
    faqQuestions: ['How much does interior design cost in Nagercoil?', 'What is included in the Essential, Premium and Luxe packages?', 'Is EMI or interior financing available?'],
    readTimeMinutes: 6,
    isFeatured: true,
    content: lexicalDoc([
      { p: 'If you are planning to give your home a complete interior makeover in Nagercoil, the first question is usually the budget. This guide breaks down what a turnkey interior costs in 2026, what sits inside a package rate and how to plan smartly.' },
      { h: 2, text: 'Turnkey interior packages at a glance' },
      { p: 'Our three residential packages are priced per sq.ft of built-up area, so you can estimate your budget before the site visit:' },
      {
        ul: [
          'Essential Interiors — from ₹1,499/sq.ft: laminate modular kitchen, hinged wardrobes with loft, TV unit, basic false ceiling, electrical planning and a 3D Design Lookbook.',
          'Premium Interiors — from ₹2,499/sq.ft: premium kitchen shutters, acrylic or membrane wardrobes, designer false ceiling with profile lighting, complete electrical work, premium hardware, VR walkthrough and a dedicated project manager.',
          'Luxe Interiors — from ₹4,999/sq.ft: Italian modular kitchen, walk-in wardrobes, smart-home integration, imported finishes, dedicated project manager, VR walkthrough and post-handover support.',
        ],
      },
      { h: 2, text: 'Example budgets for a Nagercoil home' },
      { p: 'A 2 BHK of around 1,000 sq.ft on Essential starts near ₹15 lakh; on Premium around ₹25 lakh. A 3 BHK of roughly 1,500 sq.ft on Premium works out to about ₹37.5 lakh, and on Luxe about ₹75 lakh. These are indicative starting figures before GST, civil work and loose furniture — your lookbook-based quote will list every item.' },
      { h: 2, text: 'What costs the most inside a home' },
      {
        ul: [
          'Modular kitchen: layout, shutters, storage accessories and countertop.',
          'Wardrobes: number of bedrooms, hinged versus sliding, finish and internal fittings.',
          'Living room: TV wall, panelling, seating and storage.',
          'False ceiling and lighting: styles, cove/profile lighting and electrical points.',
          'Finishes: laminate, acrylic, membrane, veneer and PU lacquer change the rate quickly.',
        ],
      },
      { h: 2, text: 'How to save without cutting corners' },
      { p: 'Focus your budget on the rooms you use every day — the kitchen and wardrobes. Choose durable BWP plywood in wet areas, upgrade shutters only where you see them most, and keep the electrical and lighting plan simple but future-ready. Every removal in the package gives you a clear credit, and every add-on has a fixed price, so you stay in control.' },
      { h: 2, text: 'Get an instant estimate and a written quote' },
      { p: 'Use our online interior cost estimator for a room-by-room ballpark, or send your floor plan on WhatsApp at +91 93445 55508. We will visit your site in Nagercoil or nearby, prepare a Design Lookbook and share an itemised quote — with no obligation.' },
    ]),
  },
  {
    title: 'L-Shape vs Parallel vs Straight Kitchen: Which Layout Fits Your Home?',
    slug: 'kitchen-layouts-explained',
    category: 'room-guides',
    excerpt:
      'A simple guide to the four most popular modular kitchen layouts — L-shape, parallel, straight-line and island — and how to choose the right one for your space and cooking style.',
    quickAnswer:
      'Choose an L-shape kitchen if you have two adjacent walls and want a roomy corner work zone; a parallel (galley) kitchen if your space is long and you want separate cooking and prep counters; a straight-line kitchen for compact apartments and studio homes; and an island kitchen when you have an open-plan space and want a breakfast counter.',
    keyTakeaways: [
      'L-shape kitchens maximise corner storage and suit most Indian homes',
      'Parallel kitchens give two generous work zones in a narrow room',
      'Straight-line kitchens are the most affordable and compact layout',
      'Island kitchens need open floor space and cost more',
      'Your layout should follow your cooking routine and appliance sizes',
    ],
    faqQuestions: ['How do I book a free design consultation?', 'How long does a full home interior take?'],
    readTimeMinutes: 5,
    isFeatured: true,
    content: lexicalDoc([
      { p: 'The layout decides how your kitchen feels every single day. Before you choose shutters and colours, pick the layout that fits your room and the way your family cooks.' },
      { h: 2, text: 'L-shape kitchen' },
      { p: 'The most popular choice for Nagercoil apartments: two walls meet at a corner, giving you a natural work triangle between hob, sink and prep area. Corners can be fitted with carousel or kesseböhmer-style pull-outs, and the free wall can hold a tall pantry unit or breakfast ledge. Best for rooms with one window or door and two usable walls.' },
      { h: 2, text: 'Parallel kitchen' },
      { p: 'If your kitchen is long and narrow, two parallel counters are more efficient than one long wall. Keep cooking and storage on one side and the sink, chopping and plating on the other. Aisles of 3.5–4 ft are ideal; anything narrower gets cramped for two people cooking together.' },
      { h: 2, text: 'Straight-line kitchen' },
      { p: 'A single-wall kitchen is the simplest and most budget-friendly layout. Use tall units at one end to make up for the lack of counters and keep the wall tidy with slim upper cabinets and organizers. It is perfect for studios, compact 1 BHKs and rental apartments.' },
      { h: 2, text: 'Island & breakfast counter' },
      { p: 'An island adds prep space, storage and seating — but needs at least 3 ft of circulation on every side and careful planning for hob, sink and power points. Add a breakfast ledge if you like casual meals or hosting. This is our most premium kitchen layout.' },
      { h: 2, text: 'Next step' },
      { p: 'Every layout looks different once it is fitted to your actual measurements. Share your floor plan or book a free site visit — we will bring layout options and a 3D lookbook so you can compare before deciding.' },
    ]),
  },
  {
    title: 'Hinged or Sliding Wardrobe: Which Should You Choose?',
    slug: 'hinged-vs-sliding-wardrobe',
    category: 'room-guides',
    excerpt:
      'Hinged and sliding wardrobes both solve storage — but they suit different rooms, budgets and habits. Here is how to choose.',
    quickAnswer:
      'Choose a hinged wardrobe when you have enough clearance for doors to open and want full access plus lower cost; choose a sliding wardrobe when floor space is tight, the bedroom is narrow, or you want a sleek full-height look with mirrors. A walk-in wardrobe is best when you have a dedicated dressing room.',
    keyTakeaways: [
      'Hinged wardrobes cost less and open the entire interior at once',
      'Sliding wardrobes save door-swing space and suit compact bedrooms',
      'Sliding tracks and soft-close mechanisms are worth the upgrade',
      'Hinged wardrobes allow deeper interior storage above the door line',
      'Walk-in wardrobes need a dedicated room but add dressing comfort',
    ],
    faqQuestions: ['What warranty do I get on my interiors?', 'Can I customise a package or design only a few rooms?'],
    readTimeMinutes: 4,
    isFeatured: false,
    content: lexicalDoc([
      { p: 'Wardrobes are the workhorses of your bedroom. Picking between hinged and sliding doors comes down to space, access and finish.' },
      { h: 2, text: 'Hinged wardrobes' },
      { p: 'Hinged shutters give you full, at-a-glance access to the whole wardrobe, including loft storage and deep corners. They are simpler to build, cost less per sq.ft and work with almost any finish — laminate, acrylic, membrane or veneer. You need about 2.5–3 ft of clear space in front of each door, so they suit rooms where the bed or furniture does not block the wardrobe wall.' },
      { h: 2, text: 'Sliding wardrobes' },
      { p: 'Sliding wardrobes open without taking any floor space — a big advantage in compact bedrooms, especially where the bed faces the wardrobe. Modern soft-close tracks make them smooth and quiet, and mirror or fluted-glass panels add a designer touch while making the room feel larger. They typically cost slightly more than hinged wardrobes because of the track system.' },
      { h: 2, text: 'Walk-in wardrobes' },
      { p: 'If you have a spare room or a large master bedroom, a walk-in wardrobe turns clutter into a daily ritual: hanging zones, fold shelves, accessory trays, a dresser and full-length lighting. It is a Luxe package feature and needs careful planning at the layout stage.' },
      { h: 2, text: 'Our recommendation' },
      { p: 'In most Nagercoil apartments with 2–3 bedrooms, hinged wardrobes with loft storage in the guest room and a sliding wardrobe in the master bedroom strike the best balance. Our designers will measure your rooms and show both options in your 3D lookbook.' },
    ]),
  },
  {
    title: 'How Our Design Lookbook Works: From 3D Renders to Handover',
    slug: 'design-lookbook-process',
    category: 'studio-notes',
    excerpt:
      'Every Jacob project starts with a personalised Design Lookbook. Here is what it contains, how we create it and why it makes your interiors predictable, on budget and on time.',
    quickAnswer:
      'A Design Lookbook is a personalised digital booklet for your project: room-by-room 3D renders of your actual spaces, material and finish boards, a furniture layout and an itemised quote. You review and approve it before any work begins, so what we build matches what you saw.',
    keyTakeaways: [
      'The lookbook is created after a free site visit and measurement',
      'It includes 3D renders, material boards, layouts and an itemised quote',
      'You approve the lookbook before production begins',
      'Premium and Luxe packages add a VR walkthrough',
      'One project manager uses the lookbook to keep the build on track',
    ],
    faqQuestions: ['How does the Design Lookbook work?', 'Do you provide 3D visualisation before starting work?', 'How long does a full home interior take?'],
    readTimeMinutes: 5,
    isFeatured: true,
    content: lexicalDoc([
      { p: 'Most interior disappointments come from surprises — a colour that looked different, a wardrobe that did not fit, a cost that crept up. Our Design Lookbook exists to remove those surprises.' },
      { h: 2, text: 'Step 1 — Site visit, measurement and brief' },
      { p: 'We visit your home, take detailed measurements, check natural light and electrical points, and listen to how you live. Do you cook daily? Where do the kids study? Which corner gets the morning sun? These answers shape the design.' },
      { h: 2, text: 'Step 2 — 3D renders and room-by-room design' },
      { p: 'Our designers and 3D visualisers build your rooms in software: the kitchen layout, wardrobe elevations, TV wall, false ceiling and lighting. You see photoreal renders of your own rooms — not magazine pictures — with colours, textures and lighting.' },
      { h: 2, text: 'Step 3 — Material and finish boards' },
      { p: 'We match each render with physical samples: laminate and veneer swatches, paint shades, countertop stones, edge profiles and hardware. You can touch and feel the finishes at the studio before choosing.' },
      { h: 2, text: 'Step 4 — Layout and itemised quote' },
      { p: 'Your lookbook includes the furniture layout and an itemised quote listing every inclusion, exclusion and credit. If you want to swap an item or upgrade a room, we recalculate the quote live, so you always know the effect on your budget.' },
      { h: 2, text: 'Step 5 — Approval, build and handover' },
      { p: 'Once you sign off, the same lookbook becomes our site team’s bible. Your project manager tracks every item against it, shares progress updates, and closes a snag list before handover. The result is the room you approved — built, fitted and styled.' },
    ]),
  },
  {
    title: 'False Ceiling Designs for Indian Homes: Types, Costs & Ideas',
    slug: 'false-ceiling-designs-cost',
    category: 'design-ideas',
    excerpt:
      'Cove, tray, profile and minimalist false ceilings — what they look like, where they work best and what they cost per sq.ft in 2026.',
    quickAnswer:
      'Popular false ceiling designs include cove ceilings with hidden LED lighting, tray ceilings with a raised centre, profile-lit minimal ceilings and zoned ceilings over living and dining areas. Rates start around ₹75–₹60 per sq.ft depending on design, material and lighting, and are quoted separately from your interior package.',
    keyTakeaways: [
      'False ceilings hide wiring, add layered lighting and make rooms feel taller',
      'Cove ceilings use indirect LED strips for a warm, soft glow',
      'Tray ceilings add depth over the living and dining areas',
      'Keep ceiling heights above 8.5–9 ft to avoid a cramped feel',
      'Plan AC vents, fans and light points before the ceiling is built',
    ],
    faqQuestions: ['How much does interior design cost in Nagercoil?', 'Do you provide 3D visualisation before starting work?'],
    readTimeMinutes: 5,
    isFeatured: false,
    content: lexicalDoc([
      { p: 'A well-designed false ceiling does more than decorate the top of your room — it hides wiring, carries layered lighting and makes the whole space feel finished. Here are the styles we design most often in Nagercoil homes.' },
      { h: 2, text: 'Cove ceilings' },
      { p: 'A recessed edge with a hidden LED strip washes light gently over the wall. Cove ceilings are warm, forgiving and ideal for bedrooms and living rooms. Pair them with a slim profile light in the centre for everyday brightness.' },
      { h: 2, text: 'Tray ceilings' },
      { p: 'A central panel sits slightly higher (or lower) than the perimeter, creating a tray effect. This works beautifully in living and dining areas and gives you space for one or two designer pendant lights.' },
      { h: 2, text: 'Minimal profile-lit ceilings' },
      { p: 'Clean, flat ceilings with linear profile lights along the edges suit contemporary homes and budget renovations. They look sharp in compact rooms and keep the height feeling open.' },
      { h: 2, text: 'What it costs' },
      { p: 'Our false ceiling workmanship starts around ₹75 per sq.ft for a cove-and-tray design, with profile lighting quoted by running foot. Gypsum and POP are the most common materials; your lookbook will specify the exact design, lighting points and finish before work begins.' },
      { h: 2, text: 'Planning tips' },
      { p: 'Plan your ceiling with your electrical and AC points in one go. Avoid lowering the ceiling too much if your slab height is under 9 ft. And always see the lighting layout in your 3D lookbook before approval — it is much easier to change a light position there than on site.' },
    ]),
  },
  {
    title: 'Small Bedroom Storage Ideas That Actually Work',
    slug: 'small-bedroom-storage-ideas',
    category: 'design-ideas',
    excerpt:
      'From loft wardrobes to hydraulic storage beds, here are practical storage ideas for compact bedrooms in Nagercoil apartments and independent homes.',
    quickAnswer:
      'To maximise storage in a small bedroom, build wardrobes up to the ceiling with a loft, choose a hydraulic storage bed or drawers under the bed, use a mirror-finish sliding wardrobe, and add a slim study or dressing unit on the wall. Keep the circulation path clear and use light colours to make the room feel larger.',
    keyTakeaways: [
      'Go vertical: full-height wardrobes with a loft use space you already have',
      'A hydraulic storage bed replaces a bulky cupboard',
      'Sliding doors and mirrors save floor space and add depth',
      'Multi-purpose units — study table plus wardrobe — fit compact rooms',
      'Light finishes and good lighting make small rooms feel open',
    ],
    faqQuestions: ['How do I book a free design consultation?', 'What is included in the Essential, Premium and Luxe packages?'],
    readTimeMinutes: 4,
    isFeatured: false,
    content: lexicalDoc([
      { p: 'Small bedroom does not have to mean low storage. With a little planning, you can fit more in than you think — without making the room feel cramped.' },
      { h: 2, text: 'Go up, not out' },
      { p: 'Build your wardrobe from floor to ceiling and add a loft for suitcases and winter bedding. Upper storage only holds things you use a few times a year — perfect for luggage, extra blankets and festive decor.' },
      { h: 2, text: 'Use the space under the bed' },
      { p: 'A hydraulic storage bed lifts at the touch of a finger and swallows the things that usually clutter your cupboards. Drawer beds are a great option for kids’ rooms or guest rooms.' },
      { h: 2, text: 'Choose sliding doors and mirrors' },
      { p: 'In a tight room, sliding wardrobe doors save the 2.5–3 ft you would need for hinged shutters to swing open. A full-length mirror on one door makes the room feel brighter and bigger.' },
      { h: 2, text: 'Combine functions' },
      { p: 'A wardrobe that extends into a study desk or a bedside shelf, a foyer console that doubles as a shoe rack, and open cubbies with pull-out bins are all small moves that add a lot of practical storage.' },
      { h: 2, text: 'Keep the palette light' },
      { p: 'Light laminates, soft whites and warm woods reflect light and make compact rooms feel airier. Add depth with a single darker accent — a headboard panelling or a fluted panel behind the bed — rather than darkening every surface.' },
      { p: 'Want a room-wise plan for your small bedroom? Book a free consultation at our Nagercoil studio — we will bring options and show them in 3D before you commit.' },
    ]),
  },
]

/* ------------------------------------------------------------------ */
/* Jobs                                                                */
/* ------------------------------------------------------------------ */

export const JOBS = [
  {
    title: 'Interior Designer',
    slug: 'interior-designer',
    department: 'Design',
    location: 'Nagercoil',
    employmentType: 'full-time',
    experience: '2–5 years',
    salaryRange: '₹25,000–₹45,000 per month',
    requirements: [
      'Degree / diploma in Interior Design, Architecture or a related field',
      'Hands-on experience with space planning, modular kitchens and wardrobes',
      'Proficiency in AutoCAD, SketchUp and 3ds Max or similar 3D tools',
      'Strong client communication skills in Tamil and English',
      'Portfolio showing residential or commercial interior projects',
    ],
    description: lexicalDoc([
      { p: 'As an Interior Designer at Jacob Design Studio, you will take projects from the first site visit to the Design Lookbook and see them through to handover. You will work closely with clients, 3D visualisers and our site team to turn briefs into beautiful, buildable interiors.' },
      {
        ul: [
          'Conduct site visits, measurements and client requirement studies',
          'Develop layouts, 3D concepts and material palettes for residential and commercial projects',
          'Present Design Lookbooks to clients and refine them through revisions',
          'Prepare drawings and itemised quotes, and support the project manager during execution',
        ],
      },
    ]),
  },
  {
    title: 'Interior Site Supervisor',
    slug: 'interior-site-supervisor',
    department: 'Projects',
    location: 'Nagercoil',
    employmentType: 'full-time',
    experience: '3+ years',
    salaryRange: '₹22,000–₹35,000 per month',
    requirements: [
      'Experience supervising residential interior and carpentry installations',
      'Ability to read interior drawings, lookbooks and cutting lists',
      'Fluent in Tamil; basic English and WhatsApp reporting',
      'Two-wheeler and willingness to travel across Kanyakumari district and Tirunelveli',
      'Strong attention to finish, alignment and site safety',
    ],
    description: lexicalDoc([
      { p: 'You will be the eyes and ears of our projects on site. Working with the project manager and designers, you will make sure installation matches the approved Design Lookbook — on time, clean and safe.' },
      {
        ul: [
          'Supervise carpentry, electrical, false ceiling and finishing work at client sites',
          'Check measurements, levels and finishes before installation starts',
          'Coordinate material delivery, labour and site access with the project manager',
          'Share daily progress photos and close snag lists before handover',
        ],
      },
    ]),
  },
  {
    title: '3D Visualiser / Render Artist',
    slug: '3d-visualiser',
    department: 'Design',
    location: 'Nagercoil',
    employmentType: 'full-time',
    experience: '1–3 years',
    salaryRange: '₹20,000–₹35,000 per month',
    requirements: [
      'Strong 3ds Max, V-Ray / Corona or Blender skills with Photoshop post-production',
      'Experience rendering interior rooms with realistic lighting and materials',
      'Ability to interpret CAD layouts and design briefs accurately',
      'A portfolio of photoreal interior renders is mandatory',
      'Willingness to learn and iterate quickly with the design team',
    ],
    description: lexicalDoc([
      { p: 'Jacob Design Studio’s Design Lookbook depends on great visuals. As a 3D Visualiser, you will turn layouts and material choices into photoreal renders of our clients’ actual rooms.' },
      {
        ul: [
          'Model rooms from measured drawings and design briefs',
          'Create photoreal lighting, materials and camera compositions',
          'Iterate quickly on client feedback and maintain render quality',
          'Help build the studio’s material and model libraries',
        ],
      },
    ]),
  },
]

/* ------------------------------------------------------------------ */
/* Static pages                                                        */
/* ------------------------------------------------------------------ */

export const PAGES = [
  {
    title: 'About Jacob Design Studio',
    slug: 'about',
    eyebrow: 'Our story',
    heroHeading: 'Designing spaces that define your lifestyle.',
    heroSubheading:
      'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. From the first 3D Design Lookbook to the final styling, we create homes, offices and commercial spaces around the people who use them.',
    content: lexicalDoc([
      { p: 'Jacob Design Studio began with a simple belief: a beautifully designed home should feel personal, not copied from a catalogue. From our Nagercoil studio at Family Plaza on Colachel Main Road, our designers, 3D visualisers and site team have been creating thoughtful interiors for homes across Kanyakumari district and Tirunelveli.' },
      { p: 'What makes us different is how every project starts — with a personalised Design Lookbook. Before a single nail is driven, you see photoreal 3D renders of your actual rooms, touch the materials in our studio and approve an itemised quote. That clarity is why our clients enjoy smooth, on-schedule builds and living in spaces that truly reflect them.' },
      { h: 2, text: 'What we do' },
      {
        ul: [
          'Turnkey home interiors for apartments, independent houses and villas',
          'Modular kitchens in L-shape, parallel, straight-line and island layouts',
          'Hinged, sliding and walk-in wardrobes with intelligent storage',
          'Living room TV units, foyer consoles, dining and crockery units',
          'Pooja mandirs, false ceilings, wall panelling and study tables',
          'Kids rooms, office fit-outs, showrooms, cafés and retail interiors',
          'Architecture, façade design, exteriors and landscape planning',
        ],
      },
      { h: 2, text: 'Our values' },
      { p: 'Quality, transparency, innovation and client satisfaction guide every decision we make. We give you one point of contact from design freeze to handover, share regular progress updates, and stand behind our woodwork with a 5-year warranty on Premium and 10-year warranty on Luxe interiors. Our pricing starts from ₹1,499 per sq.ft, with every inclusion and exclusion listed up front.' },
      { h: 2, text: 'Visit our studio' },
      { p: 'Meet our designers, browse finishes and walk through your 3D lookbook at 10/177K, Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil, Kanyakumari, Tamil Nadu 629201. We are open Monday to Saturday, 9:30 AM to 7 PM, with Sunday visits by appointment. Call +91 93445 55508 to book a free design consultation.' },
    ]),
  },
  {
    title: 'Privacy Policy',
    slug: 'privacy-policy',
    eyebrow: 'Legal',
    heroHeading: 'Privacy Policy',
    heroSubheading: 'How Jacob Design Studio collects, uses and protects the information you share with us.',
    content: lexicalDoc([
      { p: 'This policy explains what information Jacob Design Studio (“we”, “us”) collects when you use this website or contact us for interior design and build services, how we use it, and the choices you have. It is aligned with the Digital Personal Data Protection Act, 2023 (DPDP Act) of India.' },
      { h: 2, text: 'Information we collect' },
      {
        ul: [
          'Contact details you share — name, phone number, WhatsApp number, email address, city and project location.',
          'Project details you tell us — property type, rooms, budget range, timeline and design preferences.',
          'Documents you choose to send — floor plans, photographs of your space and reference images.',
          'Website usage information — pages viewed, buttons clicked and enquiry source (such as UTM parameters), stored with your consent.',
        ],
      },
      { h: 2, text: 'How we use it' },
      {
        ul: [
          'To respond to your enquiry, schedule a site visit or consultation and prepare a design lookbook or quote.',
          'To plan and deliver your project and send service updates on WhatsApp, phone or email.',
          'To improve our website, services and offerings, using aggregated and anonymous insights where possible.',
          'To send occasional updates about our services only if you have agreed to receive them.',
        ],
      },
      { h: 2, text: 'Sharing and storage' },
      { p: 'We do not sell your personal information. We share it only with team members and trusted service providers (such as website hosting, email delivery and analytics) who need it to support our services, and only to the extent required. Your data is stored on secure servers and retained only as long as needed for the purposes above or as required by law.' },
      { h: 2, text: 'Your rights' },
      { p: 'You may ask us for access to, correction or deletion of your personal information, or withdraw consent to be contacted at any time, by writing to info.jacobdesignstudio@gmail.com or calling +91 93445 55508. We will acknowledge and act on verified requests promptly.' },
      { h: 2, text: 'Contact' },
      { p: 'Jacob Design Studio, 10/177K, Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil, Kanyakumari, Tamil Nadu 629201. Email: info.jacobdesignstudio@gmail.com.' },
    ]),
  },
  {
    title: 'Terms of Service',
    slug: 'terms',
    eyebrow: 'Legal',
    heroHeading: 'Terms of Service',
    heroSubheading: 'The terms that apply when you use this website or engage Jacob Design Studio for your project.',
    content: lexicalDoc([
      { p: 'Welcome to the Jacob Design Studio website. By browsing this website or sending an enquiry, you agree to these terms. Project engagements are also governed by the signed quotation and lookbook approval document you receive from us.' },
      { h: 2, text: 'Website information' },
      { p: 'Prices, package rates and timelines shown on this website are indicative and for planning purposes. Final pricing is confirmed in writing after a site visit, measurement and Design Lookbook approval. Images, renders and project descriptions are representative of our work and may vary with materials, lighting and site conditions.' },
      { h: 2, text: 'Enquiries and quotations' },
      { p: 'Submitting an enquiry through our forms or WhatsApp does not create a binding contract. A project begins only when you accept our written quotation and pay the agreed booking advance. Quotations are valid for 15 days unless stated otherwise.' },
      { h: 2, text: 'Payments and changes' },
      { p: 'Projects are billed in milestone-linked installments as set out in your quotation. Changes requested after design freeze or after production begins may change the cost and timeline and will be confirmed in writing before we proceed.' },
      { h: 2, text: 'Design ownership' },
      { p: 'All designs, 3D renders, lookbooks and drawings prepared by Jacob Design Studio remain our intellectual property until full payment, after which you receive the right to use them for your project. Please do not reproduce our creatives without permission.' },
      { h: 2, text: 'Warranty and liability' },
      { p: 'Our workmanship warranty is set out in your quotation and package (5 years on Premium woodwork, 10 years on Luxe woodwork, 2 years on false ceiling workmanship). Warranty does not cover misuse, water damage from plumbing leaks, normal wear, or work by third parties. Our liability is limited to the value of the services supplied.' },
      { h: 2, text: 'Contact' },
      { p: 'Questions about these terms? Email info.jacobdesignstudio@gmail.com or call +91 93445 55508.' },
    ]),
  },
  {
    title: 'Design Partner Programme',
    slug: 'referrals',
    eyebrow: 'Refer & earn',
    heroHeading: 'Share your home. Earn rewards.',
    heroSubheading:
      'Know someone planning their interiors? Introduce them to Jacob Design Studio and earn a reward when their project is signed.',
    content: lexicalDoc([
      { p: 'Most of our projects come from happy clients and friends who recommend us. Our Design Partner Programme is our way of saying thank you: introduce a friend, family member, colleague, real-estate agent or architect to Jacob Design Studio, and earn a reward once their project is signed.' },
      { h: 2, text: 'Who can refer' },
      {
        ul: [
          'Past clients who loved their finished home or office',
          'Friends and family planning interiors in Nagercoil and Kanyakumari',
          'Real-estate partners, architects and civil contractors',
          'Anyone who knows a homeowner, office or showroom owner planning an interior project',
        ],
      },
      { h: 2, text: 'How it works' },
      {
        ul: [
          'Share your friend’s details with our team after checking they are happy to be contacted.',
          'We offer them a free design consultation and site visit.',
          'When their project is confirmed and the booking advance is paid, your reward is processed.',
          'Track your referrals and rewards on WhatsApp with our team.',
        ],
      },
      { h: 2, text: 'Rewards' },
      { p: 'Referral rewards are confirmed in writing at the time of referral and depend on the size and scope of the signed project. Higher-value home and commercial projects earn larger rewards, and repeat referrals are welcome. Ask us for the current programme terms before making a referral.' },
      { h: 2, text: 'How to send a referral' },
      { p: 'WhatsApp or call +91 93445 55508, or email info.jacobdesignstudio@gmail.com with your name, the friend’s contact details (after their consent) and the kind of space they are planning. Our team will take it from there.' },
    ]),
  },
]

export const REDIRECTS = [
  { from: '/packages', to: '/offers', type: '301' },
  { from: '/jobs', to: '/careers', type: '301' },
  { from: '/index.html', to: '/', type: '301' },
]
