import type { Metadata } from 'next'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { CompanyStepSlider, type CompanyStep } from '@/components/dl/CompanyStepSlider'
import { EnquiryButton } from '@/components/dl/EnquiryButton'
import { FactoryPhotoGrid } from '@/components/services/FactoryPhotoGrid'
import { DL_BTN_SWEEP } from '@/components/dl/shared'
import { PageHero } from '@/components/layout/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { Reveal } from '@/components/ui/Reveal'
import { Container } from '@/components/ui/Section'
import { SmartImage } from '@/components/ui/SmartImage'
import { getGalleryAlbums, getPageBySlug, getServices, getShowrooms, getSiteSettings, one } from '@/lib/data'
import { cn } from '@/lib/format'
import { absoluteUrl, breadcrumbSchema, SITE_URL } from '@/lib/seo'
import type { Media } from '@/lib/types'
import { buildLocalizedMetadata } from '@/i18n/server'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('about')
  return buildLocalizedMetadata({
    title: page?.seo?.title || 'About Jacob Design Studio: Interior Design & Build in Nagercoil',
    description:
      page?.seo?.description ||
      page?.heroSubheading ||
      'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari, serving homeowners, offices and commercial clients with the Design Lookbook, turnkey interiors and on-time handover.',
    path: '/about',
    image: page?.seo?.image || page?.heroImage,
  })
}

const WELCOME_FALLBACK = [
  'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. We design, build and hand over homes, offices and commercial spaces across Kanyakumari district and Tirunelveli — from turnkey home interiors and modular kitchens to wardrobes and storage, living and dining, architecture, exteriors and landscape.',
  'Every project starts with our signature Design Lookbook: a curated digital lookbook with 3D renders of your actual rooms, material and finish boards, a room-by-room layout and an itemised transparent quote. You approve the lookbook before any work begins; then one accountable team builds, supervises and styles your space through to on-time handover, backed by clear warranties and after-handover support.',
]

const COMPANY_STEPS: CompanyStep[] = [
  {
    label: 'Discovery & Site Visit',
    text: 'We start with a conversation about how you live or work, then visit your site in Nagercoil, Kanyakumari district or Tirunelveli. We measure rooms, check light, plumbing, electrical points and structure, and agree the scope, package and budget before designing.',
  },
  {
    label: 'Design Lookbook & 3D Renders',
    text: 'Your personalised Design Lookbook brings 3D renders of your actual rooms, room-by-room layouts, material and finish boards, and an itemised transparent quote. You review and approve every room before any work begins.',
  },
  {
    label: 'Material Selection & Transparent Quote',
    text: 'Visit our Nagercoil studio material library to compare laminates, acrylics, PU, veneers, hardware, counters and lighting. Every line is priced in writing, with fixed package offers — Essential Interiors ₹5.99 Lac* for a 2 BHK, Premium Interiors ₹10.99 Lac* and Luxe Interiors ₹15.99 Lac* for a 3 BHK; GST extra and final quote after the site visit.',
  },
  {
    label: 'Build, Supervision & Quality Checks',
    text: 'Our in-house carpenters, electricians, painters and finishers build your project to one schedule while a project manager and site supervisor check measurements, fit, alignment, finishes and safety at every stage, with weekly photo updates on WhatsApp.',
  },
  {
    label: 'Styling & Handover',
    text: 'We finish with styling, a joint walkthrough and a snag list cleared before handover. You receive care guides, warranty documents (5–10 years on modular woodwork) and after-handover support from the same Nagercoil team.',
  },
]

const POSTER_FONT = { fontFamily: "var(--font-roboto), Roboto, sans-serif", fontWeight: 900, letterSpacing: '-0.02em' } as const

type LexicalNode = {
  type?: string
  tag?: string
  children?: LexicalNode[]
  text?: string
}

function lexicalParagraphs(content: unknown): string[] {
  const root = (content as { root?: LexicalNode } | null | undefined)?.root
  if (!root?.children?.length) return []
  const out: string[] = []
  for (const node of root.children) {
    if (node.type !== 'paragraph' || !node.children?.length) continue
    const text = node.children
      .map((child) => child.text || '')
      .join('')
      .trim()
    if (text) out.push(text)
  }
  return out
}

function serviceMedia(services: Awaited<ReturnType<typeof getServices>>, slug: string): Media | null {
  const service = services.find((item) => item.slug === slug)
  return service ? one(service.heroImage) : null
}

export default async function AboutPage() {
  const [page, albums, services, showrooms, site] = await Promise.all([
    getPageBySlug('about'),
    getGalleryAlbums(),
    getServices(),
    getShowrooms(),
    getSiteSettings(),
  ])

  const contact = {
    phone: site.phone,
    phoneE164: site.phoneE164,
    whatsappNumber: site.whatsappNumber,
  }

  const albumImages = (factory: boolean) =>
    albums
      .filter((album) => (factory ? album.albumType === 'factory' : album.albumType !== 'factory'))
      .flatMap((album) => (album.images || []).map((img) => one(img.image)))
      .filter((media): media is Media => Boolean(media))

  const factoryImages = albumImages(true)
  const interiorImages = albumImages(false)
  const showroomImage = showrooms.map((showroom) => one(showroom.coverImage)).find((media): media is Media => Boolean(media)) ?? null

  const heroImage = one(page?.heroImage) ?? interiorImages[0] ?? factoryImages[0] ?? null
  const splitImage = serviceMedia(services, 'home-interiors') ?? interiorImages[0] ?? factoryImages[0] ?? null
  const branchImage =
    showroomImage ??
    serviceMedia(services, 'design-visualisation') ??
    serviceMedia(services, 'home-interiors') ??
    factoryImages[0] ??
    interiorImages[0] ??
    null
  const studioPhotos = [
    ...factoryImages,
    serviceMedia(services, 'design-visualisation'),
    serviceMedia(services, 'home-interiors'),
    serviceMedia(services, 'modular-kitchens'),
    serviceMedia(services, 'wardrobes-storage'),
    serviceMedia(services, 'office-commercial'),
    serviceMedia(services, 'architecture-exteriors'),
  ]
    .filter((media): media is Media => Boolean(media))
    .slice(0, 4)

  const cmsIntro = lexicalParagraphs(page?.content)
  const welcomeParagraphs = cmsIntro.length ? cmsIntro.slice(0, 2) : WELCOME_FALLBACK

  return (
    <>
      <JsonLd
        id="about-schema"
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
          {
            '@type': 'AboutPage',
            name: 'About Jacob Design Studio',
            description: site.description,
            url: absoluteUrl('/about'),
            mainEntity: { '@id': `${SITE_URL}/#organization` },
          },
        ]}
      />

      {/* 1. Image-only banner */}
      <PageHero variant="imageOnly" ratio="about" image={heroImage} />

      {/* 2. Welcome block */}
      <section
        id="HeadingSection"
        className="bg-white pb-[30px] pt-[35px] min-[576px]:pb-[68px] min-[576px]:pt-12 min-[992px]:pb-[94px] min-[992px]:pt-[60px] min-[1441px]:pb-[118px] min-[1441px]:pt-[78px]"
      >
        <Container>
          <div className="mx-auto max-w-[1455px] text-center">
            <h1 className="mb-[12px] text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:font-light min-[992px]:leading-[38px] min-[992px]:text-[#33474D] min-[1441px]:text-[40px] min-[1441px]:leading-[45px]">
              WELCOME TO <span className="font-bold">JACOB DESIGN STUDIO</span>
            </h1>
            <p className="mb-4 text-[18px] font-medium leading-[1.2] text-[#123B44] min-[576px]:mb-[18px] min-[576px]:text-[20px] min-[992px]:mb-[22px] min-[992px]:text-[22px] min-[1200px]:mb-[26px] min-[1200px]:text-[24px] min-[1441px]:mb-[28px] min-[1441px]:text-[26px]">
              #DesignedBuiltStyled
            </p>
            <div className="space-y-[10px]">
              {welcomeParagraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Interior split */}
      <section
        id="InteriorSec"
        className="bg-[#F4F9FA] pb-[45px] pt-0 min-[576px]:pb-12 min-[1200px]:pb-[54px] min-[1200px]:pt-12 min-[1441px]:pb-[58px] min-[1441px]:pt-[72px]"
      >
        <div className="relative aspect-[763/481] w-full overflow-hidden min-[1200px]:hidden">
          <SmartImage
            media={splitImage}
            alt="Interior designed and built by Jacob Design Studio in Nagercoil"
            label="Jacob Design Studio interiors"
            seed="about-interior"
            sizes="100vw"
          />
        </div>
        <Container>
          <div className="flex flex-col min-[1200px]:flex-row">
            <Reveal className="hidden min-[1200px]:block min-[1200px]:w-1/2 min-[1200px]:pr-6">
              <div className="relative aspect-[763/481] w-full overflow-hidden">
                <SmartImage
                  media={splitImage}
                  alt="Interior designed and built by Jacob Design Studio in Nagercoil"
                  label="Jacob Design Studio interiors"
                  seed="about-interior"
                  sizes="(min-width: 1200px) 50vw, 100vw"
                />
              </div>
            </Reveal>
            <Reveal
              delay={0.08}
              className="mt-[38px] w-full min-[1200px]:mt-0 min-[1200px]:w-1/2 min-[1200px]:pl-[52px] min-[1200px]:pr-[15px] min-[1441px]:pl-[74px] min-[1441px]:pr-[30px]"
            >
              <h3 className="mb-[30px] text-[22px] font-medium leading-[24px] text-[#0B2228] min-[576px]:text-[24px] min-[992px]:text-[26px] min-[992px]:font-normal min-[1200px]:mb-[22px] min-[1200px]:text-[28px] min-[1200px]:leading-[1.2] min-[1441px]:text-[30px]">
                Designed, Built and Styled Under One Roof
              </h3>
              <p className="text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base">
                Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari.
                Homeowners, offices and commercial clients come to us for turnkey home interiors, modular kitchens,
                wardrobes and storage, living and dining, architecture, exteriors and landscape. Every project starts with
                our Design Lookbook: 3D renders of your actual rooms, material and finish boards, a room-by-room layout and
                an itemised quote you approve before work starts. Then our own team builds, supervises and styles the space
                through to handover. One studio, one accountable team, transparent pricing and a clear timeline from first
                visit to move-in day.
              </p>
              <div className="mt-[25px] flex justify-center min-[468px]:mt-[35px] min-[992px]:mt-[55px] min-[992px]:justify-start">
                <EnquiryButton
                  title="Book a Free Consultation"
                  interestLabel="About: Book a Free Consultation"
                  contact={contact}
                  className="min-[992px]:mx-0"
                >
                  Book a Free Consultation
                </EnquiryButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. One company - 5-circle slider */}
      <section
        id="ImplementationSec"
        className="bg-white pb-10 pt-9 min-[576px]:pb-[52px] min-[576px]:pt-[50px] min-[992px]:pb-16 min-[992px]:pt-[68px] min-[1441px]:pb-[76px] min-[1441px]:pt-[88px]"
      >
        <Container>
          <h3 className="mx-auto mb-[30px] max-w-[960px] text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:mb-14 min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px] min-[992px]:text-[#33474D] min-[1441px]:text-[40px] min-[1441px]:leading-[45px]">
            Just One Partner for
            <br />
            Every Room You Live In
          </h3>
          <CompanyStepSlider steps={COMPANY_STEPS} />
          <p className="mt-16 text-justify text-[15px] leading-[25px] text-[#33474D] min-[576px]:text-base min-[576px]:leading-[26px] min-[1200px]:text-[17px] min-[1200px]:leading-[28px]">
            It is not only about a good 3D render or a well-equipped workshop. It is about one accountable team that
            listens, measures, designs your lookbook, selects materials, builds, supervises, checks quality and hands
            over your space ready to live or work in. Because design and execution sit in the same Nagercoil studio,
            nothing is lost between a designer, a fabricator and a site carpenter. You approve every room in your Design
            Lookbook, see every material in our library, and get a written itemised quote before any work begins.
          </p>
        </Container>
      </section>

      {/* 5. Studio block + photo grid */}
      <section
        id="FactorySection"
        className="overflow-x-clip bg-[#F4F9FA] pb-0 pt-[38px] min-[576px]:pt-[55px] min-[992px]:pb-[90px] min-[992px]:pt-[70px] min-[1441px]:pb-[102px] min-[1441px]:pt-[90px]"
      >
        <Container>
          <div className="mx-auto max-w-[1365px]">
            <div className="mb-0 min-[992px]:mb-0">
              <h4 className="mb-[18px] text-left text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:mb-[35px] min-[992px]:text-center min-[992px]:text-[37px] min-[992px]:font-normal min-[992px]:leading-[38px]">
                Inside Our Studio &amp; Craft
              </h4>
              <p className="text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base">
                Inside our studio on Colachel Main Road in Pambanvilai, every project moves from first conversation to
                handover with the same team. Our designers and 3D visualisers build your Design Lookbook; the material
                library holds laminates, acrylics, PU, veneers, hardware, counters and lighting samples; and our project
                managers and supervisors run site execution, quality checks, installation and styling. Weekly photo
                updates keep you informed, and every handover includes a joint walkthrough, care guide and warranty
                documents.
              </p>
            </div>
            <FactoryPhotoGrid
              className="mt-[18px] min-[576px]:mt-[25px] min-[992px]:mt-[35px] min-[1441px]:mt-10"
              images={studioPhotos.map((photo, i) => ({
                media: photo,
                alt: photo.alt || 'Inside the Jacob Design Studio studio in Nagercoil',
                label: 'Jacob Design Studio studio & craft',
                seed: `about-studio-${i}`,
              }))}
            />
          </div>
        </Container>
      </section>

      {/* 6. Design & build direct comparison */}
      <section
        id="FactoryDiscount"
        className="bg-white pb-[30px] pt-[38px] min-[576px]:pb-[50px] min-[576px]:pt-[50px] min-[992px]:pb-20 min-[992px]:pt-[68px] min-[1441px]:pb-[116px] min-[1441px]:pt-[88px]"
      >
        <Container>
          <div className="mx-auto flex max-w-[1320px] flex-col items-center min-[992px]:flex-row">
            <Reveal className="mx-auto mb-[35px] w-full max-w-[360px] min-[768px]:max-w-[400px] min-[992px]:mb-0 min-[992px]:w-[395px] min-[992px]:max-w-none min-[1441px]:w-[410px]">
              <div className="gw-poster flex min-h-[506px] w-full flex-col bg-white px-[28px] py-[32px] shadow-[0_3px_30px_rgba(0,0,0,0.08)] min-[576px]:px-[45px] min-[576px]:py-[40px] min-[992px]:px-[55px] min-[992px]:py-[55px] min-[1441px]:px-[60px] min-[1441px]:py-[60px]">
                <div className="flex flex-1 flex-col" style={POSTER_FONT}>
                  <p className="gw-poster-line text-[24px] uppercase leading-[0.98] text-black min-[576px]:text-[28px] min-[992px]:text-[30px]">
                    Get It
                    <br />
                    Designed
                  </p>
                  <p className="gw-poster-line mt-1 text-[clamp(1.5rem,8.9vw,2.35rem)] uppercase leading-[0.9] text-black min-[576px]:text-[38px] min-[768px]:text-[42px] min-[992px]:text-[40px] min-[1441px]:text-[41px]">Jacob</p>
                  <p className="gw-poster-line text-[clamp(1.45rem,8.2vw,2.3rem)] uppercase leading-[0.9] text-black min-[576px]:text-[56px] min-[768px]:text-[62px] min-[992px]:text-[58px] min-[1441px]:text-[60px]">Studio</p>
                  <div className="mt-3 w-fit max-w-full bg-[#123B44] px-3 py-2">
                    <span className="gw-poster-line block text-[clamp(1.4rem,7.8vw,2.2rem)] uppercase leading-[0.9] text-white min-[576px]:text-[38px] min-[992px]:text-[40px] min-[1441px]:text-[42px]">Built</span>
                  </div>
                  <p className="gw-poster-line mt-1 text-[clamp(1.4rem,8vw,2.25rem)] uppercase leading-[0.9] text-black min-[576px]:text-[56px] min-[768px]:text-[60px] min-[992px]:text-[56px] min-[1441px]:text-[60px]">Styled</p>
                  <div className="mt-4 border-t border-[#D6E4E8] pt-3" style={{ fontFamily: 'var(--font-roboto), Roboto, sans-serif' }}>
                    <p className="text-[10px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-[#5F7479]">
                      One studio, every step
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[#33474D]">
                      Design Lookbook · 3D renders · Material library · Site supervision
                    </p>
                  </div>
                  <div className="mt-auto border-t border-[#D6E4E8] pt-3" style={{ fontFamily: 'var(--font-roboto), Roboto, sans-serif' }}>
                    <p className="text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-[#123B44]">
                      Jacob Design Studio · Nagercoil
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[#33474D]">
                      Designed, built and handed over by one team.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex w-full flex-1 items-center justify-center pl-0 min-[992px]:pl-[95px] min-[1441px]:pl-[144px]">
              <div className="w-full max-w-[500px] min-[576px]:max-w-[610px] min-[992px]:max-w-[640px] min-[1441px]:max-w-[768px]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">Design &amp; build direct, explained</p>
                <p className="mt-2 text-[20px] font-normal leading-[1.25] text-black min-[576px]:text-[24px] min-[992px]:text-[26px]">
                  What you pay for: typical middleman route vs Jacob Design Studio
                </p>

                <div className="mt-6 flex gap-3" role="img" aria-label="Illustrative bar chart comparing a typical middleman route with Jacob Design Studio design and build">
                  {/* Y axis */}
                  <div className="relative h-[230px] w-7 shrink-0 min-[576px]:h-[270px] min-[992px]:h-[290px]">
                    {[5, 4, 3, 2, 1].map((tick, index) => (
                      <span
                        key={tick}
                        className="absolute right-0 -translate-y-1/2 text-[12px] leading-none text-[#33474D]"
                        style={{ top: `${index * 25}%` }}
                      >
                        {tick}
                      </span>
                    ))}
                    <span className="absolute bottom-0 right-[-1px] top-0 w-px bg-[#C7DBE0]" aria-hidden="true" />
                  </div>

                  {/* Plot area */}
                  <div className="relative h-[230px] flex-1 border-b border-[#C7DBE0] min-[576px]:h-[270px] min-[992px]:h-[290px]">
                    {[25, 50, 75].map((pct) => (
                      <span key={pct} className="absolute inset-x-0 h-px bg-[#E8F1F4]" style={{ top: `${pct}%` }} aria-hidden="true" />
                    ))}
                    <div className="absolute inset-0 flex items-end justify-center gap-[16%] px-[8%]">
                      {/* Typical middleman route - stacked illustrative layers */}
                      <div className="flex h-[88%] w-[42%] max-w-[120px] flex-col overflow-hidden" title="Typical middleman route (illustrative)">
                        <div className="h-[11%] w-full bg-[#C7DBE0]" />
                        <div className="h-[16%] w-full border-t border-white bg-[#C7DBE0]" />
                        <div className="h-[23%] w-full border-t border-white bg-[#8a8a8a]" />
                        <div className="h-[50%] w-full border-t border-white bg-[#33474D]" />
                      </div>
                      {/* Jacob Design Studio */}
                      <div className="flex h-[58%] w-[42%] max-w-[120px] flex-col overflow-hidden" title="Jacob Design Studio (illustrative)">
                        <div className="h-[24%] w-full bg-[#123B44]" />
                        <div className="h-[76%] w-full border-t border-white bg-[#33474D]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bar labels */}
                <div className="ml-10 mt-3 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-[14px] font-medium leading-[1.3] text-black min-[576px]:text-[15px]">Typical middleman route</p>
                    <p className="mt-1 text-[11px] leading-[16px] text-[#5F7479] min-[576px]:text-[12px] min-[576px]:leading-[18px]">
                      Dealer margin, transport layers and reseller overhead
                    </p>
                  </div>
                  <div>
                    <p className="text-[14px] font-medium leading-[1.3] text-black min-[576px]:text-[15px]">Jacob Design Studio</p>
                    <p className="mt-1 text-[11px] leading-[16px] text-[#5F7479] min-[576px]:text-[12px] min-[576px]:leading-[18px]">
                      Designed, built and styled by one studio; you approve every line in your lookbook
                    </p>
                  </div>
                </div>

                {/* Legend + disclaimer */}
                <div className="ml-10 mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] leading-[16px] text-[#33474D]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 bg-[#33474D]" aria-hidden="true" /> Build &amp; installation
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 bg-[#123B44]" aria-hidden="true" /> Jacob in-house design &amp; build
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 bg-[#C7DBE0]" aria-hidden="true" /> Middle layers
                  </span>
                </div>
                <p className="ml-10 mt-2 text-[11px] leading-[16px] text-[#5F7479]">
                  Illustrative comparison only, not a quotation. Package offer prices are fixed for the listed scope and BHK,
                  GST extra, and depend on site measurement, customisation and Design Lookbook approval.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-[50px] flex justify-center min-[992px]:mt-[90px]">
            <EnquiryButton
              title="Book a Free Consultation"
              interestLabel="About: Book a Free Consultation"
              contact={contact}
            >
              Book a Free Consultation
            </EnquiryButton>
          </div>
        </Container>
      </section>

      {/* 7. Studio visit split */}
      <section
        id="BranchLocation"
        className="overflow-x-clip bg-[#F4F9FA] pb-8 pt-0 min-[576px]:pb-12 min-[1200px]:pb-[72px] min-[1200px]:pt-20"
      >
        <div className="relative h-[255px] w-full overflow-hidden min-[576px]:h-[300px] min-[992px]:h-[390px] min-[1200px]:hidden">
          <SmartImage
            media={branchImage}
            alt="Jacob Design Studio studio in Pambanvilai, Nagercoil"
            label="Jacob Design Studio studio"
            seed="about-branch"
            sizes="100vw"
          />
        </div>
        <Container>
          <div className="flex flex-col min-[1200px]:flex-row min-[1200px]:items-start min-[1200px]:gap-4">
            <Reveal className="w-full pt-10 min-[1200px]:w-1/2 min-[1200px]:pt-0">
              <h3 className="mb-[22px] text-left text-[22px] font-medium leading-[28px] text-black min-[1200px]:text-[34px] min-[1200px]:font-normal min-[1200px]:leading-[38px]">
                Visit Our Studio in Nagercoil
              </h3>
              <p className="mb-7 text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base">
                We are at {site.addressLines.join(', ')}, near MJ Hospital. Walk through the material and finish library,
                review sample 3D renders from the Design Lookbook and talk through your rooms with the design and project
                team who will handle your build. We serve homes, offices and commercial clients across Nagercoil,
                Kanyakumari district and Tirunelveli. Studio hours: {site.hours}.
              </p>
              <div className="flex justify-center min-[992px]:justify-start">
                <Link href="/locations" className={cn(DL_BTN_SWEEP, 'min-[992px]:mx-0')}>
                  Explore Our Studio &amp; Service Areas
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="hidden min-[1200px]:block min-[1200px]:w-1/2">
              <div className="relative h-[390px] w-full overflow-hidden">
                <SmartImage
                  media={branchImage}
                  alt="Jacob Design Studio studio in Pambanvilai, Nagercoil"
                  label="Jacob Design Studio studio"
                  seed="about-branch"
                  sizes="(min-width: 1200px) 50vw, 100vw"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 8. Handover support */}
      <section
        id="customerSupport"
        className="bg-white pb-[46px] pt-[46px] min-[576px]:pb-[62px] min-[576px]:pt-[60px] min-[992px]:pb-[86px] min-[992px]:pt-[86px] min-[1441px]:pb-[86px] min-[1441px]:pt-[108px]"
      >
        <Container>
          <div className="mx-auto max-w-[1455px]">
            <h3 className="mb-4 text-left text-[22px] font-medium leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:mb-7 min-[992px]:text-center min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px] min-[992px]:text-[#33474D] min-[1441px]:text-[40px] min-[1441px]:leading-[45px]">
              Handover Support &amp; Service Policy
            </h3>
            <p className="mb-[35px] text-justify text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base">
              Every project is checked by our project manager and site supervisor before handover, and we walk you
              through a joint snag list so nothing is left open. Your Design Lookbook, material selections and itemised
              quote stay on record as the agreed scope. If a fitting, finish or hardware issue appears after handover,
              tell us within the warranty period so our team can inspect it and set it right; modular woodwork carries a
              5- to 10-year warranty depending on your package. Changes requested after work has started are quoted
              separately in writing. The people who answer your call are the same studio team that designs and builds
              your project, so support stays direct.
            </p>
            <div className="flex justify-center">
              <EnquiryButton
                title="Talk to Our Studio Team"
                interestLabel="About: Talk to Our Studio Team"
                contact={contact}
              >
                Talk to Our Studio Team
              </EnquiryButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
