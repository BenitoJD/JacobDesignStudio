import { permanentRedirect } from 'next/navigation'

type Props = { params: Promise<{ city: string }> }

/**
 * Only one physical studio exists - Jacob Design Studio in Nagercoil.
 * Retired city hub URLs permanently redirect to the canonical showroom/visit page.
 */
export default async function LocationRedirectPage({ params }: Props) {
  const { city } = await params
  if (city === 'nagercoil') permanentRedirect('/showrooms/nagercoil')
  permanentRedirect('/locations#service-areas')
}

export const dynamic = 'force-dynamic'
