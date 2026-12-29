import { permanentRedirect } from 'next/navigation'

type Props = { params: Promise<{ city: string; service: string }> }

/**
 * City × service doorway pages are retired. The service page is the canonical URL for
 * each service now that Jacob Design Studio operates one studio in Nagercoil.
 */
export default async function CityServiceRedirectPage({ params }: Props) {
  const { service } = await params
  permanentRedirect(`/services/${service}`)
}

export const dynamic = 'force-dynamic'
