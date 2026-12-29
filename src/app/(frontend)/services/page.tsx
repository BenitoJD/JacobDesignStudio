import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { MosaicTiles, type MosaicTileItem } from '@/components/services/MosaicTiles'
import { ValueRow } from '@/components/services/ValueRow'
import { collectGalleryPhotos, orderServicesForMosaic, serviceTileLabel } from '@/components/services/catalog'
import { Container } from '@/components/ui/Section'
import { getGalleryAlbums, getServices, one } from '@/lib/data'
import { breadcrumbSchema } from '@/lib/seo'
import type { Media } from '@/lib/types'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const services = await getServices()
  return buildLocalizedMetadata({
    title: 'Interior Design & Build Services in Nagercoil: Homes, Kitchens, Wardrobes & Offices',
    description:
      'Jacob Design Studio services in Nagercoil: turnkey home interiors, modular kitchens, wardrobes and storage, office and commercial fit-outs, architecture and exteriors, 3D visualisation and the Design Lookbook.',
    path: '/services',
    image: services[0]?.heroImage,
  })
}

const ALT_HOME = 'Living room designed and styled by Jacob Design Studio in Nagercoil'
const ALT_KITCHEN = 'Modular kitchen designed and built by Jacob Design Studio'
const ALT_WARDROBE = 'Wardrobe and storage designed by Jacob Design Studio'
const ALT_OFFICE = 'Office interiors designed and built by Jacob Design Studio'
const ALT_ARCH = 'Architectural exterior and landscape design by Jacob Design Studio'
const ALT_LOOKBOOK = '3D render and Design Lookbook by Jacob Design Studio'

const WHY_POINTS = [
  'A personalised Design Lookbook with 3D renders of your actual rooms before work begins.',
  'Turnkey delivery: design, materials, carpentry, electricals, painting, styling and handover under one roof.',
  'Transparent, itemised quotes with clear package options from ₹1,499 per sq.ft; GST extra, final quote after site visit.',
  'One studio in Nagercoil serving Kanyakumari district and Tirunelveli, with regular site supervision.',
  'In-house project managers and trained carpenters, electricians and finishers who work to one schedule.',
  'A material and finish library at our Nagercoil studio with laminates, acrylics, PU, veneers, hardware and counters.',
  'Modular kitchens, wardrobes and storage built with BWP/MR plywood and HDHMR, backed by 5- to 10-year warranties.',
  'Weekly progress updates with photos and a dedicated WhatsApp group for every project.',
  'A joint walkthrough, snag list and care guide before handover, with after-handover support.',
]

const PERSONAL_TOUCH_COPY =
  'From the first site visit to the final styling day, one accountable team stays on your project. We measure your rooms, listen to how you live or work, and design a room-by-room plan around your budget. You see it first as a Design Lookbook: 3D renders of your actual spaces, material and finish boards, layouts and an itemised quote you approve before any work starts. Then our team builds, supervises and finishes the space, checking quality at every stage and keeping you updated on WhatsApp. Because design and execution sit in the same Nagercoil studio, decisions are quick, finishes match the drawings and handover lands on schedule.'

export default async function ServicesPage() {
  const [services, albums] = await Promise.all([getServices(), getGalleryAlbums()])
  const { factory, interiors } = collectGalleryPhotos(albums)
  const ordered = orderServicesForMosaic(services)
  const bySlug = new Map(ordered.map((s) => [s.slug, s]))

  const heroOf = (slug: string): Media | null => one(bySlug.get(slug)?.heroImage)

  const visualFor = (slug: string, alt: string, index: number): { image: Media | null; alt: string } => ({
    image: heroOf(slug) ?? interiors[index] ?? factory[index % Math.max(1, factory.length)] ?? null,
    alt,
  })

  const homeVisual = visualFor('home-interiors', ALT_HOME, 0)
  const kitchenVisual = visualFor('modular-kitchens', ALT_KITCHEN, 1)
  const wardrobeVisual = visualFor('wardrobes-storage', ALT_WARDROBE, 2)
  const officeVisual = visualFor('office-commercial', ALT_OFFICE, 3)
  const archVisual = visualFor('architecture-exteriors', ALT_ARCH, 4)
  const lookbookVisual = visualFor('design-visualisation', ALT_LOOKBOOK, 5)

  const tileSpecs = [
    { slug: 'home-interiors', visual: homeVisual },
    { slug: 'modular-kitchens', visual: kitchenVisual },
    { slug: 'wardrobes-storage', visual: wardrobeVisual },
    { slug: 'office-commercial', visual: officeVisual },
    { slug: 'architecture-exteriors', visual: archVisual },
    { slug: 'design-visualisation', visual: lookbookVisual },
  ]

  const mosaicItems: MosaicTileItem[] = tileSpecs.map(({ slug, visual }) => ({
    title: serviceTileLabel(bySlug.get(slug)).toUpperCase(),
    href: `/services/${slug}`,
    image: visual.image,
    alt: visual.alt,
  }))

  const bannerDesktop = homeVisual.image
  const bannerMobile = bannerDesktop

  return (
    <>
      <JsonLd
        id="services-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
          {
            '@type': 'ItemList',
            name: 'Jacob Design Studio Services',
            itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `/services/${s.slug}` })),
          },
        ]}
      />

      <PageHero
        titleTag="div"
        title={
          <>
            <span className="border-b-2 border-white">Interior Design &amp; Build</span>{' '}
            <em>Under One Roof</em>
          </>
        }
        image={bannerDesktop}
        mobileImage={bannerMobile}
      />

      {/* #custom-made-home: centred intro + 6-tile photo mosaic */}
      <section className="bg-white pb-[60px] pt-[35px] min-[576px]:pb-[75px] min-[576px]:pt-[50px] min-[992px]:pb-[90px] min-[992px]:pt-[70px] min-[1441px]:pb-[105px] min-[1441px]:pt-[95px]">
        <Container>
          <h1 className="text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
            Interior Design &amp; Build Services in Nagercoil
          </h1>
          <p className="mx-auto mt-[15px] max-w-[1455px] text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:mt-[25px] min-[576px]:leading-[26px] min-[992px]:mt-[35px] min-[1200px]:text-base">
            Whether you are furnishing a new home, reworking a modular kitchen, adding wardrobes or fitting out an
            office, our six services are built to work together under one roof. Start with a Design Lookbook and 3D
            renders, plan kitchens and wardrobes around how you live, and let our studio handle architecture, building,
            supervision, styling and handover. Every project runs from our Nagercoil studio across Kanyakumari district
            and Tirunelveli, with transparent quotes and one team accountable from the first visit to the final day.
          </p>
          <MosaicTiles items={mosaicItems} className="mt-[55px] min-[992px]:mt-[65px]" />
        </Container>
      </section>

      {/* Two alternating value rows (#HomeInteriorSec) */}
      <ValueRow
        tone="sand"
        title="Why Design & Build With Jacob?"
        body={{ type: 'bullets', items: WHY_POINTS }}
        image={homeVisual.image}
        imageAlt={homeVisual.alt}
        imageSeed="services-why-customized"
        cta={{
          label: 'Book a Free Consultation',
          modalTitle: 'Book a Free Consultation',
          subtitle: "Share your floor plan, room count and location. We'll call you back with next steps.",
          interestLabel: 'Design consultation enquiry',
        }}
      />

      <ValueRow
        tone="white"
        reverse
        title="From First Sketch to Final Styling."
        body={{ type: 'paragraph', text: PERSONAL_TOUCH_COPY }}
        image={lookbookVisual.image}
        imageAlt={lookbookVisual.alt}
        imageSeed="services-personalized-touch"
        cta={{
          label: 'Talk to Our Design Team',
          modalTitle: 'Talk to Our Design Team',
          subtitle: 'Questions about packages, materials or timelines? Our design team will call you back during business hours.',
          interestLabel: 'Interior design enquiry',
          source: 'contact',
        }}
      />
    </>
  )
}

export const dynamic = 'force-dynamic'
