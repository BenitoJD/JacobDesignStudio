import type { Product, ProductCategory } from '@/lib/types'

/* ------------------------------------------------------------------ */
/* Hub editorial copy                                                  */
/* ------------------------------------------------------------------ */

export const HUB_H1 = 'Interiors for Every Room in Your Home'

export const HUB_BANNER = {
  strong: 'Rooms designed around your lifestyle.',
  light: 'Explore our interior collection, room by room.',
}

export const HUB_INTRO =
  'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. Explore our room-wise collection of modular kitchens, wardrobes and beds, living room TV units and foyers, dining storage, decorative features and kids rooms. Every design is made to your measurements, styled to your taste and built to last, with materials and finishes chosen from trusted brands. Your journey starts with a personalised Design Lookbook of 3D renders and material boards, followed by a clear, itemised quote. We design it, build it and hand it over ready to live in, with our own team supervising delivery and installation across Nagercoil, Kanyakumari district and Tirunelveli.'

export const HUB_ROW1 = {
  heading: 'Why Families Choose Jacob Design Studio',
  bullets: [
    'A personalised Design Lookbook with 3D renders of your actual rooms, material and finish boards, and a room-by-room layout.',
    'Modular kitchens, wardrobes, TV walls, pooja units, dining storage and kids rooms, designed around how you really live.',
    'Materials and finishes you can see and touch: BWP and MR plywood, HDHMR, laminates, acrylic, veneer and PU lacquer.',
    'One team from first sketch to final styling, with our own project supervisors on site and clear updates at every stage.',
    'A transparent itemised quote before work begins, with clear inclusions, package options and EMI-friendly planning.',
    'Dedicated installation crews and after-handover support across Nagercoil, Kanyakumari district and Tirunelveli.',
  ],
  cta: 'Book Your Design Lookbook',
}

export const HUB_ROW2 = {
  heading: 'Choose a Ready Design or Customise Every Detail',
  paragraph:
    'Every home is different, so our room collection works two ways. Start with a design from our catalog and we tailor its sizes, storage, colours and finishes to your room, or bring us your floor plan and we create a layout from scratch. Choose from trusted materials and finishes such as matte or glossy laminate, acrylic, veneer, PU lacquer and quartz counters, and see every combination in your Design Lookbook before you commit. Your itemised quote spells out what is included, what is optional and the exact timeline. We handle measuring, manufacturing, delivery, installation and final styling, so you deal with one studio from start to handover. Share your room details and our team will guide you through designs, materials and budget options in a free consultation.',
  cta: 'Get a Quote for Your Home',
}

/* ------------------------------------------------------------------ */
/* Room banners + intros                                               */
/* ------------------------------------------------------------------ */

export const ROOM_CAPTIONS: Record<string, { strong: string; light: string }> = {
  kitchen: { strong: 'Kitchen', light: 'Planned Around How You Cook & Host' },
  bedroom: { strong: 'Bedroom', light: 'Wardrobes, Beds & Smart Storage' },
  'living-room': { strong: 'Living Room', light: 'TV Walls, Foyers & Partitions' },
  'dining-room': { strong: 'Dining Room', light: 'Crockery, Counters & Welcoming Tables' },
  'decorative-units': { strong: 'Decorative Units', light: 'Pooja Mandirs, Ceilings & Wall Features' },
  'kids-room': { strong: 'Kids Room', light: 'Playful, Safe & Clutter-Free Spaces' },
}

export function roomBannerCaption(room: ProductCategory) {
  return (
    ROOM_CAPTIONS[room.slug || ''] || {
      strong: room.name || 'Home Interiors',
      light: 'Designed & Built by Jacob Design Studio',
    }
  )
}

export const ROOM_FALLBACK: Record<string, string> = {
  kitchen:
    'Your kitchen is the busiest room in the home, so we plan every layout around how you cook, store and host. Choose an L-shape, parallel, straight-line or island kitchen with tall units, trolleys, chimneys and easy-clean quartz or granite counters. We help you pick materials and finishes that suit your cooking style and budget, from BWP and MR plywood for wet zones to scratch-resistant laminates and acrylic fronts. Every layout is shown in your Design Lookbook, built to your measurements and installed by our own team with after-handover support.',
  bedroom:
    'Bedrooms should feel calm, restful and organised, so every wardrobe, bed and storage unit is planned around your belongings and daily routine. Pick a hinged, sliding or walk-in wardrobe with dedicated space for Indian clothing, sarees, luggage and extra bedding, or add a hydraulic bed with storage and headboard. We show your room in 3D with your preferred colours and finishes before you approve the quote. Our team builds and installs everything to your approved Design Lookbook, with soft-close hardware options and a 10-year warranty on modular woodwork.',
  'living-room':
    'The living room sets the tone for your home, so we bring together a TV unit, comfortable seating, a welcoming foyer and smart partitions in one cohesive design. Choose wall-mounted TV units with cable management, L-shaped lounge sofas, a foyer console with mirror and storage, or a jaali partition screen that keeps light and air flowing. We match colours, materials and lighting to the way you and your family use the room, from matte laminates to fluted wall panelling. See it all in your Design Lookbook, then let us build, deliver and install every piece.',
  'dining-room':
    'The dining room is where family meals and celebrations happen, so we design storage and furniture that make hosting effortless. Plan a glass-front crockery unit to show off your dinner sets, an eight-seater dining set sized to your family, a bar cabinet and sideboard for glassware, or a storage bench that keeps takeaways and tableware out of sight. Choose wood tones, glass, lighting and finishes that match your home, all visualised in your Design Lookbook. We quote transparently and build and install every piece to fit your room exactly.',
  'decorative-units':
    'The finishing details make a house feel like your home: a carved pooja mandir, a beautifully lit false ceiling, fluted wall panelling behind your TV or bed, and a study table that makes working from home a pleasure. Each piece is designed to suit your room dimensions, your family traditions and your preferred materials and finishes. We share 3D renders and material boards in your Design Lookbook so you can approve every detail before we build. Our team handles installation, finishing touches and a final walkthrough with you.',
  'kids-room':
    'Kids rooms should be playful, safe and easy to keep tidy, while leaving room to grow as your child does. We design complete kids bedroom sets, ergonomic study desks, loft and bunk beds with safe railings and ladders, and toy storage with a cosy reading nook. Materials are chosen for low emissions, smooth rounded edges and easy-clean finishes, with colours and themes your child will love. Every layout is planned to free up floor space for play and shown in your Design Lookbook before we build and install it.',
}

export function roomIntro(room: ProductCategory): string {
  const base = (room.description || '').trim()
  const fallback = ROOM_FALLBACK[room.slug || ''] || ''
  if (base.length >= 480) return base
  if (!base) return fallback || room.tagline || ''
  return fallback ? `${base.replace(/\s+$/, '')} ${fallback}` : base
}

/* ------------------------------------------------------------------ */
/* Room-type intros (24 types across 6 rooms)                           */
/* ------------------------------------------------------------------ */

export const TYPE_COPY: Record<string, string> = {
  /* Kitchen */
  'l-shape-kitchen':
    'An L-shape kitchen makes smart use of two adjoining walls and the corner between them, giving you room for washing, chopping and cooking in an easy flow. We plan base and wall units, tall units and corner carousels so every utensil, spice jar and appliance has a home. Add a quartz or granite counter, a chimney and your choice of laminate or acrylic fronts, all visualised in your Design Lookbook before we build and install it.',
  'parallel-kitchen':
    'A parallel kitchen places two counter runs opposite each other, so one side handles washing and the other handles cooking, with storage on both walls. It is a practical, efficient layout for busy Indian kitchens and narrow rooms alike. We customize unit widths, tall pantries, trolleys and loft storage, then match your counter, backsplash and finishes to the rest of your home. See the full layout in 3D with a transparent quote before work starts.',
  'straight-kitchen':
    'A straight-line kitchen brings everything onto one clean wall, ideal for compact apartments, open living spaces and utility corners. We make the most of the height with full-height tall units, lofts and clever drawer organisers so you never run out of storage. Choose easy-clean laminates, a durable counter and the chimney and hob set-up that suits your cooking. Your Design Lookbook shows exactly how the units fit your wall before we build and install.',
  'island-kitchen':
    'An island kitchen with breakfast counter turns your kitchen into the heart of an open home, with extra prep space, storage below and a casual spot for morning tea or quick meals. We design the island to suit your room size, with a counter overhang for stools and practical power and lighting points. Pick your finishes, counter material and seating style, see it in your Design Lookbook, and let our team build and install the complete kitchen.',
  /* Bedroom */
  'hinged-wardrobe':
    'A hinged wardrobe with loft gives you full-height storage with doors that open wide so you can see everything at a glance. Inside, we plan hanging rods, saree shelves, drawers, lockers and adjustable shelves around your clothes and luggage, and finish the outside with laminate, acrylic, veneer or mirror. The loft above makes use of space up to the ceiling. Your layout and finishes are approved in your Design Lookbook before we build and install.',
  'sliding-wardrobe':
    'A sliding door wardrobe is a space-saving solution that needs no door swing clearance, making it ideal for tight bedrooms and walkways. We design the internal compartments for your clothing, accessories and bedding, and finish the sliding doors in laminate, mirror, glass or a mix that suits your room. Soft-close tracks are chosen for smooth, quiet daily use. See the exact elevation in your Design Lookbook, then we build and install it to fit your wall.',
  'walk-in-wardrobe':
    'A walk-in wardrobe system turns a spare corner or dressing room into a boutique-style storage space for your entire wardrobe. We plan open hanging sections, shelving for folded clothes, drawers for accessories, luggage lofts and a vanity or island if space allows. Lighting, mirrors and premium finishes come together in a layout designed around your daily routine. Approve the 3D renders and material board in your Design Lookbook, and our team builds, fits and styles it.',
  'bed-storage':
    'A hydraulic bed with storage and headboard gives your bedroom a centrepiece that also hides extra bedding, suitcases and seasonal clothes. The lift-up mechanism makes the large under-bed storage easy to access, while the upholstered or panelled headboard adds comfort and style. We size the bed to your room, recommend a firm, supportive mattress option and match the finish to your wardrobe. See it in 3D in your Design Lookbook and let us deliver and install it.',
  /* Living Room */
  'tv-units':
    'A wall-mounted TV unit keeps your living room feeling open and tidy, with a sleek console, display shelves and cable management hidden out of sight. We design the unit to suit your TV size, wall width and storage needs, with drawers for remotes and devices and a matching backdrop in laminate, veneer or fluted wall panelling. See the proportions on your actual wall in your Design Lookbook, then we build, install and finish it.',
  'sofa-sets':
    'An L-shape lounge sofa brings family and guests together in comfort, with a chaise to stretch out and plenty of room for everyone. Choose your size, fabric or leatherette finish, cushion firmness and colour palette to match your living room. We help you plan the seating layout around your TV unit, coffee table and circulation space. Your Design Lookbook shows the complete room in 3D, and our team coordinates delivery and placement on site.',
  'foyer-console':
    'A foyer console and mirror unit makes your entrance welcoming and practical from the first step inside. We design a slim console with drawers or shoe storage below, a statement mirror above and space for keys, helmets and everyday essentials. Finishes, lighting and proportions are matched to your entryway so it looks like a designed space, not an afterthought. Approve the look in your Design Lookbook, then we build and install it.',
  'partition-screens':
    'A jaali partition screen divides your living and dining areas without blocking light or ventilation, adding privacy and a beautiful design feature at once. We design the pattern, frame and size to suit your room, in wood, MDF, WPC or metal-look finishes that match your palette. Openings let air and daylight move freely while the screen defines each zone. See the pattern and scale in your Design Lookbook before our team builds and fits it on site.',
  /* Dining Room */
  'crockery-units':
    'A glass-front crockery unit displays your dinner sets, glassware and serving pieces while protecting them from dust, with drawers and closed storage below for everyday items. We plan the shelves, plate racks, lighting and glass doors around your collection and match the finish to your dining table and kitchen. Built to suit your wall, it becomes the highlight of your dining room. Preview it in your Design Lookbook, then we build and install it.',
  'dining-sets':
    'An eight-seater dining set gives your family and guests plenty of room to sit, eat and celebrate together. We help you choose the table size and shape for your dining room, with sturdy solid wood or engineered construction, a matching finish and comfortable chairs in your preferred fabric or leatherette. Space for movement around the table is planned carefully. See your dining room with the set in your Design Lookbook before we deliver and assemble it.',
  'bar-sideboard':
    'A bar cabinet and sideboard adds a touch of entertaining flair to your dining room, with dedicated space for bottles, glassware, bar tools and serving dishes. We design a pull-out or open bar section, a sturdy counter top and closed storage for cutlery and table linen, finished to match your dining furniture. Lighting inside the cabinet is optional and adds a warm evening glow. Approve the design in your Design Lookbook, then we build and install it.',
  'dining-storage':
    'A dining bench with storage console solves two problems at once: extra seating for family and guests, and a neat place to tuck away tableware, board games and everyday clutter. We design the bench size, cushion comfort and storage access around your dining table and room layout. Choose finishes that match your other furniture and fabrics that suit your family. See it in your Design Lookbook and let our team build, deliver and place it.',
  /* Decorative Units */
  'pooja-units':
    'A carved pooja mandir unit brings devotion and craftsmanship together in the heart of your home. We design the mandir size, shelf height, doors, drawers and carved detailing around your family traditions and the idols you keep. Warm wood tones, brass accents, dedicated lighting and a clean, auspicious placement are planned with care. Preview the mandir in your Design Lookbook and we will build, finish and install it with respect for every detail.',
  'false-ceilings':
    'A cove and tray false ceiling adds depth, hidden lighting and a finished look to your living room, bedrooms, dining area and corridors. We design the ceiling profile and lighting layout to work with your room height and AC or fan placement, using quality gypsum, ply or POP alternatives. Warm cove lighting can transform the mood of your room at night. See the design and lighting plan in your Design Lookbook before our team installs and finishes it on site.',
  'wall-panelling':
    'Fluted wall panelling turns a plain wall into a textured feature, perfect behind your TV, bed headboard or dining console. We design the fluted profile, panel width and finish to match your room, using materials that suit your budget and climate. Panelling can also conceal wiring and protect walls from everyday wear. Preview the exact wall in your Design Lookbook, then we supply, install and finish it cleanly on site.',
  'study-tables':
    'A study table with bookshelf gives you a dedicated, organised spot for working, studying and pursuing hobbies at home. We design the desk depth, cable management, drawers and shelving around your laptop, books and equipment, keeping the surface free for focused work. Choose finishes and sizes that suit your room, with optional lighting and a matching chair. See it in your Design Lookbook and let us build and install it to fit your space.',
  /* Kids Room */
  'kids-bedroom':
    'A complete kids bedroom set brings together the bed, wardrobe, study space and storage in one coordinated, playful design. We plan the layout to free up floor space for play, choose child-safe rounded edges and durable, easy-clean materials, and pick colours and themes that grow with your child. Every piece is sized to your room and built for daily life with children. Preview the whole room in your Design Lookbook before we build and install it.',
  'study-desk':
    'An ergonomic kids study desk supports good posture and better concentration during homework and online classes. We design the desk height, storage shelves and drawered space around your child, with rounded corners, sturdy construction and sensible cable access. Writing surfaces, pen trays and a pin board can be customised to their interests. Your Design Lookbook shows how the desk fits in the room, and our team delivers and installs it with safe, child-friendly fittings.',
  'loft-bunk':
    'A loft bed with bunk and ladder gives two children their own sleeping space within one room footprint, leaving room below for study and play. We design sturdy frames, safe railings, wide steps with grip and storage drawers so the layout feels spacious and secure. Construction is planned around your ceiling height and room doors or windows. See the full arrangement in your Design Lookbook and let our team build, deliver and assemble it carefully on site.',
  'toy-storage':
    'A toy storage unit with reading nook keeps playthings organised and gives your child a cosy corner to curl up with a book. We design open low shelves and bins that little hands can reach, a cushioned seat and a small light, all in child-friendly finishes with rounded edges. The unit can be sized to fit under a window or beside the bed. Preview it in your Design Lookbook before we build and install it.',
}

export function typeIntro(type: ProductCategory, roomName?: string | null): string {
  const desc = (type.description || '').trim()
  if (desc.length >= 220) return desc
  const mapped = TYPE_COPY[type.slug || '']
  if (desc.length > 40) {
    return mapped ? `${desc.replace(/\s+$/, '')} ${mapped}` : desc
  }
  if (mapped) return mapped
  const tagline = type.tagline ? `${type.tagline}. ` : ''
  const scope = roomName ? roomName.toLowerCase() : 'this interior range'
  return `${tagline}Every design in our ${scope} collection is planned around your home, your measurements and your daily lifestyle. Choose your materials and finishes, see your space in a 3D Design Lookbook and let Jacob Design Studio build and install every piece with a transparent itemised quote.`
}

export function productDescription(product: Product, type: ProductCategory, room: ProductCategory): string {
  const desc = (product.description || '').trim()
  if (desc) return desc
  const base = (product.shortDescription || type.tagline || '').trim()
  const intro = base ? `${base.replace(/[.\s]+$/, '')}. ` : ''
  const family = room.name ? ` for your ${room.name.toLowerCase()}` : ''
  return `${intro}This ${(product.name || type.name || 'design').toLowerCase()}${family} is designed and built by Jacob Design Studio to suit your room, your storage needs and your chosen finishes. Every piece is made to your measurements, finished to your approved material board and installed by our own team across Nagercoil, Kanyakumari district and Tirunelveli. Share your room details for a personalised Design Lookbook and a transparent itemised quote.`
}
