import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { OfferCtaBand } from '@/components/offers/OfferCtaBand'
import { OffersBanner } from '@/components/offers/OffersBanner'
import { OfficePackages } from '@/components/offers/OfficePackages'
import { PackageCard } from '@/components/offers/PackageCard'
import { PackageInclusions } from '@/components/offers/PackageInclusions'
import {
  FALLBACK_PACKAGES,
  OFFICE_PACKAGES,
  PACKAGE_FOOTNOTE,
  formatPackagePrice,
  officePackageAnchor,
  packageSavings,
  toPackageView,
  type PackageView,
} from '@/components/offers/packages'
import { JsonLd } from '@/components/seo/JsonLd'
import { Accordion } from '@/components/ui/Accordion'
import { ButtonLink } from '@/components/ui/Button'
import { SmartImage } from '@/components/ui/SmartImage'
import { Container, LineHeading, Section, SectionHeading } from '@/components/ui/Section'
import { getFAQs, getGalleryAlbums, getPackages, getSiteSettings, one } from '@/lib/data'
import { waLink } from '@/lib/format'
import { breadcrumbSchema, faqSchema, itemListSchema } from '@/lib/seo'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    title: 'Interior Design Packages & Offers in Nagercoil | Jacob Design Studio',
    description:
      'Fixed-price turnkey interior packages in Nagercoil: Essential Interiors for a 2 BHK at ₹5.99 Lac*, Premium Interiors for a 3 BHK at ₹10.99 Lac* and Luxe Interiors for a 3 BHK at ₹15.99 Lac*, plus office fit-out packages from ₹2.49 Lac*. GST extra; final quote after site visit and Design Lookbook approval.',
    path: '/offers',
  })
}

function resolveBadge(pkg: PackageView): string | null {
  if (pkg.badge && pkg.badge.trim()) return pkg.badge
  if (pkg.slug === 'premium-interiors') return 'Most popular'
  return null
}

function packageOfferSchema(pkg: PackageView) {
  const url = `/offers#package-${pkg.slug}`
  return {
    '@type': 'Product',
    name: pkg.title,
    description: pkg.description || pkg.tagline || undefined,
    category: 'Interior design & build package',
    brand: { '@type': 'Brand', name: 'Jacob Design Studio' },
    url,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: pkg.offerPrice,
      availability: 'https://schema.org/InStock',
      url,
      seller: { '@type': 'Organization', name: 'Jacob Design Studio' },
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: pkg.offerPrice,
        priceCurrency: 'INR',
        valueAddedTaxIncluded: false,
      },
    },
  }
}

export default async function OffersPage() {
  const [faqs, site, albums, rawPackages] = await Promise.all([
    getFAQs('cost'),
    getSiteSettings(),
    getGalleryAlbums(),
    getPackages(),
  ])
  const packages: PackageView[] = rawPackages.length ? rawPackages.map(toPackageView) : FALLBACK_PACKAGES

  const graph: Record<string, unknown>[] = [
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Offers', path: '/offers' }]),
    itemListSchema(
      [
        ...packages.map((pkg) => ({
          name: `${pkg.title} — ${formatPackagePrice(pkg.offerPrice)} package (${pkg.bhk})`,
          url: `/offers#package-${pkg.slug}`,
          description: pkg.tagline || pkg.description || undefined,
        })),
        ...OFFICE_PACKAGES.map((pkg) => ({
          name: `${pkg.title} — from ${formatPackagePrice(pkg.offerPrice)} package`,
          url: `/offers#${officePackageAnchor(pkg.slug)}`,
          description: pkg.summary,
        })),
      ],
      'Jacob Design Studio interior and office fit-out packages',
    ),
    ...packages.map(packageOfferSchema),
  ]
  if (faqs.length) graph.push(faqSchema(faqs))

  // Deterministic wide banner: site hero image, falling back to the interior album, then any album.
  const interiorAlbum = albums.find((a) => a.albumType === 'interior') ?? albums[0]
  const banner = one(site.heroImage) ?? one(interiorAlbum?.cover) ?? one(interiorAlbum?.images?.[0]?.image) ?? null

  return (
    <>
      <JsonLd id="offers-schema" data={graph} />
      <OffersBanner media={banner} />

      <section
        id="offers"
        className="bg-white pb-[50px] pt-[35px] min-[576px]:pb-[70px] min-[576px]:pt-[45px] min-[992px]:pb-[85px] min-[992px]:pt-[60px] min-[1441px]:pb-[100px] min-[1441px]:pt-[75px]"
      >
        <div className="container-page">
          <LineHeading as="h1" wide>
            Interior Packages &amp; Offers
          </LineHeading>
          <p className="mx-auto mt-4 max-w-[820px] text-center text-[15px] leading-[24px] text-[#33474D] min-[992px]:text-[16px] min-[992px]:leading-[26px]">
            Fixed-price interior packages for homes across Nagercoil and Kanyakumari — choose Essential for a 2 BHK,
            Premium for a 3 BHK or Luxe for a 3 BHK with furnishing and beautification. Every package includes a personalised
            Design Lookbook and is handed over ready to live in. Offer prices are for the listed scope, GST extra, and confirmed
            in a written quote after site measurement.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/estimate" variant="primary" size="lg">
              Find my package <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#inclusions" variant="outline" size="lg">
              Compare package inclusions
            </ButtonLink>
          </div>

          <div className="mt-[40px] flex flex-wrap justify-center gap-5 min-[992px]:gap-6 min-[1200px]:gap-7">
            {packages.map((pkg) => (
              <div
                key={pkg.slug}
                className="w-full min-[768px]:w-[calc(50%-10px)] min-[992px]:w-[calc(33.333%-16px)] min-[1200px]:w-[calc(33.333%-19px)]"
              >
                <PackageCard pkg={pkg} whatsappNumber={site.whatsappNumber} />
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-[12px] leading-[18px] text-[#5F7479]">
            *{' '}{PACKAGE_FOOTNOTE}
          </p>
        </div>
      </section>

      <Section id="inclusions" tone="sand" className="py-12 min-[576px]:py-16 min-[992px]:py-20">
        <Container>
          <SectionHeading
            align="center"
            title="What’s included in each package"
            description="Every package is planned room by room in your Design Lookbook — the complete scope below is included in your package, with finishes, hardware and any customisation confirmed in writing before work begins."
            className="mb-8 min-[992px]:mb-11"
          />
          <div className="space-y-8 min-[992px]:space-y-10">
            {packages.map((pkg) => {
              const badge = resolveBadge(pkg)
              const popular = pkg.slug === 'premium-interiors' || badge?.toLowerCase() === 'most popular'
              const detailImage = pkg.gallery[1] ?? pkg.gallery[0] ?? pkg.heroImage ?? null
              return (
                <div
                  key={pkg.slug}
                  id={`package-${pkg.slug}`}
                  className="scroll-mt-28 border border-[#D6E4E8] bg-white p-5 shadow-[0_18px_48px_rgba(11,34,40,0.06)] min-[576px]:p-7 min-[992px]:p-8"
                >
                  <div className="flex flex-col gap-4 border-b border-[#E8F1F4] pb-5 min-[768px]:flex-row min-[768px]:items-end min-[768px]:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">
                          {pkg.eyebrow || pkg.bhk}
                        </p>
                        {badge ? (
                          <span
                            className={`inline-flex shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                              popular ? 'bg-[#123B44] text-white' : 'bg-[#E3F0F4] text-[#123B44]'
                            }`}
                          >
                            {badge}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-2 font-display text-[22px] font-semibold leading-[28px] text-[#0B2228] min-[576px]:text-[24px] min-[992px]:text-[28px] min-[992px]:leading-[34px]">
                        {pkg.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-[20px] text-[#5F7479]">
                        {pkg.bhk}
                        {pkg.bhk && pkg.people ? ' · ' : ''}
                        {pkg.people}
                      </p>
                    </div>
                    <div className="shrink-0 min-[768px]:text-right">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-[768px]:justify-end">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">Offer price</p>
                        {pkg.originalPrice && pkg.originalPrice > pkg.offerPrice ? (
                          <span className="text-[12px] font-medium text-[#5F7479] line-through decoration-[#5F7479]/70">
                            {formatPackagePrice(pkg.originalPrice)}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 font-display text-[26px] font-semibold leading-none text-[#123B44] min-[576px]:text-[30px]">
                        {formatPackagePrice(pkg.offerPrice)}
                        <span className="align-super text-[14px]">*</span>
                      </p>
                      <div className="mt-2 flex min-h-[24px] flex-wrap items-center gap-2 min-[768px]:justify-end">
                        {packageSavings(pkg.originalPrice, pkg.offerPrice) ? (
                          <span className="inline-flex rounded-full bg-[#E3F0F4] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#123B44]">
                            Save {formatPackagePrice(packageSavings(pkg.originalPrice, pkg.offerPrice))}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-[11px] uppercase tracking-[0.1em] text-[#5F7479]">
                        Fixed package price · GST extra
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6 min-[992px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] min-[992px]:gap-10">
                    <div>
                      <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden bg-[#0B2228]">
                        <SmartImage
                          media={detailImage}
                          alt={`${pkg.title} — ${pkg.tagline || pkg.bhk}`}
                          label={pkg.title}
                          seed={`package-${pkg.slug}-detail`}
                          sizes="(min-width: 992px) 460px, 100vw"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06161B]/35 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                      </div>
                      {pkg.tagline ? (
                        <p className="text-[15px] font-medium leading-[23px] text-[#0B2228] min-[576px]:text-[16px]">{pkg.tagline}</p>
                      ) : null}
                      {pkg.description ? (
                        <p className="mt-3 text-[14px] leading-[22px] text-[#33474D] min-[576px]:text-[15px] min-[576px]:leading-[24px]">
                          {pkg.description}
                        </p>
                      ) : null}
                      {pkg.highlights.length ? (
                        <ul className="mt-4 space-y-2 text-[13px] leading-[20px] text-[#33474D] min-[576px]:text-[14px]">
                          {pkg.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2">
                              <Check className="mt-0.5 size-4 shrink-0 text-[#123B44]" aria-hidden="true" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {pkg.customisationNote ? (
                        <div className="mt-5 border border-[#D6E4E8] bg-[#F4F9FA] p-4 text-[13px] leading-[20px] text-[#33474D]">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#123B44]">Customise this package</p>
                          <p className="mt-1.5">{pkg.customisationNote}</p>
                        </div>
                      ) : null}
                    </div>
                    <div>
                      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#123B44]">
                        Room-by-room inclusions
                      </p>
                      <PackageInclusions pkg={pkg} />
                      {pkg.footnotes.length ? (
                        <ul className="mt-4 space-y-1 text-[11px] leading-[17px] text-[#5F7479]">
                          {pkg.footnotes.map((footnote, index) => (
                            <li key={`${footnote.mark}-${index}`}>
                              <span className="font-semibold text-[#123B44]">{footnote.mark}</span> {footnote.text}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      <Section id="office-fitouts" tone="canvas" className="py-12 min-[576px]:py-16 min-[992px]:py-20">
        <Container>
          <SectionHeading
            align="center"
            title="Office & Commercial Fit-out Packages"
            description="Workspaces, cabins, showrooms and cafés designed and built around how your team works. Fixed starting package prices for the listed capacity; GST extra, final scope after site visit and Design Lookbook approval."
            className="mb-8 min-[992px]:mb-11"
          />
          <OfficePackages whatsappNumber={site.whatsappNumber} />
          <p className="mt-5 text-center text-[12px] leading-[18px] text-[#5F7479]">
            *{' '}Starting package price for the listed capacity; GST extra. Final scope confirmed after site visit, measurement and Design Lookbook approval.
          </p>
        </Container>
      </Section>

      <OfferCtaBand
        id="build-package"
        title="Not sure which package fits?"
        description="Compare the three offers or talk to a designer — we tailor your package, rooms and finishes to your home and budget. Every project starts with a Design Lookbook and an itemised written quote before work begins."
        points={['Compare Essential, Premium and Luxe offers', 'Swap rooms, finishes and furnishing', 'Site visit and lookbook before you commit']}
        primary={{ label: 'Find my package', href: '/estimate' }}
        secondary={{ label: 'Talk to a designer', href: '/contact' }}
        whatsappHref={waLink(
          site.whatsappNumber,
          'Hi Jacob Design Studio, I would like help choosing an interior package and building a custom quote.',
        )}
      />

      {faqs.length ? (
        <Section id="faqs" tone="sand" className="py-12 min-[576px]:py-16 min-[992px]:py-20">
          <Container className="grid gap-10 min-[992px]:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="text-[22px] font-bold leading-[28px] text-black min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px] min-[992px]:text-[#33474D]">
                What you should know before choosing a package
              </h2>
              <p className="mt-4 text-[15px] leading-[24px] text-[#33474D] min-[992px]:text-[16px] min-[992px]:leading-[26px]">
                Still deciding? Call {site.phone} or message us on WhatsApp — we’ll compare what each package covers for your
                home, with no pressure.
              </p>
              <Link href="/faq" className="mt-5 inline-flex text-sm font-semibold text-[#123B44] link-underline">
                Read all FAQs
              </Link>
              <div className="mt-7 rounded-[8px] border border-[#D6E4E8] bg-white/70 p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">
                  What helps us quote accurately
                </p>
                <ul className="mt-3 space-y-2 text-[14px] leading-[21px] text-[#33474D]">
                  {[
                    'Floor plan or rough room sizes',
                    'Number of bedrooms and your kitchen layout',
                    'Preferred finishes, timeline and budget range',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-[8px] size-[5px] shrink-0 rounded-full bg-[#123B44]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium text-[#123B44]">
                  <a href={`tel:${site.phoneE164}`} className="hover:underline">
                    <Phone className="mr-1 inline size-3.5" aria-hidden="true" />
                    Call {site.phone}
                  </a>
                  <a
                    href={waLink(
                      site.whatsappNumber,
                      'Hi Jacob Design Studio, I would like help choosing the right interior package for my home.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp us →
                  </a>
                </div>
              </div>
            </div>
            <Accordion
              items={faqs.map((f) => ({ id: String(f.id), question: f.question, answer: f.answer }))}
              name="offers-faq"
              variant="dl"
              numbered
              defaultFirst
            />
          </Container>
        </Section>
      ) : null}
    </>
  )
}

export const dynamic = 'force-dynamic'
