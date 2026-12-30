import { Clock, Mail, MessageCircle, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { LeadForm } from '@/components/forms/LeadForm'
import { PageHero } from '@/components/layout/PageHero'
import { VisitFacts } from '@/components/locations/SingleBranchSections'
import { MosaicGallery } from '@/components/locations/MosaicGallery'
import { NumberedFaq } from '@/components/locations/NumberedFaq'
import { DlHeading, MapLink } from '@/components/locations/typography'
import { JsonLd } from '@/components/seo/JsonLd'
import { getFAQs, getGalleryAlbums, getLeadSettings, getShowrooms, getSiteSettings, one } from '@/lib/data'
import { PACKAGE_OFFERS } from '@/lib/package-offers'
import { waLink } from '@/lib/format'
import type { Media } from '@/lib/types'
import { breadcrumbSchema, faqSchema } from '@/lib/seo'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    title: 'Contact Jacob Design Studio, Nagercoil: Book a Free Design Consultation',
    description:
      'Talk to our interior design team in Nagercoil. Call or WhatsApp, email us, or visit our studio in Pambanvilai to plan your home, office or commercial interior. We reply within 5 minutes during business hours.',
    path: '/contact',
  })
}

type Props = { searchParams: Promise<{ package?: string; product?: string; service?: string }> }

export default async function ContactPage({ searchParams }: Props) {
  const sp = await searchParams
  const [site, leadSettings, faqs, showrooms, albums] = await Promise.all([
    getSiteSettings(),
    getLeadSettings(),
    getFAQs(),
    getShowrooms(),
    getGalleryAlbums(),
  ])
  const showroom = showrooms[0]
  const generalFaqs = faqs.slice(0, 6)
  const interest = sp.product
    ? `Product: ${sp.product}`
    : sp.service
      ? `Service: ${sp.service}`
      : sp.package
        ? `Package: ${PACKAGE_OFFERS.find((pkg) => pkg.slug === sp.package)?.title ?? sp.package}`
        : undefined

  const interiorAlbum = albums.find((a) => a.albumType !== 'factory') || albums[0]
  const heroImage =
    one(interiorAlbum?.images?.[0]?.image) ||
    one(interiorAlbum?.cover) ||
    one(albums.find((a) => a.albumType === 'factory')?.cover) ||
    null

  const introCopy = `Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. Whether you are planning turnkey home interiors, a modular kitchen, wardrobes, an office fit-out or a commercial space, our team starts with a site visit and a personalised Design Lookbook with 3D renders, material and finish boards, a room-by-room layout and an itemised transparent quote. We serve homeowners, offices and commercial clients across Nagercoil, Kanyakumari district and Tirunelveli. Call or WhatsApp us at ${site.phone}, email ${site.email}, or scroll down for our Nagercoil studio address, studio hours and FAQs. Walk-ins are welcome at our studio on Colachel Main Road, Pambanvilai, during business hours.`

  return (
    <>
      <JsonLd
        id="contact-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]),
          ...(generalFaqs.length ? [faqSchema(generalFaqs)] : []),
        ]}
      />
      <PageHero
        ratio="contact"
        title={
          <>
            <span className="border-b-2 border-white">Let&apos;s design your space</span>{' '}
            <em>or visit our studio</em>
          </>
        }
        image={heroImage as Media | null}
      />

      {/* Intro */}
      <section className="bg-white pb-[42px] pt-[35px] min-[992px]:pb-[82px] min-[992px]:pt-[62px]">
        <div className="container-page">
          <DlHeading bold className="mx-auto mb-[25px] max-w-4xl min-[992px]:mb-[38px]">
            Interior Design &amp; Build in Nagercoil
          </DlHeading>
          <p className="mx-auto max-w-[1320px] text-justify font-display text-[15px] leading-[22px] text-[#33474D] min-[992px]:text-[16px] min-[992px]:leading-[26px]">
            {introCopy}
          </p>
          {showroom ? (
            <div className="mt-[26px] min-[992px]:mt-[36px]">
              <VisitFacts showroom={showroom} site={site} />
            </div>
          ) : null}
        </div>
      </section>

      {/* Enquiry form + direct contact cards */}
      <section id="enquiry" className="bg-white pb-[45px] pt-[42px] min-[992px]:pb-[74px] min-[992px]:pt-[68px]">
        <div className="container-page">
          <DlHeading className="mb-[12px]">Contact Our Design Team</DlHeading>
          <p className="mx-auto mb-[28px] max-w-2xl text-center text-[15px] leading-[22px] text-[#33474D] min-[992px]:mb-[42px] min-[992px]:text-[16px] min-[992px]:leading-[26px]">
            Share your rooms, location and timeline, and our team will call you back with next steps for your free
            consultation. No spam, ever.
          </p>

          <div className="grid gap-[26px] min-[992px]:grid-cols-[1.05fr_0.95fr] min-[992px]:items-start min-[992px]:gap-[40px]">
            <LeadForm
              id="contact-form"
              className="rounded-[2px] border-[#D6E4E8] shadow-[0_2px_25px_rgba(0,0,0,0.07)]"
              source="free_estimate"
              interestLabel={interest}
              defaultCity="Nagercoil"
              title="Tell us about your space"
              subtitle="Share your room count, location and timeline so our design team can prepare for your free consultation."
              submitLabel="Request a free consultation"
              slaMinutes={leadSettings.responseSlaMinutes || 5}
              phone={site.phone}
              phoneE164={site.phoneE164}
              whatsappNumber={site.whatsappNumber}
              turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
            />

            <div className="min-w-0 space-y-[18px]">
              <div className="border border-[#D6E4E8] bg-white p-6 min-[992px]:p-7">
                <h3 className="font-display text-[22px] font-medium leading-[1.1] text-[#0B2228]">Reach us directly</h3>
                <ul className="mt-5 space-y-4 text-[15px] leading-[24px] text-[#33474D]">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 size-5 shrink-0 text-[#123B44]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#5F7479]">Call</p>
                      <a href={`tel:${site.phoneE164}`} className="font-medium text-[#0B2228] hover:text-[#123B44]">
                        {site.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 size-5 shrink-0 text-whatsapp" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#5F7479]">WhatsApp</p>
                      <a
                        href={waLink(site.whatsappNumber, site.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#0B2228] hover:text-[#123B44]"
                      >
                        Chat on WhatsApp →
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 size-5 shrink-0 text-[#123B44]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#5F7479]">Email</p>
                      <a href={`mailto:${site.email}`} className="break-all font-medium text-[#0B2228] hover:text-[#123B44]">
                        {site.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 size-5 shrink-0 text-[#123B44]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#5F7479]">Hours</p>
                      <p className="text-[#0B2228]">{site.hours}</p>
                    </div>
                  </li>
                </ul>
              </div>

              {showroom ? (
                <div className="border border-[#D6E4E8] bg-[#F4F9FA] p-6 min-[992px]:p-7">
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#123B44]">Visit our Nagercoil studio</p>
                  <h3 className="text-[20px] font-medium leading-[24px] text-[#0B2228]">{showroom.name}</h3>
                  <p className="mt-2 text-[15px] leading-[25px] text-[#33474D]">{showroom.address}</p>
                  <p className="mt-2 text-[15px] leading-[25px] text-[#33474D]">
                    Call:{' '}
                    <a href={`tel:${(showroom.phones?.[0] || site.phone).replace(/[^\d+]/g, '')}`} className="hover:text-[#123B44]">
                      {showroom.phones?.[0] || site.phone}
                    </a>
                  </p>
                  {showroom.hours ? (
                    <p className="mt-2 whitespace-pre-line text-[14px] leading-[22px] text-[#33474D]/80">{showroom.hours}</p>
                  ) : null}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <MapLink href={showroom.mapsUrl || site.mapsUrl} />
                    <Link
                      href={`/showrooms/${showroom.slug}`}
                      className="text-[15px] font-medium text-[#123B44] hover:underline"
                    >
                      Studio details &amp; directions →
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {generalFaqs.length ? (
        <section className="bg-[#F4F9FA] pb-[45px] pt-[40px] min-[992px]:pb-[70px] min-[992px]:pt-[62px]">
          <div className="container-page">
            <NumberedFaq
              title="Interior design FAQ"
              name="contact-faq"
              items={generalFaqs.map((f) => ({ id: String(f.id), question: f.question, answer: f.answer }))}
            />
            <p className="mx-auto mt-6 max-w-[1235px] text-[14px] leading-[22px] text-[#33474D] min-[992px]:text-[15px]">
              Can’t find what you need? Call {site.phone} and a real person will answer during business hours, or{' '}
              <Link href="/faq" className="font-medium text-[#123B44] hover:underline">
                read the full FAQ
              </Link>
              .
            </p>
          </div>
        </section>
      ) : null}

      {/* Gallery mosaic CTA */}
      <MosaicGallery
        heading="Ready when you are. Let's design your space."
        ctaLabel="Estimate your interiors"
        ctaHref="/estimate"
      />
    </>
  )
}

export const dynamic = 'force-dynamic'
