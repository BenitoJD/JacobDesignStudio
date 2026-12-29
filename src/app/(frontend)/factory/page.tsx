import type { Metadata } from 'next'
import { DESIGN_STEPS } from '@/components/dl/designStepsData'
import { PageHero } from '@/components/layout/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { EditorialRow } from '@/components/services/EditorialRow'
import { EnquiryButton } from '@/components/services/Enquiry'
import { ExpandableText } from '@/components/services/ExpandableText'
import { FactoryPhotoGrid } from '@/components/services/FactoryPhotoGrid'
import { ProcessStrip } from '@/components/services/ProcessStrip'
import { ValueRow } from '@/components/services/ValueRow'
import { collectGalleryPhotos } from '@/components/services/catalog'
import type { ServiceCta } from '@/components/services/types'
import { Container } from '@/components/ui/Section'
import { SmartImage } from '@/components/ui/SmartImage'
import { getGalleryAlbums, getServices, getSiteSettings, one } from '@/lib/data'
import { breadcrumbSchema, howToSchema } from '@/lib/seo'
import type { Media } from '@/lib/types'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    title: 'Studio & Craft: Inside Our Nagercoil Interior Design Studio',
    description:
      'Inside Jacob Design Studio in Nagercoil: our design team, 3D Design Lookbook, material and finish library, modular kitchen and wardrobe craft, site supervision, quality checks and handover.',
    path: '/factory',
  })
}

const STUDIO_STATS = [
  { value: '3D', label: 'Design Lookbook with every project' },
  { value: '40', label: 'Working days to handover' },
  { value: '10-Year', label: 'Warranty on modular woodwork' },
  { value: '5+', label: 'Years serving Nagercoil & Kanyakumari' },
]

const STUDIO_GRID_ALTS = [
  'Design team reviewing 3D renders and the Design Lookbook at Jacob Design Studio',
  'Material and finish library at the Jacob Design Studio studio in Nagercoil',
  'Modular kitchen and wardrobe craft by Jacob Design Studio',
  'Installation and finishing team at work on a Jacob Design Studio project',
]

const CRAFT_ROWS: {
  title: string
  serviceSlug: string
  fallbackGallery: 'factory' | 'interiors'
  fallbackIndex: number
  points: string[]
  cta: ServiceCta
  tone: 'sand' | 'white'
  reverse: boolean
}[] = [
  {
    title: 'Design & Lookbook',
    serviceSlug: 'design-visualisation',
    fallbackGallery: 'interiors',
    fallbackIndex: 0,
    tone: 'sand',
    reverse: false,
    points: [
      'A personalised Design Lookbook for your actual rooms, not generic mood boards.',
      '3D renders, room-by-room layouts and furniture placement approved before work begins.',
      'Material and finish boards for laminates, acrylics, PU, veneer, hardware and lighting.',
      'Design team in Nagercoil available for consultations and walkthroughs.',
    ],
    cta: {
      label: 'Book a Design Consultation',
      modalTitle: 'Book a Design Consultation',
      subtitle: "Tell us about your rooms, timeline and budget. We'll call you back to plan your lookbook.",
      interestLabel: 'Studio & Craft: Design & Lookbook',
      snapshot: { kind: 'studio', topic: 'Design & Lookbook' },
    },
  },
  {
    title: 'Modular Kitchens & Wardrobes',
    serviceSlug: 'modular-kitchens',
    fallbackGallery: 'interiors',
    fallbackIndex: 1,
    tone: 'white',
    reverse: true,
    points: [
      'L-shape, parallel, straight and island kitchens planned around how you cook and host.',
      'Hinged, sliding and walk-in wardrobes with loft and utility storage.',
      'BWP/MR plywood and HDHMR carcasses with quality hinges, channels, counters and finishes.',
      'Ergonomic layouts, chimney, trolley and appliance planning included.',
    ],
    cta: {
      label: 'Ask About Kitchens & Wardrobes',
      modalTitle: 'Ask About Kitchens & Wardrobes',
      subtitle: 'Share your kitchen or wardrobe sizes and requirements. We will call you with next steps.',
      interestLabel: 'Studio & Craft: Modular Kitchens & Wardrobes',
      snapshot: { kind: 'studio', topic: 'Modular Kitchens & Wardrobes' },
    },
  },
  {
    title: 'Material & Finish Library',
    serviceSlug: 'wardrobes-storage',
    fallbackGallery: 'factory',
    fallbackIndex: 0,
    tone: 'sand',
    reverse: false,
    points: [
      'Visit our Nagercoil studio to touch and compare finishes before you commit.',
      'Laminates, acrylics, PU lacquer, veneers and wall panelling samples.',
      'Quartz and granite counters, handles, hinges, channels and lighting options.',
      'Every selection recorded in your Design Lookbook and transparent quote.',
    ],
    cta: {
      label: 'Visit Our Material Library',
      modalTitle: 'Visit Our Material Library',
      subtitle: 'Pick a day and we will keep time aside to walk you through materials and finishes.',
      interestLabel: 'Studio & Craft: Material & Finish Library',
      snapshot: { kind: 'studio', topic: 'Material & Finish Library' },
    },
  },
  {
    title: 'Site Execution & Quality',
    serviceSlug: 'home-interiors',
    fallbackGallery: 'factory',
    fallbackIndex: 1,
    tone: 'white',
    reverse: true,
    points: [
      'In-house carpenters, electricians, painters and finishers supervised by a project manager.',
      'Stage checks for measurements, fit and alignment, electrical safety and finishes.',
      'Floors, lifts and finished surfaces protected through the build.',
      'Installation, styling, snag list and handover support in one schedule.',
    ],
    cta: {
      label: 'Ask About Site Execution',
      modalTitle: 'Ask About Site Execution',
      subtitle: 'Ask us about project supervision, installs, quality checks or handover support.',
      interestLabel: 'Studio & Craft: Site Execution & Quality',
      snapshot: { kind: 'studio', topic: 'Site Execution & Quality' },
    },
  },
]

const QUALITY_POINTS = [
  'Design sign-off: room layouts, 3D renders and materials confirmed in your Design Lookbook before work begins.',
  'Material check: BWP/MR plywood, HDHMR, laminates, hardware and counters verified on delivery before installation.',
  'Stage checks: measurements, fit, alignment, edge finish and electrical safety reviewed at every build stage.',
  'Project updates: weekly photo updates and a WhatsApp group keep you informed from start to finish.',
  'Site protection: floors, lifts and finished surfaces covered, with daily housekeeping through the build.',
  'Handover: joint walkthrough, snag list cleared, care guide and warranty documents before you move in.',
]

const STUDIO_STORY =
  'Every Jacob Design Studio project is designed, built and handed over by one team in Nagercoil. Our studio on Colachel Main Road in Pambanvilai is where designers, 3D visualisers, project managers and site supervisors work together. Each project starts with a conversation and a site visit, becomes a personalised Design Lookbook with 3D renders of your actual rooms, material and finish boards, a room-by-room layout and an itemised transparent quote. Once approved, our in-house team builds and installs with regular supervision and weekly photo updates. Every handover includes a joint walkthrough, a cleared snag list, a care guide and a 5- to 10-year warranty on modular woodwork. Walk in to review finishes at the material library and see how your space will look before you commit.'

export default async function FactoryPage() {
  const [site, services, albums] = await Promise.all([getSiteSettings(), getServices(), getGalleryAlbums()])
  const { factory, interiors } = collectGalleryPhotos(albums)
  const serviceBySlug = new Map(services.map((s) => [s.slug || '', s]))
  const heroOf = (slug: string): Media | null => one(serviceBySlug.get(slug)?.heroImage)

  const bannerDesktop = heroOf('design-visualisation') ?? heroOf('home-interiors') ?? interiors[0] ?? factory[0] ?? null
  const bannerMobile = bannerDesktop

  const gridSources = [
    { slug: 'design-visualisation', interiorsIndex: 0 },
    { slug: 'home-interiors', interiorsIndex: 1 },
    { slug: 'modular-kitchens', interiorsIndex: 2 },
    { slug: 'wardrobes-storage', interiorsIndex: 3 },
  ]
  const studioGridImages = gridSources.map((source, i) => {
    const media = factory[i] ?? heroOf(source.slug) ?? interiors[source.interiorsIndex] ?? null
    return {
      media,
      alt: STUDIO_GRID_ALTS[i],
      label: STUDIO_GRID_ALTS[i],
      seed: `studio-grid-${i}`,
    }
  })

  const craftImage = (slug: string, gallery: 'factory' | 'interiors', index: number): Media | null => {
    const hero = heroOf(slug)
    const pool = gallery === 'factory' ? factory : interiors
    return hero ?? pool[index] ?? null
  }

  const qualityHero = heroOf('home-interiors') ?? heroOf('design-visualisation')
  const qualityImage = qualityHero ?? factory[0] ?? interiors[0] ?? null
  const qualityAlt = 'Quality-checked modular wardrobe and kitchen installation by Jacob Design Studio'

  const visitBayImage = factory[4] ?? null
  const visitImage = visitBayImage ?? heroOf('design-visualisation') ?? interiors[0] ?? null
  const visitAlt = visitBayImage
    ? 'Inside the Jacob Design Studio studio and material library in Nagercoil'
    : 'Design studio and material library at Jacob Design Studio, Nagercoil'

  return (
    <>
      <JsonLd
        id="factory-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Studio & Craft', path: '/factory' }]),
          {
            '@type': 'AboutPage',
            name: 'Jacob Design Studio — Studio & Craft',
            url: `${process.env.NEXT_PUBLIC_SITE_URL || ''}/factory`,
          },
          howToSchema({
            name: 'How Jacob Design Studio designs, builds and hands over interiors',
            description: 'The five-step design and build process from first site visit to styling and handover.',
            url: '/factory',
            steps: DESIGN_STEPS.map((step) => ({ title: step.label, description: step.description })),
          }),
        ]}
      />

      <PageHero
        title={
          <>
            <span className="border-b-2 border-white">Studio &amp; Craft</span>{' '}
            <em>Inside Our Nagercoil Studio</em>
          </>
        }
        image={bannerDesktop}
        mobileImage={bannerMobile}
      />

      {/* Studio story: split intro + integrated stats + 2-col tall photo grid */}
      <section className="bg-[#F4F9FA] pb-[38px] pt-[38px] min-[576px]:pb-[55px] min-[576px]:pt-[55px] min-[992px]:pb-[90px] min-[992px]:pt-[70px] min-[1441px]:pb-[102px] min-[1441px]:pt-[90px]">
        <Container>
          <div className="mx-auto max-w-[1365px]">
            <div className="grid gap-10 min-[992px]:grid-cols-2 min-[992px]:items-start min-[992px]:gap-x-14">
              <div>
                <h2 className="mb-[18px] text-left text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:mb-[25px] min-[992px]:text-[37px] min-[992px]:font-normal min-[992px]:leading-[38px]">
                  Inside Jacob Design Studio, Nagercoil
                </h2>
                <ExpandableText
                  text={STUDIO_STORY}
                  className="text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base"
                />
                <EnquiryButton
                  modalTitle="Book a Studio Visit"
                  modalSubtitle="Tell us when you'd like to visit and we'll confirm a slot during business hours."
                  interestLabel="Studio visit request"
                  snapshot={{ kind: 'studio', topic: 'Studio visit' }}
                  className="mx-auto mt-6 min-[576px]:mx-0"
                >
                  Book a Studio Visit
                </EnquiryButton>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-8 min-[992px]:pt-2">
                {STUDIO_STATS.map((stat) => (
                  <div key={stat.label} className="border-t border-[#D6E4E8] pt-5">
                    <p className="font-display text-[28px] font-normal leading-none text-[#123B44] min-[1200px]:text-[34px]">{stat.value}</p>
                    <p className="mt-2 text-[14px] leading-[22px] text-[#33474D]">{stat.label}</p>
                  </div>
                ))}
                <p className="col-span-2 text-[12px] leading-[18px] text-[#5F7479]">
                  *Typical timeline for a turnkey interior from Design Lookbook approval; varies with scope, site
                  readiness and material selection.
                </p>
              </div>
            </div>

            <FactoryPhotoGrid images={studioGridImages} className="mt-[45px] min-[992px]:mt-[60px]" />
          </div>
        </Container>
      </section>

      {/* Craft rows: alternating editorial rows */}
      {CRAFT_ROWS.map((row) => (
        <EditorialRow
          key={row.title}
          title={row.title}
          points={row.points}
          cta={row.cta}
          image={craftImage(row.serviceSlug, row.fallbackGallery, row.fallbackIndex)}
          imageAlt={`${row.title} at Jacob Design Studio, Nagercoil`}
          imageSeed={`studio-${row.serviceSlug}`}
          reverse={row.reverse}
          tone={row.tone}
        />
      ))}

      {/* Quality: light split row with purple-dot checklist */}
      <ValueRow
        tone="sand"
        title="Quality Checked at Every Stage, Not Just at the End"
        body={{ type: 'bullets', items: QUALITY_POINTS }}
        image={qualityImage}
        imageAlt={qualityAlt}
        imageSeed="studio-quality"
        cta={{
          label: 'Ask About Our Quality Process',
          modalTitle: 'Ask About Our Quality Process',
          subtitle: "Ask us about stage checks, supervision, snags or handover support. We're happy to walk you through it.",
          interestLabel: 'Quality process enquiry',
          snapshot: { kind: 'studio', topic: 'Quality process' },
        }}
      />

      {/* Process strip */}
      <section className="bg-white pb-[50px] pt-[45px] min-[576px]:pb-[60px] min-[576px]:pt-[55px] min-[992px]:pb-[90px] min-[992px]:pt-[75px] min-[1441px]:pb-[100px] min-[1441px]:pt-[90px]">
        <Container>
          <h2 className="mx-auto mb-[30px] max-w-[900px] text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:mb-[65px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
            From First Visit to Handover, Without Surprises
          </h2>
          <ProcessStrip />
        </Container>
      </section>

      {/* Visit: BranchLocation-style split */}
      <section className="bg-[#F4F9FA] pb-8 pt-0 min-[576px]:pb-12 min-[1200px]:pb-[72px] min-[1200px]:pt-20">
        <div className="relative h-[255px] w-full overflow-hidden min-[576px]:h-[300px] min-[992px]:h-[390px] min-[1200px]:hidden">
          <SmartImage
            media={visitImage}
            alt={visitAlt}
            label={visitAlt}
            seed="studio-visit"
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <Container>
          <div className="grid gap-8 min-[1200px]:grid-cols-2 min-[1200px]:items-center min-[1200px]:gap-4">
            <div className="pb-2 pt-10 min-[1200px]:pb-0 min-[1200px]:pt-0">
              <h2 className="mb-[22px] text-left text-[22px] font-medium leading-[28px] text-black min-[1200px]:mb-[30px] min-[1200px]:text-[34px] min-[1200px]:font-normal min-[1200px]:leading-[38px]">
                Walk Through Our Studio in Nagercoil
              </h2>
              <p className="mb-7 text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base">
                {site.addressLines.join(', ')}. Open {site.hours}. See material and finish boards in our library, review
                sample 3D renders from the Design Lookbook and talk through your rooms with our design team. Bring a floor
                plan or room photos if you have them, or{' '}
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                  open the location in Google Maps
                </a>
                .
              </p>
              <div className="flex justify-center min-[1200px]:justify-start">
                <EnquiryButton
                  modalTitle="Book a Studio Visit"
                  modalSubtitle="Tell us when you'd like to visit and we'll confirm a slot during business hours."
                  interestLabel="Studio visit request"
                  snapshot={{ kind: 'studio', topic: 'Studio visit' }}
                >
                  Book a Studio Visit
                </EnquiryButton>
              </div>
            </div>

            <div className="relative hidden aspect-[652/390] w-full overflow-hidden min-[1200px]:block">
              <SmartImage
                media={visitImage}
                alt={visitAlt}
                label={visitAlt}
                seed="studio-visit-desktop"
                sizes="(min-width: 1200px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}

export const dynamic = 'force-dynamic'
