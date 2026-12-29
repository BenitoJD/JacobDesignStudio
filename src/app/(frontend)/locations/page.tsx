import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DlHeading } from '@/components/locations/typography'
import { NumberedFaq } from '@/components/locations/NumberedFaq'
import { branchFaqs } from '@/components/locations/content'
import {
  CoverageRouteBoard,
  DirectionsPanel,
  FactorySnapshot,
  OnSiteSplit,
  VisitFacts,
} from '@/components/locations/SingleBranchSections'
import { PageHero } from '@/components/layout/PageHero'
import { CtaBand } from '@/components/sections/CtaBand'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { JsonLd } from '@/components/seo/JsonLd'
import { getFAQs, getShowrooms, getSiteSettings } from '@/lib/data'
import { breadcrumbSchema, faqSchema } from '@/lib/seo'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const [showrooms] = await Promise.all([getShowrooms()])
  const showroom = showrooms[0]
  return buildLocalizedMetadata({
    title: 'Locations: Nagercoil Studio & Service Areas in Kanyakumari District',
    description:
      'Visit our interior design studio in Nagercoil, Pambanvilai. We design and build homes, offices and commercial interiors across Nagercoil, Kanyakumari district and Tirunelveli, with site visits arranged from our single studio.',
    path: '/locations',
    image: showroom?.coverImage,
  })
}

export default async function LocationsPage() {
  const [showrooms, site, locationFaqs] = await Promise.all([
    getShowrooms(),
    getSiteSettings(),
    getFAQs('locations'),
  ])
  const showroom = showrooms[0]
  if (!showroom) notFound()

  const faqs = branchFaqs({ showroom, phone: site.phone, dbFaqs: locationFaqs })

  return (
    <>
      <JsonLd
        id="locations-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Studio & service areas', path: '/locations' }]),
          ...(faqs.length ? [faqSchema(faqs.map((f) => ({ question: f.question, answer: String(f.answer || '') })))] : []),
        ]}
      />

      <PageHero
        ratio="contact"
        title={
          <>
            <span className="border-b-2 border-white">Our Nagercoil studio</span>{' '}
            <em>&amp; service areas</em>
          </>
        }
        image={showroom.coverImage}
      />

      <section className="bg-white pb-[30px] pt-[30px] min-[992px]:pb-[46px] min-[992px]:pt-[54px]">
        <div className="container-page">
          <VisitFacts showroom={showroom} site={site} />
          <div className="mt-[28px] grid gap-5 min-[992px]:mt-[38px] min-[992px]:grid-cols-[1.05fr_0.95fr] min-[992px]:items-start min-[992px]:gap-[52px]">
            <DlHeading bold align="left" className="mb-0 max-w-[520px]">
              One studio. Every project designed and built here.
            </DlHeading>
            <div className="space-y-3 text-[15px] leading-[24px] text-[#33474D] min-[992px]:text-[16px] min-[992px]:leading-[26px]">
              <p>
                Jacob Design Studio is a full-service interior design and build studio in Nagercoil. Homeowners, offices
                and commercial clients visit our studio on Colachel Main Road in Pambanvilai to see material and finish
                boards, review a Design Lookbook with 3D renders and plan their project with our design team.
              </p>
              <p>
                We serve Nagercoil, Kanyakumari district and Tirunelveli. These are service areas for site visits and
                project delivery, not branch offices. Every project is designed, supervised and handed over by our own
                team from this single studio.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CoverageRouteBoard showroom={showroom} site={site} />
      <OnSiteSplit showroom={showroom} />
      <DirectionsPanel showroom={showroom} site={site} />
      <FactorySnapshot />

      <section className="bg-white pb-[34px] pt-[28px] min-[992px]:pb-[64px] min-[992px]:pt-[48px]">
        <div className="container-page">
          <DlHeading className="mb-[22px] min-[992px]:mb-[34px]">From first visit to handover, one team</DlHeading>
          <ProcessSteps />
        </div>
      </section>

      <section className="bg-white pb-[42px] pt-[18px] min-[992px]:pb-[70px] min-[992px]:pt-[26px]">
        <div className="container-page">
          <NumberedFaq title="Studio & service-area FAQ" name="locations-faq" items={faqs} />
        </div>
      </section>

      <CtaBand
        title="Let's design your space. Book a free site visit."
        points={[
          'Free consultation and site visit across Kanyakumari district and Tirunelveli',
          'Personalised Design Lookbook with 3D renders and an itemised transparent quote',
          'Turnkey packages from ₹1,499 per sq.ft; GST extra, final quote after site visit',
        ]}
        defaultCity="Nagercoil"
      />
    </>
  )
}

export const dynamic = 'force-dynamic'
