import { Check, Phone, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { RateEstimator } from '@/components/estimate/RateEstimator'
import { PageHero } from '@/components/layout/PageHero'
import { OfferCtaBand } from '@/components/offers/OfferCtaBand'
import { JsonLd } from '@/components/seo/JsonLd'
import { Accordion } from '@/components/ui/Accordion'
import { Container, Section } from '@/components/ui/Section'
import { getFAQs, getLeadSettings, getSiteSettings } from '@/lib/data'
import { waLink } from '@/lib/format'
import { breadcrumbSchema, faqSchema } from '@/lib/seo'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    title: 'Instant Interior Cost Estimate | Jacob Design Studio',
    description:
      'Build a room-by-room interior budget for your home in Nagercoil: modular kitchen, wardrobes, ceilings, flooring, painting and electricals at indicative planning rates. Share your estimate on WhatsApp and request a written quote after a site visit.',
    path: '/estimate',
  })
}

const TRUST_POINTS = [
  { title: 'Free site visit', detail: 'We measure your rooms before confirming the final quote.' },
  { title: 'Design Lookbook', detail: '3D renders and material boards for every room.' },
  { title: 'Written itemised quote', detail: 'Clear inclusions, exclusions and timelines.' },
  { title: 'No obligation', detail: 'Share your estimate on WhatsApp — no pressure.' },
]

export default async function EstimatePage() {
  const [site, leadSettings, faqs] = await Promise.all([getSiteSettings(), getLeadSettings(), getFAQs('cost')])
  const faqList = faqs.slice(0, 6)
  const slaMinutes = leadSettings.responseSlaMinutes || 5

  return (
    <>
      <JsonLd
        id="estimate-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Instant Estimate', path: '/estimate' }]),
          ...(faqList.length ? [faqSchema(faqList)] : []),
          {
            '@type': 'WebApplication',
            name: 'Jacob Design Studio Interior Cost Estimator',
            description:
              'Indicative room-by-room interior cost estimator for homes and offices in Nagercoil, Kanyakumari.',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            browserRequirements: 'Requires JavaScript',
            url: '/estimate',
            provider: { '@type': 'Organization', name: 'Jacob Design Studio' },
          },
        ]}
      />
      <PageHero
        image={site.heroImage}
        title={
          <>
            <span className="border-b-2 border-white">Instant interior</span> <em>cost estimate.</em>
          </>
        }
      />

      <Section tone="canvas" className="py-10 min-[576px]:py-16">
        <Container>
          <div className="mx-auto mb-10 max-w-4xl text-center">
            <p className="text-[15px] leading-[24px] text-body min-[576px]:text-[16px] min-[576px]:leading-[26px]">
              Plan your interior budget room by room — modular kitchen, wardrobes and storage, ceilings and panelling,
              flooring and painting, and electricals. Enter quantities for any item to see an indicative total instantly. No
              phone number needed.
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-body">
              {[
                'Indicative rates for planning',
                'Live total as you type',
                'Share on WhatsApp or request a written quote',
              ].map((point) => (
                <li key={point} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-evergreen" aria-hidden="true" /> {point}
                </li>
              ))}
            </ul>
          </div>
          <RateEstimator
            whatsappNumber={site.whatsappNumber}
            phone={site.phone}
            phoneE164={site.phoneE164}
            slaMinutes={slaMinutes}
          />
          <div className="mt-10 grid gap-4 min-[576px]:grid-cols-2 min-[992px]:grid-cols-4">
            {TRUST_POINTS.map((point) => (
              <div key={point.title} className="border border-line bg-[#F4F9FA] p-4 min-[576px]:p-5">
                <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0B2228]">
                  <Check className="size-4 text-[#123B44]" aria-hidden="true" />
                  {point.title}
                </p>
                <p className="mt-1.5 text-[13px] leading-[20px] text-[#33474D]">{point.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="sand" className="py-12 min-[576px]:py-16">
        <Container className="grid gap-10 min-[992px]:grid-cols-3">
          {[
            {
              t: '1 · How the estimate is calculated',
              d: 'Each line multiplies the quantity you enter by the indicative planning rate for that item. Rates are GST extra and confirmed in a written quote after site measurement and lookbook approval.',
            },
            {
              t: '2 · What’s not in the estimate',
              d: 'GST, civil or structural changes, appliances, loose furniture, approvals and imported finishes unless quoted separately. Your written quote lists every inclusion and exclusion clearly.',
            },
            {
              t: '3 · What happens next',
              d: `Tap “Send estimate on WhatsApp” or request a written quote. Our team usually replies within ${slaMinutes} minutes during business hours, schedules a site visit and measurement, prepares your Design Lookbook and shares an itemised written quote before work begins.`,
            },
          ].map((column) => (
            <div key={column.t}>
              <h2 className="font-display text-xl text-ink">{column.t}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">{column.d}</p>
            </div>
          ))}
        </Container>
      </Section>

      {faqList.length ? (
        <Section tone="canvas" className="py-12 min-[576px]:py-16">
          <Container className="grid gap-10 min-[992px]:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="font-display text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
                Good to know about interior costs
              </h2>
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-body">
                <ShieldCheck className="size-4 text-evergreen" aria-hidden="true" /> No obligation · Site visit and Design
                Lookbook included
              </p>
              <Link href="/faq" className="mt-4 block text-sm font-semibold text-evergreen hover:text-[#1AA3C8]">
                Read all FAQs
              </Link>
              <div className="mt-6 rounded-card border border-line bg-sand/60 p-4 text-[13px] leading-[20px] text-body">
                <p className="font-medium text-ink">Want a sharper number?</p>
                <p className="mt-1">
                  Send your floor plan or room sizes on WhatsApp or call {site.phone} and we&apos;ll schedule a site visit and
                  share a written quote after your Design Lookbook is approved.
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-medium text-evergreen">
                  <Link href="/contact#enquiry" className="hover:underline">
                    Book a site visit →
                  </Link>
                  <Link href="/offers" className="hover:underline">
                    Compare packages →
                  </Link>
                  <a href={`tel:${site.phoneE164}`} className="inline-flex items-center gap-1 hover:underline">
                    <Phone className="size-3.5" aria-hidden="true" /> {site.phone}
                  </a>
                </div>
              </div>
            </div>
            <Accordion
              items={faqList.map((f) => ({ id: String(f.id), question: f.question, answer: f.answer }))}
              name="estimate-faq"
              variant="dl"
              numbered
              defaultFirst
            />
          </Container>
        </Section>
      ) : null}

      <OfferCtaBand
        id="estimate-cta"
        title="Ready to turn your estimate into a written quote?"
        description="Share your estimate on WhatsApp or book a site visit. We’ll measure your rooms, prepare your Design Lookbook and confirm an itemised quote before work begins."
        points={['Written quote after site measurement', 'Design Lookbook with 3D renders', 'Transparent inclusions and timelines']}
        primary={{ label: 'Book a site visit', href: '/contact' }}
        secondary={{ label: 'Compare packages', href: '/offers' }}
        whatsappHref={waLink(
          site.whatsappNumber,
          'Hi Jacob Design Studio, I built an interior estimate and would like a written quote after a site visit.',
        )}
      />
    </>
  )
}

export const dynamic = 'force-dynamic'
