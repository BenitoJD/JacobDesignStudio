import type { HomePage, Media, Video } from '@/payload-types'
import { one } from './relations'

export type HomeStepIcon = 'design' | 'drawing' | 'factory' | 'delivery' | 'handover'

export type HomeBlock =
  | {
      type: 'hero'
      autoplay: boolean
      slides: { image: Media | null; title: string; badge?: string | null; note?: string | null; href?: string | null }[]
    }
  | { type: 'stats'; heading: string }
  | {
      type: 'packages'
      heading: string
      intro?: string | null
      limit: number
      ctaLabel?: string | null
      ctaHref?: string | null
    }
  | { type: 'rooms'; heading: string; ctaLabel?: string | null; ctaHref?: string | null }
  | {
      type: 'process'
      headingPrefix: string
      headingAccent: string
      note?: string | null
      steps: { title: string; icon: HomeStepIcon }[]
    }
  | {
      type: 'editorial'
      rows: {
        heading: string
        body: string
        image: Media | null
        imageCaption?: string | null
        ctaLabel?: string | null
        ctaHref?: string | null
      }[]
    }
  | { type: 'testimonials'; countLabel?: string | null; title: string; limit: number }
  | { type: 'video'; enabled: boolean; video: Video | null; description?: string | null }
  | {
      type: 'factory'
      heading: string
      body: string
      checklist: string[]
      ctaLabel?: string | null
      ctaHref?: string | null
      images: { image: Media | null; caption?: string | null }[]
    }
  | { type: 'blogs'; heading: string; buttonLabel?: string | null; buttonHref?: string | null; limit: number }

export const DEFAULT_FACTORY_CHECKLIST = [
  'Design Lookbook',
  '3D renders & walkthroughs',
  'Material & finish library',
  'Modular kitchens & wardrobes',
  'Site execution & quality checks',
  'Styling & handover',
]

const DEFAULT_STUDIO_BODY =
  'Our Nagercoil studio brings together the design team, a material and finish library and our quality checks under one roof. Every project starts with a Design Lookbook and 3D walkthrough, then moves to modular kitchens, wardrobes and furniture crafted with the right materials and finishes.\n\nBefore handover, our team inspects every unit, coordinates site installation and styles the space. Visit the studio to meet the designers, feel the finishes and see the craft in person.'

/** Turn the saved Payload Home Page global into a predictable, render-ready list of blocks. */
export function normalizeHomeBlocks(doc: HomePage | null | undefined): HomeBlock[] {
  const sections = doc?.sections
  if (!sections?.length) return []
  const out: HomeBlock[] = []
  for (const b of sections) {
    switch (b.blockType) {
      case 'hero':
        out.push({
          type: 'hero',
          autoplay: b.autoplay !== false,
          slides: (b.slides || []).map((s) => ({
            image: one(s.image),
            title: s.title,
            badge: s.badge,
            note: s.note,
            href: s.href || '/offers',
          })),
        })
        break
      case 'stats':
        out.push({ type: 'stats', heading: b.heading || 'Interior Design & Build in Nagercoil' })
        break
      case 'packages':
        out.push({
          type: 'packages',
          heading: b.heading || 'Our Packages',
          intro: b.intro,
          limit: b.limit ?? 3,
          ctaLabel: b.ctaLabel || '',
          ctaHref: b.ctaHref || '/offers',
        })
        break
      case 'rooms':
        out.push({
          type: 'rooms',
          heading: b.heading || 'Explore Our Rooms',
          ctaLabel: b.ctaLabel || 'Book a Free Consultation',
          ctaHref: b.ctaHref || '/contact',
        })
        break
      case 'process':
        out.push({
          type: 'process',
          headingPrefix: b.headingPrefix || 'From First Sketch to',
          headingAccent: b.headingAccent || 'Your Finished Space*',
          note: b.note,
          steps:
            b.steps?.length
              ? b.steps.map((s) => ({ title: s.title, icon: (s.icon || 'design') as HomeStepIcon }))
              : DEFAULT_PROCESS_STEPS,
        })
        break
      case 'editorial':
        out.push({
          type: 'editorial',
          rows: (b.rows || []).map((r) => ({
            heading: r.heading,
            body: r.body,
            image: one(r.image),
            imageCaption: r.imageCaption,
            ctaLabel: r.ctaLabel || null,
            ctaHref: r.ctaHref || '/contact',
          })),
        })
        break
      case 'testimonials':
        out.push({
          type: 'testimonials',
          countLabel: b.countLabel || null,
          title: b.title || 'Spaces Designed & Delivered',
          limit: b.limit ?? 6,
        })
        break
      case 'video':
        out.push({
          type: 'video',
          enabled: b.enabled !== false,
          video: one(b.video),
          description: b.description,
        })
        break
      case 'factory':
        out.push({
          type: 'factory',
          heading: b.heading || 'Inside our Nagercoil studio, where every detail is crafted',
          body: b.body || DEFAULT_STUDIO_BODY,
          checklist: b.checklist?.length ? b.checklist.map((c) => c.text) : DEFAULT_FACTORY_CHECKLIST,
          ctaLabel: b.ctaLabel || 'Book a Free Consultation',
          ctaHref: b.ctaHref || '/contact',
          images: (b.images || []).map((i) => ({ image: one(i.image), caption: i.caption })),
        })
        break
      case 'blogs':
        out.push({
          type: 'blogs',
          heading: b.heading || 'Interior Design Guides & Studio Notes',
          buttonLabel: b.buttonLabel || 'View All Guides',
          buttonHref: b.buttonHref || '/blog',
          limit: b.limit ?? 5,
        })
        break
    }
  }
  return out
}

export const DEFAULT_PROCESS_STEPS: { title: string; icon: HomeStepIcon }[] = [
  { title: 'Share your space\n& design brief', icon: 'design' },
  { title: 'Design Lookbook\n& written quote', icon: 'drawing' },
  { title: 'Craft & build\nin our studio', icon: 'factory' },
  { title: 'Site installation\n& quality checks', icon: 'delivery' },
  { title: 'Styling, handover\n& warranty care', icon: 'handover' },
]

/**
 * Built-in default layout: used when the Home Page global has no blocks yet (fresh installs / CI)
 * and mirrored in the seeded admin blocks so editors start from the current homepage content.
 */
export const DEFAULT_HOME_BLOCKS: HomeBlock[] = [
  {
    type: 'hero',
    autoplay: true,
    slides: [
      {
        image: null,
        title: 'Designing Spaces That Define Your Lifestyle',
        badge: 'Book a Free Consultation',
        note: 'Full-service interior design & build in Nagercoil, Kanyakumari — from the first 3D Design Lookbook to handover.',
        href: '/contact',
      },
      {
        image: null,
        title: 'See your rooms before we build them.',
        badge: 'Explore Design & Build',
        note: '3D renders, material and finish boards and a transparent quote — approved by you before work begins.',
        href: '/design-and-build',
      },
      {
        image: null,
        title: 'Turnkey interiors, from ₹5.99 Lac*.',
        badge: 'View Packages',
        note: 'Fixed-price Essentials, Premium and Luxe package offers with a Design Lookbook for every project.',
        href: '/offers',
      },
      {
        image: null,
        title: 'Inside our Nagercoil studio, where every detail is crafted.',
        badge: 'Visit Studio & Craft',
        note: 'Meet the design team, browse the material library and see our quality checks in person.',
        href: '/factory',
      },
    ],
  },
  { type: 'stats', heading: 'Interior Design & Build in Nagercoil' },
  {
    type: 'packages',
    heading: 'Our Packages',
    intro:
      'Fixed-price package offers for 2 BHK and 3 BHK homes — choose the scope that fits and we tailor every room in your Design Lookbook.',
    limit: 3,
    ctaLabel: '',
    ctaHref: '/offers',
  },
  {
    type: 'rooms',
    heading: 'Explore Our Rooms',
    ctaLabel: 'Book a Free Consultation',
    ctaHref: '/contact',
  },
  {
    type: 'process',
    headingPrefix: 'From First Sketch to',
    headingAccent: 'Your Finished Space*',
    note: 'Typical project timeline 40–45 working days after lookbook approval; varies with scope and site.',
    steps: DEFAULT_PROCESS_STEPS,
  },
  {
    type: 'editorial',
    rows: [
      {
        heading: 'Full-service interior design & build in Nagercoil',
        body: 'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. We design, build and hand over homes, offices and commercial spaces — from the first 3D Design Lookbook to the final styling.\n\nYou start with a free consultation and a personalised Design Lookbook: 3D renders of your actual rooms, material and finish boards, a room-by-room layout and an itemised, transparent quote. Nothing goes into production until you approve the lookbook.',
        image: null,
        imageCaption: null,
        ctaLabel: 'Book a Free Consultation',
        ctaHref: '/contact',
      },
      {
        heading: 'The Design Lookbook: see your rooms before we build',
        body: 'Every Jacob project begins with a Design Lookbook. You can see your kitchen, wardrobes, living and dining areas rendered in 3D, compare finishes in our material library and review every line of the quote before work begins.\n\nOur team then handles modular kitchens, wardrobes, panelling, furniture, lighting and site execution with planned quality checks. We design it, build it and hand over your space ready to live or work in, backed by a 5 to 10-year warranty on modular woodwork.',
        image: null,
        imageCaption: null,
        ctaLabel: 'Explore Design & Build',
        ctaHref: '/design-and-build',
      },
    ],
  },
  { type: 'testimonials', countLabel: '500+', title: 'Spaces Designed & Delivered', limit: 6 },
  { type: 'video', enabled: true, video: null, description: 'Step inside our studio and recent project walkthroughs' },
  {
    type: 'factory',
    heading: 'Inside our Nagercoil studio, where every detail is crafted',
    body: DEFAULT_STUDIO_BODY,
    checklist: DEFAULT_FACTORY_CHECKLIST,
    ctaLabel: 'Book a Free Consultation',
    ctaHref: '/contact',
    images: [],
  },
  {
    type: 'blogs',
    heading: 'Interior Design Guides & Studio Notes',
    buttonLabel: 'View All Guides',
    buttonHref: '/blog',
    limit: 5,
  },
]
