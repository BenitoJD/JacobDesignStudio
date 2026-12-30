import type { AgentServices } from './types'

/** Hermetic mock services for `AGENT_MOCK=1` local runs and demos (no network, no images). */
export function createMockServices(): AgentServices {
  const plan = {
    topic: 'Planning a modular kitchen in Nagercoil: layouts, storage and budget',
    angle: 'How L-shape, parallel and straight kitchen layouts differ in storage, workflow and cost for Nagercoil homes',
    whyNow: 'Homeowners in Nagercoil and Kanyakumari are comparing modular kitchen quotes for new builds and renovations, and a clear layout plan keeps budgets and timelines realistic.',
    keywords: ['modular kitchen Nagercoil', 'L-shape kitchen cost', 'parallel kitchen design', 'interior design cost Kanyakumari'],
    imageQueries: ['modern modular kitchen interior with L-shape counter', 'bright parallel kitchen with tall units and window'],
    sourceUrls: ['https://example.com/guides/modular-kitchen-layouts', 'https://example.com/guides/interior-design-cost-nagercoil'],
  }

  const article = {
    title: 'Modular Kitchen Layouts in Nagercoil: L-Shape vs Parallel vs Straight',
    slug: 'modular-kitchen-layouts-nagercoil-l-shape-parallel-straight',
    excerpt:
      'A practical guide to choosing between L-shape, parallel and straight modular kitchens for Nagercoil homes, covering storage, workflow, finishes and budget.',
    quickAnswer:
      'An L-shape kitchen suits compact corner spaces and keeps the sink and hob on adjacent counters, a parallel kitchen gives the most counter and storage space for two cooks, and a straight kitchen fits narrow rooms or open kitchens. Choose based on your room dimensions, cooking routine and budget, then confirm the layout in a 3D Design Lookbook before work begins.',
    keyTakeaways: [
      'Measure the room and note window, door and plumbing positions before choosing a layout.',
      'L-shape kitchens work well in compact corners; parallel kitchens suit two-cook households; straight kitchens fit narrow rooms.',
      'Plan tall units and drawers around daily storage needs, not just shutters.',
      'Fixed-price package offers start from ₹5.99 Lac* (Essential Interiors, 2 BHK), with Premium Interiors at ₹10.99 Lac* and Luxe Interiors at ₹15.99 Lac* for a 3 BHK; GST extra, with the final quote after site measurement and Design Lookbook approval.',
    ],
    categorySlug: 'room-guides',
    heroImageQuery: 'modern modular kitchen interior with L-shape counter',
    inlineImageQuery: 'bright parallel kitchen with tall units and window',
    inlineImageCaption: 'A parallel layout keeps the sink and hob on separate runs with tall storage at one end.',
    seoTitle: 'Modular Kitchen Layouts in Nagercoil: L-Shape vs Parallel',
    seoDescription:
      'Compare L-shape, parallel and straight modular kitchen layouts for Nagercoil homes: storage, workflow, materials and indicative package costs.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Most kitchen planning conversations in Nagercoil start with the same question: will an L-shape fit, or is a parallel kitchen better? The answer depends less on trends and more on your room dimensions, how many people cook, and where the window, plumbing and door sit.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Start with the room, not the photographs',
      },
      {
        type: 'paragraph',
        text: 'Measure the clear wall lengths, note the window and door swings, and mark the plumbing and electrical points. In a compact Nagercoil home, a 7-foot wall can comfortably hold a straight run, while a corner with two 8-foot walls opens up an L-shape. A parallel kitchen needs at least two facing walls with a clear walkway between them.',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'L-shape: good corner use, natural triangle between sink, hob and fridge.',
          'Parallel: maximum counter and storage, ideal when two people cook together.',
          'Straight: simplest layout for narrow rooms, open kitchens and tight budgets.',
          'Island: needs generous floor area and works best with a breakfast counter.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        heading: 'Plan drawers around what you actually store',
        body: 'Before choosing shutters, list your heavy pans, spice bottles, pressure cookers and dry provisions. Deep drawers and pull-out baskets usually earn their cost faster than extra wall cabinets.',
      },
      {
        type: 'quote',
        quote: 'A good kitchen layout feels obvious only after it is planned around your daily cooking routine.',
        attribution: 'Jacob Design Studio Team',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Materials, finishes and budget for coastal homes',
      },
      {
        type: 'paragraph',
        text: 'In Kanyakumari district, coastal humidity makes material choices matter. BWP or MR plywood with a quality laminate or acrylic finish is easier to maintain than untreated timber in wet zones. Jacob Design Studio’s fixed-price package offers are Essential Interiors at ₹5.99 Lac* for a 2 BHK, Premium Interiors at ₹10.99 Lac* and Luxe Interiors at ₹15.99 Lac* for a 3 BHK — for the listed scope, GST extra. Your final quote is itemised after site measurement and Design Lookbook approval, where you can see 3D renders of your actual rooms and compare material boards.',
      },
      {
        type: 'ctaBanner',
        heading: 'Planning a modular kitchen in Nagercoil?',
        body: 'Book a free consultation and see your kitchen layout in a personalised 3D Design Lookbook before you commit.',
        buttonLabel: 'Book a free consultation',
        buttonHref: '/contact',
      },
    ],
    sourceUrls: ['https://example.com/guides/modular-kitchen-layouts', 'https://example.com/guides/interior-design-cost-nagercoil'],
  }

  return {
    model: 'mock',
    research: {
      async collect() {
        return {
          signals: [
            {
              title: 'Modular kitchen layouts explained for Indian homes',
              url: 'https://example.com/guides/modular-kitchen-layouts',
              source: 'Example Guides',
              snippet: 'L-shape, parallel and straight layouts each suit different room sizes and cooking routines.',
              kind: 'search',
            },
            {
              title: 'What interior design costs in Nagercoil in 2026',
              url: 'https://example.com/guides/interior-design-cost-nagercoil',
              source: 'Example Guides',
              snippet: 'Fixed-price interior packages are quoted for the listed room-by-room scope, with final costs confirmed after site measurement and Design Lookbook approval.',
              kind: 'search',
            },
          ],
          articles: [
            {
              title: 'Modular kitchen layouts explained for Indian homes',
              url: 'https://example.com/guides/modular-kitchen-layouts',
              source: 'Example Guides',
              text: 'Homeowners in Nagercoil and Kanyakumari often compare L-shape, parallel and straight modular kitchen layouts. Measure wall lengths, window and door positions and plumbing points first. Plan drawers and tall units around daily storage, choose moisture-resistant boards for coastal humidity, and confirm finishes in a lookbook.',
            },
          ],
        }
      },
    },
    llm: {
      async generate(request) {
        if (request.step === 'plan') return JSON.stringify(plan)
        return JSON.stringify(article)
      },
    },
    images: {
      async findImage() {
        return null
      },
    },
  }
}
