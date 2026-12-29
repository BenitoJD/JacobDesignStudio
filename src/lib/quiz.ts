export type StyleName = 'Contemporary' | 'Warm Minimal' | 'Classic Indian' | 'Coastal' | 'Industrial' | 'Luxe'

export type StyleInfo = {
  name: StyleName
  tagline: string
  description: string
  palette: [string, string, string]
  traits: string[]
}

export const STYLE_INFO: Record<StyleName, StyleInfo> = {
  Contemporary: {
    name: 'Contemporary',
    tagline: 'Clean lines, calm neutrals and smart storage.',
    description:
      'A crisp, uncluttered look for modern Indian homes: flat-front cabinetry, handle-less kitchen drawers, neutral walls and a few bold accents. Every piece is planned to hide clutter and make daily routines effortless, from the TV wall to the wardrobes.',
    palette: ['#2F3A38', '#E7E2D9', '#1AA3C8'],
    traits: ['Flat-front modular kitchens', 'Handle-less wardrobes & drawers', 'Neutral walls with bold accents', 'Clean-lined TV units & consoles'],
  },
  'Warm Minimal': {
    name: 'Warm Minimal',
    tagline: 'Soft wood tones, natural textures and quiet comfort.',
    description:
      'A warm, grounded style built around oak and teak finishes, linen upholstery, layered lighting and plenty of breathing space. Think full-height woodgrain wardrobes, a cosy storage bed and uncluttered surfaces that feel calm at the end of the day.',
    palette: ['#E9DFD1', '#B58A62', '#3E3A34'],
    traits: ['Woodgrain & natural veneer', 'Linen and cane textures', 'Layered warm lighting', 'Hidden storage with an open feel'],
  },
  'Classic Indian': {
    name: 'Classic Indian',
    tagline: 'Carved details, rich colours and welcoming traditions.',
    description:
      'A timeless Indian home with a carved pooja mandir, jaali partitions, brass accents and warm woods. Traditional motifs sit alongside modern storage so every room feels rooted, festive and easy to live in through the year.',
    palette: ['#7A2E1D', '#C98A2B', '#2E4B3F'],
    traits: ['Carved pooja mandir & jaali screens', 'Brass and antique finishes', 'Rich, warm colours', 'Traditional motifs with modern storage'],
  },
  Coastal: {
    name: 'Coastal',
    tagline: 'Breezy whites, sea-inspired blues and easy-care finishes.',
    description:
      'Made for homes near the coast: light, airy rooms with aqua and sand accents, moisture-resistant materials and finishes that handle humidity. Breezy living rooms, hardworking kitchens and easy-clean wardrobes stay fresh through every season.',
    palette: ['#EAF1F0', '#6E9C9A', '#D7B98E'],
    traits: ['BWP marine-grade ply & WPC options', 'Sea-blue and sandy neutrals', 'Moisture-resistant finishes', 'Airy, light-filled layouts'],
  },
  Industrial: {
    name: 'Industrial',
    tagline: 'Raw textures, dark accents and honest materials.',
    description:
      'A confident, urban look that celebrates material: concrete-look walls, black metal framing, exposed wood textures and warm Edison lighting. Works beautifully in open living-dining spaces, compact apartments and cafés with a rugged, contemporary edge.',
    palette: ['#2B2B2B', '#7B5B43', '#9C9C98'],
    traits: ['Concrete-look & textured walls', 'Black metal and matte hardware', 'Exposed wood and brick tones', 'Open-plan loft layouts'],
  },
  Luxe: {
    name: 'Luxe',
    tagline: 'High-gloss finishes, statement lighting and hotel-style comfort.',
    description:
      'A polished, indulgent style for villas and dream homes: high-gloss acrylic kitchens, PU-lacquered wardrobes, marble-look counters, layered statement lighting and imported hardware. Every detail is finished to a premium standard and styled like a boutique hotel.',
    palette: ['#1E2A2B', '#C7A76C', '#E8E2D8'],
    traits: ['High-gloss acrylic & PU lacquer', 'Marble-look counters and veneers', 'Statement lighting & brass accents', 'Walk-in wardrobes and bar units'],
  },
}

type QuizQuestion = {
  id: string
  question: string
  hint?: string
  options: {
    label: string
    sub?: string
    swatch?: [string, string]
    scores: Partial<Record<StyleName, number>>
  }[]
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'dream-sunday',
    question: 'Where would you love to spend a slow Sunday at home?',
    hint: 'Go with the room that instantly feels like you.',
    options: [
      {
        label: 'In a clean, clutter-free living room with a sleek TV wall',
        scores: { Contemporary: 3 },
      },
      {
        label: 'In a sunlit corner with a book and chai, surrounded by warm wood',
        scores: { 'Warm Minimal': 3 },
      },
      {
        label: 'In a festive, warmly lit home with family around the dining table',
        scores: { 'Classic Indian': 3 },
      },
      {
        label: 'On a breezy sofa with sea-coloured cushions and open windows',
        scores: { Coastal: 3 },
      },
      {
        label: 'In an open loft-style space with music, dark walls and raw textures',
        scores: { Industrial: 3 },
      },
      {
        label: 'In a hotel-like lounge with glossy finishes and statement lighting',
        scores: { Luxe: 3 },
      },
    ],
  },
  {
    id: 'colour-palette',
    question: 'Which colour palette feels most like you?',
    hint: 'Pick the palette you would happily live with every day.',
    options: [
      {
        label: 'Crisp whites, charcoal and a touch of teal',
        swatch: ['#2F3A38', '#E7E2D9'],
        scores: { Contemporary: 3 },
      },
      {
        label: 'Warm beige, oat and soft honey wood',
        swatch: ['#E9DFD1', '#B58A62'],
        scores: { 'Warm Minimal': 3 },
      },
      {
        label: 'Terracotta, deep marigold and brass',
        swatch: ['#7A2E1D', '#C98A2B'],
        scores: { 'Classic Indian': 3 },
      },
      {
        label: 'Sea-breeze whites, aqua and sand',
        swatch: ['#EAF1F0', '#6E9C9A'],
        scores: { Coastal: 3 },
      },
      {
        label: 'Charcoal, slate grey and raw wood',
        swatch: ['#2B2B2B', '#7B5B43'],
        scores: { Industrial: 3 },
      },
      {
        label: 'Deep emerald, marble white and champagne gold',
        swatch: ['#1E2A2B', '#C7A76C'],
        scores: { Luxe: 3 },
      },
    ],
  },
  {
    id: 'materials',
    question: 'What kind of materials do you love to touch every day?',
    hint: 'Think about the surfaces your hands and eyes meet most.',
    options: [
      {
        label: 'Smooth matte laminates with seamless flat fronts',
        scores: { Contemporary: 3 },
      },
      {
        label: 'Natural wood grain, cane and soft linen',
        scores: { 'Warm Minimal': 3 },
      },
      {
        label: 'Carved wood, jaali patterns and brass inlays',
        scores: { 'Classic Indian': 3 },
      },
      {
        label: 'Moisture-resistant boards with easy-clean laminates',
        scores: { Coastal: 3 },
      },
      {
        label: 'Concrete-look surfaces, metal frames and textured wood',
        scores: { Industrial: 3 },
      },
      {
        label: 'High-gloss acrylic, PU lacquer, veneer and marble-look stone',
        scores: { Luxe: 3 },
      },
    ],
  },
  {
    id: 'kitchen-wardrobe',
    question: 'How do you picture your dream kitchen and wardrobes?',
    hint: 'This is often the biggest investment in your home.',
    options: [
      {
        label: 'Handle-less flat-front kitchen and full-height wardrobes in one calm colour',
        scores: { Contemporary: 3 },
      },
      {
        label: 'Woodgrain wardrobe doors, open shelves and a light oak kitchen with simple hardware',
        scores: { 'Warm Minimal': 3 },
      },
      {
        label: 'Warm wood kitchen with carved detail, brass handles and a tall crockery display',
        scores: { 'Classic Indian': 3 },
      },
      {
        label: 'Breezy whites and aqua kitchen with easy-clean counters and moisture-proof wardrobes',
        scores: { Coastal: 3 },
      },
      {
        label: 'Matte black kitchen with open shelving and loft-style wardrobes',
        scores: { Industrial: 3 },
      },
      {
        label: 'Glossy island kitchen with a breakfast counter and a walk-in wardrobe',
        scores: { Luxe: 3 },
      },
    ],
  },
  {
    id: 'lighting',
    question: 'What lighting makes a room feel just right to you?',
    options: [
      {
        label: 'Bright, even recessed lights with clean lines',
        scores: { Contemporary: 3 },
      },
      {
        label: 'Soft warm lamps and concealed cove lighting',
        scores: { 'Warm Minimal': 3 },
      },
      {
        label: 'Warm golden lights, lanterns and the glow of a pooja lamp',
        scores: { 'Classic Indian': 3 },
      },
      {
        label: 'Airy daylight with sheer curtains and a cool sea breeze',
        scores: { Coastal: 3 },
      },
      {
        label: 'Black track lights and warm Edison pendants',
        scores: { Industrial: 3 },
      },
      {
        label: 'Layered chandeliers, spotlights and glowing wall niches',
        scores: { Luxe: 3 },
      },
    ],
  },
  {
    id: 'lifestyle',
    question: 'Which sentence sounds most like your everyday life?',
    options: [
      {
        label: 'I like tidy, low-maintenance spaces that look sharp every day',
        scores: { Contemporary: 3 },
      },
      {
        label: 'I want a calm, comfortable home where everything has a place',
        scores: { 'Warm Minimal': 3 },
      },
      {
        label: 'Our home is full of family, festivals and cooking together',
        scores: { 'Classic Indian': 3 },
      },
      {
        label: 'We live near the coast and want cool, breezy, easy-care rooms',
        scores: { Coastal: 3 },
      },
      {
        label: 'I work from home or host friends in an open, relaxed space',
        scores: { Industrial: 3 },
      },
      {
        label: 'I love entertaining and want my home to feel like a luxury hotel',
        scores: { Luxe: 3 },
      },
    ],
  },
]

export function scoreQuiz(answers: number[]): { style: StyleName; scores: Record<StyleName, number> } {
  const scores: Record<StyleName, number> = {
    Contemporary: 0,
    'Warm Minimal': 0,
    'Classic Indian': 0,
    Coastal: 0,
    Industrial: 0,
    Luxe: 0,
  }
  QUIZ_QUESTIONS.forEach((q, qi) => {
    const opt = q.options[answers[qi]]
    if (!opt) return
    for (const [style, points] of Object.entries(opt.scores)) {
      scores[style as StyleName] += points || 0
    }
  })
  const style = (Object.keys(scores) as StyleName[]).sort((a, b) => scores[b] - scores[a])[0]
  return { style, scores }
}
