import { Cormorant_Garamond } from 'next/font/google'
import type { Metadata } from 'next'
import { ReferralLanding } from '@/components/referrals/ReferralLanding'
import { REFERRAL_FAQS } from '@/components/referrals/content'
import { JsonLd } from '@/components/seo/JsonLd'
import { getGalleryAlbums, getPageBySlug, getSiteSettings, one } from '@/lib/data'
import { breadcrumbSchema, SITE_URL } from '@/lib/seo'
import type { Media } from '@/lib/types'
import { buildLocalizedMetadata } from '@/i18n/server'

export const dynamic = 'force-dynamic'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-referral-display',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('referrals')
  return buildLocalizedMetadata({
    title: page?.seo?.title || 'Design Partner Programme: Refer a Project | Jacob Design Studio',
    description:
      page?.seo?.description ||
      'Refer a friend, family member, real-estate agent, architect or past client planning a home, office or commercial interior to Jacob Design Studio in Nagercoil and earn a thank-you reward when their project is confirmed.',
    path: '/referrals',
    image: page?.seo?.image || page?.heroImage,
    noIndex: page?.seo?.noIndex,
  })
}

export default async function ReferralsPage() {
  const [site, albums] = await Promise.all([getSiteSettings(), getGalleryAlbums()])

  const interiors = albums
    .filter((a) => a.albumType !== 'factory')
    .flatMap((a) => (a.images || []).map((i) => one(i.image)))
    .filter((m): m is Media => Boolean(m))

  const heroImage = site.heroImage ?? one(albums[0]?.cover) ?? interiors[0] ?? null
  const whyImage =
    site.heroImage ??
    interiors.find((m) => m.filename?.includes('recent-work-1')) ??
    interiors[0] ??
    null
  const ctaImage =
    interiors.find((m) => m.filename?.includes('recent-work-3')) ??
    interiors.find((m) => m.filename?.includes('recent-work-5')) ??
    interiors[2] ??
    interiors[1] ??
    interiors[0] ??
    null

  return (
    <>
      <JsonLd
        id="referrals-schema"
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Design Partner Programme', path: '/referrals' },
          ]),
          { '@type': 'WebPage', name: 'Design Partner Programme: Jacob Design Studio', url: `${SITE_URL}/referrals` },
          {
            '@type': 'FAQPage',
            mainEntity: REFERRAL_FAQS.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ]}
      />
      <div className={cormorant.variable}>
        <ReferralLanding
          heroImage={heroImage}
          whyImage={whyImage}
          ctaImage={ctaImage}
          phone={site.phone}
          phoneE164={site.phoneE164}
          whatsappNumber={site.whatsappNumber}
          socials={{
            facebook: site.facebook,
            youtube: site.youtube,
            linkedin: site.linkedin,
            instagram: site.instagram,
          }}
        />
      </div>
    </>
  )
}
