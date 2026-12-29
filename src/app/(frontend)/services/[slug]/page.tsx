import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/layout/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { MosaicTiles, type MosaicTileItem } from '@/components/services/MosaicTiles'
import { ProcessStrip } from '@/components/services/ProcessStrip'
import { ValueRow } from '@/components/services/ValueRow'
import { collectGalleryPhotos, serviceTileLabel, SERVICE_BANNER_LINES } from '@/components/services/catalog'
import { Container } from '@/components/ui/Section'
import { getGalleryAlbums, getLeadSettings, getServiceBySlug, getServices, one } from '@/lib/data'
import { breadcrumbSchema, serviceSchema } from '@/lib/seo'
import type { Media } from '@/lib/types'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((s) => ({ slug: s.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug)
  if (!service) return {}
  return buildLocalizedMetadata({
    title: service.seo?.title || `${service.name}: Interior Design & Build in Nagercoil`,
    description: service.seo?.description || service.tagline,
    path: `/services/${service.slug}`,
    image: service.seo?.image || service.heroImage,
  })
}

type GalleryRef = { album: 'factory' | 'interiors'; index: number }

const ALT_HOME = 'Turnkey home interior designed and built by Jacob Design Studio in Nagercoil'
const ALT_KITCHEN = 'Modular kitchen designed and installed by Jacob Design Studio'
const ALT_WARDROBE = 'Wardrobe and storage unit designed and built by Jacob Design Studio'
const ALT_OFFICE = 'Office and commercial interior fit-out by Jacob Design Studio'
const ALT_ARCH = 'Architecture, exterior and landscape design by Jacob Design Studio'
const ALT_LOOKBOOK = '3D visualisation and Design Lookbook by Jacob Design Studio'

const SERVICE_VISUALS: Record<
  string,
  {
    heroAlt: string
    rowAFallback: GalleryRef
    rowAFallbackAlt: string
    rowB: { gallery: GalleryRef; alt: string }
  }
> = {
  'home-interiors': {
    heroAlt: ALT_HOME,
    rowAFallback: { album: 'interiors', index: 0 },
    rowAFallbackAlt: ALT_HOME,
    rowB: { gallery: { album: 'interiors', index: 1 }, alt: 'Living and dining interior detail by Jacob Design Studio' },
  },
  'modular-kitchens': {
    heroAlt: ALT_KITCHEN,
    rowAFallback: { album: 'interiors', index: 1 },
    rowAFallbackAlt: ALT_KITCHEN,
    rowB: { gallery: { album: 'interiors', index: 2 }, alt: 'Kitchen material and finish boards at Jacob Design Studio' },
  },
  'wardrobes-storage': {
    heroAlt: ALT_WARDROBE,
    rowAFallback: { album: 'interiors', index: 2 },
    rowAFallbackAlt: ALT_WARDROBE,
    rowB: { gallery: { album: 'interiors', index: 3 }, alt: 'Wardrobe shutters and storage finishes by Jacob Design Studio' },
  },
  'office-commercial': {
    heroAlt: ALT_OFFICE,
    rowAFallback: { album: 'interiors', index: 3 },
    rowAFallbackAlt: ALT_OFFICE,
    rowB: { gallery: { album: 'factory', index: 1 }, alt: 'Office and commercial joinery detail by Jacob Design Studio' },
  },
  'architecture-exteriors': {
    heroAlt: ALT_ARCH,
    rowAFallback: { album: 'interiors', index: 4 },
    rowAFallbackAlt: ALT_ARCH,
    rowB: { gallery: { album: 'factory', index: 2 }, alt: 'Exterior and landscape detail by Jacob Design Studio' },
  },
  'design-visualisation': {
    heroAlt: ALT_LOOKBOOK,
    rowAFallback: { album: 'factory', index: 1 },
    rowAFallbackAlt: ALT_LOOKBOOK,
    rowB: { gallery: { album: 'interiors', index: 0 }, alt: 'Design Lookbook renders and material boards by Jacob Design Studio' },
  },
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const [service, allServices, albums, leadSettings] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getGalleryAlbums(),
    getLeadSettings(),
  ])
  if (!service) notFound()

  const others = allServices.filter((s) => s.id !== service.id)
  const { factory, interiors } = collectGalleryPhotos(albums)
  const crumbs = [
    { name: 'Services', path: '/services' },
    { name: service.name || '', path: `/services/${service.slug}` },
  ]
  const sla = leadSettings.responseSlaMinutes || 5
  const bannerLine = SERVICE_BANNER_LINES[service.slug || ''] || 'Interior Design & Build'

  const pickGallery = (ref: GalleryRef | undefined): Media | null => {
    if (!ref) return null
    return (ref.album === 'factory' ? factory : interiors)[ref.index] ?? null
  }

  const visualInfo = SERVICE_VISUALS[service.slug || '']
  const serviceHero = one(service.heroImage)

  const rowAFallbackMedia = pickGallery(visualInfo?.rowAFallback)
  const rowAImage = serviceHero ?? rowAFallbackMedia ?? null
  const rowAAlt = serviceHero
    ? visualInfo?.heroAlt ?? `${service.name} at Jacob Design Studio`
    : rowAFallbackMedia
      ? visualInfo?.rowAFallbackAlt ?? `${service.name} at Jacob Design Studio`
      : `${service.name} at Jacob Design Studio`

  const rowBGalleryMedia = pickGallery(visualInfo?.rowB.gallery)
  const rowBImage = rowBGalleryMedia ?? serviceHero ?? null
  const rowBAlt = rowBGalleryMedia
    ? visualInfo?.rowB.alt ?? `${service.name} by Jacob Design Studio`
    : serviceHero
      ? visualInfo?.heroAlt ?? `${service.name} at Jacob Design Studio`
      : `${service.name} by Jacob Design Studio`

  const bannerImage = serviceHero ?? rowAFallbackMedia ?? factory[0] ?? interiors[0] ?? null

  const homeHero = one(allServices.find((s) => s.slug === 'home-interiors')?.heroImage)
  const allServicesGallery = interiors[0] ?? factory[0] ?? null
  const allServicesImage = homeHero ?? allServicesGallery ?? serviceHero ?? null
  const allServicesAlt =
    homeHero || allServicesGallery
      ? ALT_HOME
      : serviceHero
        ? visualInfo?.heroAlt ?? `${service.name} at Jacob Design Studio`
        : 'Jacob Design Studio interior design and build services'

  const mosaicItems: MosaicTileItem[] = [
    {
      title: 'All Services',
      href: '/services',
      image: allServicesImage,
      alt: allServicesAlt,
      titleClassName: 'text-[22px] min-[390px]:text-[28px] min-[468px]:text-[32px] min-[576px]:text-[36px] min-[768px]:text-[38px] min-[992px]:text-[44px] min-[1200px]:text-[58px]',
    },
    ...others.map((other) => {
      const info = SERVICE_VISUALS[other.slug || '']
      const hero = one(other.heroImage)
      const galleryMedia = pickGallery(info?.rowAFallback)
      const image = hero ?? galleryMedia ?? null
      const alt = hero
        ? info?.heroAlt ?? `${other.name} at Jacob Design Studio`
        : galleryMedia
          ? info?.rowAFallbackAlt ?? `${other.name} at Jacob Design Studio`
          : `${other.name} by Jacob Design Studio`
      return {
        title: serviceTileLabel(other).toUpperCase(),
        href: `/services/${other.slug}`,
        image,
        alt,
      }
    }),
  ].slice(0, 6)

  const rowBParagraph = `${service.tagline ? `${service.tagline} ` : ''}Book a site visit in Nagercoil, Kanyakumari district or Tirunelveli, or share your floor plan and room photos on WhatsApp. Every project starts with a personalised Design Lookbook and an itemised quote, then our studio builds, supervises and styles the space through to handover. We confirm the scope, package and timeline in writing; our team responds within ${sla} minutes during business hours, and studio visits are welcome by appointment.`

  const snapshot = { kind: 'service', service: service.name, slug: service.slug }

  return (
    <>
      <JsonLd
        id="service-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, ...crumbs]),
          {
            ...serviceSchema({ name: service.name, slug: service.slug, tagline: service.tagline }),
            '@id': `${process.env.NEXT_PUBLIC_SITE_URL || ''}/services/${service.slug}#service`,
          },
        ]}
      />

      <PageHero
        titleTag="div"
        title={
          <>
            <span className="border-b-2 border-white">{service.name}</span>{' '}
            <em>{bannerLine}</em>
          </>
        }
        image={bannerImage}
      />

      {/* Centred intro (D'LIFE #custom-made-home heading block) */}
      <section className="bg-white pb-[35px] pt-[35px] min-[576px]:pb-[50px] min-[576px]:pt-[50px] min-[992px]:pb-[90px] min-[992px]:pt-[70px] min-[1441px]:pt-[85px]">
        <Container>
          <h1 className="text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
            {service.name}
          </h1>
          {service.description ? (
            <p className="mx-auto mt-[15px] max-w-[1455px] text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:mt-[25px] min-[576px]:leading-[26px] min-[992px]:mt-[35px] min-[1200px]:text-base">
              {service.description}
            </p>
          ) : null}
        </Container>
      </section>

      {/* Row A - What we offer */}
      <ValueRow
        tone="sand"
        title="What's Included"
        body={{ type: 'bullets', items: service.features || [] }}
        image={rowAImage}
        imageAlt={rowAAlt}
        imageSeed={`service-${service.slug}-a`}
        cta={{
          label: `Get a Quote for ${service.name}`,
          modalTitle: `Get a Quote for ${service.name}`,
          subtitle: 'Share your floor plan, room photos or project details. We’ll review and call you back with next steps.',
          interestLabel: `Service enquiry: ${service.name}`,
          source: 'contact',
          snapshot,
        }}
      />

      {/* Row B - Built for your project */}
      <ValueRow
        tone="white"
        reverse
        title="Designed for How You Live"
        body={{ type: 'paragraph', text: rowBParagraph }}
        image={rowBImage}
        imageAlt={rowBAlt}
        imageSeed={`service-${service.slug}-b`}
        cta={{
          label: 'Talk to Our Design Team',
          modalTitle: 'Talk to Our Design Team',
          subtitle: "Questions about scope, materials or timelines? We'll call you back during business hours.",
          interestLabel: `Design enquiry: ${service.name}`,
          source: 'contact',
          snapshot,
        }}
      />

      {/* Process strip */}
      <section className="bg-white pb-[45px] pt-[45px] min-[576px]:pb-[55px] min-[576px]:pt-[55px] min-[992px]:pb-[70px] min-[992px]:pt-[75px] min-[1441px]:pb-[90px] min-[1441px]:pt-[90px]">
        <Container>
          <h2 className="mb-[30px] text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:mb-[65px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
            How Your Project Moves From First Visit to Handover
          </h2>
          <ProcessStrip />
        </Container>
      </section>

      {/* More services mosaic */}
      {mosaicItems.length === 6 ? (
        <section className="bg-white pb-[55px] pt-[25px] min-[576px]:pb-[70px] min-[992px]:pb-[90px] min-[992px]:pt-[35px] min-[1441px]:pb-[100px]">
          <Container>
            <h2 className="mb-[30px] text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:mb-[40px] min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:mb-[55px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
              Explore Our Other Services
            </h2>
            <MosaicTiles items={mosaicItems} />
          </Container>
        </section>
      ) : null}
    </>
  )
}

export const dynamic = 'force-dynamic'
