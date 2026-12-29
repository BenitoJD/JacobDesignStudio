import { permanentRedirect } from 'next/navigation'

/**
 * Package detail pages are not used on the new site: the /offers page presents every residential
 * package, its price and room-by-room inclusions together. Redirect any old package detail URL
 * to /offers so shared links and search results keep landing on the current packages page.
 */
export default function PackageDetailRedirectPage() {
  permanentRedirect('/offers')
}

export const dynamic = 'force-dynamic'
