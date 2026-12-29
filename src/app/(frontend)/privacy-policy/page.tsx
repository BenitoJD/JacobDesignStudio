import type { Metadata } from 'next'
import { CmsPage } from '@/components/layout/CmsPage'
import { getPageBySlug } from '@/lib/data'
import { buildLocalizedMetadata } from '@/i18n/server'


export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('privacy-policy')
  return buildLocalizedMetadata({
    title: page?.seo?.title || 'Privacy Policy',
    description: page?.seo?.description || 'How Jacob Design Studio collects, uses and protects personal information shared for interior design enquiries, consultations, site visits and Design Lookbook requests.',
    path: '/privacy-policy',
    noIndex: page?.seo?.noIndex,
  })
}

export default function PrivacyPolicyPage() {
  return <CmsPage slug="privacy-policy" legal />
}

export const dynamic = 'force-dynamic'
