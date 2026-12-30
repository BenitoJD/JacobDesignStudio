import type { Metadata } from 'next'
import { DesignRow } from '@/components/dl/DesignRows'
import { DesignSteps } from '@/components/dl/DesignSteps'
import { DESIGN_STEPS } from '@/components/dl/designStepsData'
import { PageHero } from '@/components/layout/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { Container } from '@/components/ui/Section'
import { getGalleryAlbums, getProjects, getServices, getSiteSettings, one } from '@/lib/data'
import { breadcrumbSchema, howToSchema } from '@/lib/seo'
import type { Media } from '@/lib/types'
import { buildLocalizedMetadata } from '@/i18n/server'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    title: 'Design & Build Process: From Design Lookbook to Handover',
    description:
      'How Jacob Design Studio designs and builds interiors in Nagercoil: discovery and site visit, a personalised Design Lookbook with 3D renders, material selection and transparent quote, supervised build and styling handover.',
    path: '/design-and-build',
  })
}

const ROWS = [
  {
    key: 'discovery',
    title: 'Discovery & Site Visit',
    bullets: [
      'Tell us how you live or work, your rooms, timeline and budget',
      'We visit your site in Nagercoil, Kanyakumari district or Tirunelveli to measure and assess',
      'Check light, plumbing, electrical points and structure before designing',
      'Agree scope, package and the next step in a free first consultation',
    ],
    ctaLabel: 'Book a Free Site Visit',
    background: 'sand' as const,
    reverse: false,
  },
  {
    key: 'lookbook',
    title: 'Design Lookbook & 3D Renders',
    bullets: [
      'A personalised Design Lookbook built around your actual rooms',
      '3D renders, room-by-room layouts and furniture placement',
      'Material and finish boards for laminates, acrylics, PU, veneer and hardware',
      'Approve every room before any work begins',
    ],
    ctaLabel: 'See a Sample Lookbook',
    background: 'white' as const,
    reverse: true,
  },
  {
    key: 'material',
    title: 'Material Selection & Transparent Quote',
    bullets: [
      'Visit our Nagercoil studio material library or shortlist finishes on WhatsApp',
      'Choose BWP/MR plywood, HDHMR, laminates, acrylic, PU, veneer and counters',
      'An itemised quote for every room with no hidden charges',
      'Fixed package offers — Essential ₹5.99 Lac*, Premium ₹10.99 Lac* and Luxe ₹15.99 Lac*; GST extra, final quote after site visit',
      'Confirm scope, timeline and payment milestones in writing',
    ],
    ctaLabel: 'Discuss Material Options',
    background: 'sand' as const,
    reverse: false,
  },
  {
    key: 'build',
    title: 'Build, Supervision & Quality Checks',
    bullets: [
      'In-house carpenters, electricians, painters and finishers work to one schedule',
      'A dedicated project manager and site supervisor own the day-to-day',
      'Stage checks for measurements, fit, alignment, finish and safety',
      'Weekly photo updates and a WhatsApp group for your project',
      'Floors, lifts and finished surfaces protected through the build',
    ],
    ctaLabel: 'Plan Your Project',
    background: 'white' as const,
    reverse: true,
  },
  {
    key: 'handover',
    title: 'Styling & Handover',
    bullets: [
      'Final styling, hardware checks and a deep clean before handover',
      'Joint walkthrough with a snag list cleared before you move in',
      'Care guide, warranty documents and maintenance tips',
      '5- to 10-year warranty on modular woodwork, plus after-handover support',
      'Typical turnkey timelines of 40–45 working days from lookbook approval',
    ],
    ctaLabel: 'Start Your Design Lookbook',
    background: 'sand' as const,
    reverse: false,
  },
]

export default async function DesignAndBuildPage() {
  const [albums, services, projects, site] = await Promise.all([
    getGalleryAlbums(),
    getServices(),
    getProjects(),
    getSiteSettings(),
  ])

  const contact = {
    phone: site.phone,
    phoneE164: site.phoneE164,
    whatsappNumber: site.whatsappNumber,
  }

  const serviceMedia = (slug: string): Media | null => {
    const service = services.find((item) => item.slug === slug)
    return service ? one(service.heroImage) : null
  }
  const projectMedia = (slug: string): Media | null => {
    const project = projects.find((item) => item.slug === slug)
    return project ? (one(project.heroImage) ?? one(project.afterImage)) : null
  }
  const interiorMedia = albums
    .filter((album) => album.albumType !== 'factory')
    .flatMap((album) => (album.images || []).map((img) => one(img.image)))
    .filter((media): media is Media => Boolean(media))
  const factoryMedia = albums
    .filter((album) => album.albumType === 'factory')
    .flatMap((album) => (album.images || []).map((img) => one(img.image)))
    .filter((media): media is Media => Boolean(media))

  const discoveryHero = serviceMedia('architecture-exteriors')
  const discoveryFallback = interiorMedia[0] ?? factoryMedia[0] ?? null
  const discoveryVisual = {
    image: discoveryHero ?? discoveryFallback,
    alt: 'Site visit and space planning by Jacob Design Studio in Nagercoil',
  }

  const lookbookHero = serviceMedia('design-visualisation')
  const lookbookFallback = interiorMedia[1] ?? factoryMedia[1] ?? null
  const lookbookVisual = {
    image: lookbookHero ?? lookbookFallback,
    alt: '3D render and Design Lookbook by Jacob Design Studio',
  }

  const kitchenHero = serviceMedia('modular-kitchens')
  const materialFallback = interiorMedia[2] ?? factoryMedia[0] ?? null
  const materialVisual = {
    image: kitchenHero ?? materialFallback,
    alt: 'Material and finish selection for a modular kitchen by Jacob Design Studio',
  }

  const wardrobeHero = serviceMedia('wardrobes-storage')
  const buildFallback = factoryMedia[0] ?? interiorMedia[3] ?? null
  const buildVisual = {
    image: wardrobeHero ?? buildFallback,
    alt: 'Wardrobe build, supervision and quality checks by Jacob Design Studio',
  }

  const officeHero = serviceMedia('office-commercial')
  const handoverFallback = interiorMedia[0] ?? factoryMedia[0] ?? null
  const handoverVisual = {
    image: officeHero ?? handoverFallback,
    alt: 'Finished and styled office interior handed over by Jacob Design Studio',
  }

  const bannerImage =
    serviceMedia('home-interiors') ??
    interiorMedia[0] ??
    projectMedia('three-bhk-nagercoil') ??
    projectMedia('villa-lookbook-pambanvilai')

  const rowImages: Record<string, { image: Media | number | null; alt: string; seed: string }> = {
    discovery: {
      image: discoveryVisual.image,
      alt: discoveryVisual.alt,
      seed: 'design-build-design',
    },
    lookbook: {
      image: lookbookVisual.image,
      alt: lookbookVisual.alt,
      seed: 'design-build-lookbook',
    },
    material: {
      image: materialVisual.image,
      alt: materialVisual.alt,
      seed: 'design-build-material',
    },
    build: {
      image: buildVisual.image,
      alt: buildVisual.alt,
      seed: 'design-build-execution',
    },
    handover: {
      image: handoverVisual.image,
      alt: handoverVisual.alt,
      seed: 'design-build-handover',
    },
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || ''

  return (
    <>
      <JsonLd
        id="design-build-schema"
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Design & Build', path: '/design-and-build' },
          ]),
          {
            '@type': 'Service',
            name: 'Interior Design & Build',
            serviceType: 'Interior design and build',
            url: `${siteUrl}/design-and-build`,
            provider: { '@id': `${siteUrl}/#organization` },
            areaServed: [
              { '@type': 'City', name: 'Nagercoil' },
              { '@type': 'City', name: 'Kanyakumari' },
              { '@type': 'City', name: 'Tirunelveli' },
            ],
          },
          howToSchema({
            name: "How Jacob Design Studio's design and build process works",
            url: '/design-and-build',
            steps: DESIGN_STEPS.map((step) => ({ title: step.label, description: step.description })),
          }),
        ]}
      />

      {/* 1. Two-line title banner */}
      <PageHero
        image={bannerImage}
        titleTag="div"
        title={
          <>
            <span className="border-b-2 border-white">Design Lookbook In</span>{' '}
            <em>Move-In Ready Out</em>
          </>
        }
      />

      {/* 2. Intro + 5-step strip */}
      <section
        id="DesignSec"
        className="bg-white pb-[30px] pt-[35px] min-[576px]:pb-[60px] min-[576px]:pt-[45px] min-[992px]:pb-[90px] min-[992px]:pt-[60px] min-[1441px]:pb-[120px] min-[1441px]:pt-[75px]"
      >
        <Container>
          <div className="min-[1200px]:px-[75px] min-[1441px]:px-[125px]">
            <div className="text-center">
              <h1 className="mb-[15px] text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:mb-[22px] min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:mb-[30px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px] min-[1441px]:mb-[38px]">
                How Design &amp; Build Works
              </h1>
              <p className="text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base">
                Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. Your
                project starts with a site visit and a conversation about how you live or work. We turn that into a
                personalised Design Lookbook with 3D renders, material and finish boards, a room-by-room layout and an
                itemised transparent quote. Once you approve it, our own team builds, supervises and styles the space
                through to handover. One studio, one team and one clear timeline from first visit to move-in day.
              </p>
            </div>

            <div className="mt-[55px] min-[576px]:mt-[65px] min-[992px]:mt-[75px] min-[1441px]:mt-[85px]">
              <h2 className="mb-[30px] text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:mb-[65px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
                From First Visit to Handover, One Team
              </h2>
            </div>
          </div>
          <DesignSteps />
        </Container>
      </section>

      {/* 3. Alternating full-width rows */}
      <div id="DesignListing">
        {ROWS.map((row) => {
          const media = rowImages[row.key]
          return (
            <DesignRow
              key={row.key}
              title={row.title}
              bullets={row.bullets}
              ctaLabel={row.ctaLabel}
              interestLabel={`Design & Build: ${row.title}`}
              image={media?.image ?? null}
              imageAlt={media?.alt ?? row.title}
              imageSeed={media?.seed ?? row.key}
              reverse={row.reverse}
              background={row.background}
              contact={contact}
            />
          )
        })}
      </div>
    </>
  )
}
