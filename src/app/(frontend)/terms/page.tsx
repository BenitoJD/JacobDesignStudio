import type { Metadata } from 'next'
import { CmsPage } from '@/components/layout/CmsPage'
import { getPageBySlug } from '@/lib/data'
import { buildLocalizedMetadata } from '@/i18n/server'


export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('terms')
  return buildLocalizedMetadata({
    title: page?.seo?.title || 'Terms of Service',
    description: page?.seo?.description || 'Terms that apply to Jacob Design Studio interior design & build quotes, Design Lookbook approvals, material selection, GST, payment, project timelines and handover.',
    path: '/terms',
    noIndex: page?.seo?.noIndex,
  })
}

export default function TermsPage() {
  return <CmsPage slug="terms" legal />
}

export const dynamic = 'force-dynamic'
