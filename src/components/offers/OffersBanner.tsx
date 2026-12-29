import Image from 'next/image'
import { SmartImage } from '@/components/ui/SmartImage'
import { normalizeMediaUrl } from '@/lib/format'
import type { Media } from '@/lib/types'

const FALLBACK_BANNER = '/jds/photos/hero-living.jpg'

/**
 * Image-only inner banner for /offers. Keeps `.hero-under-header` so the global transparent header
 * sits over the photograph (same behaviour as D'LIFE #InnerBanner). No text or buttons over the image.
 * Uses the CMS hero image when available and falls back to a bundled interior photograph.
 */
export function OffersBanner({ media, fallbackSrc = FALLBACK_BANNER }: { media: Media | null; fallbackSrc?: string }) {
  const hasMedia = Boolean(media && normalizeMediaUrl(media.url))
  return (
    <section
      className="hero-under-header relative isolate overflow-hidden bg-[#0B2228]"
      aria-label="Jacob Design Studio interior packages and offers"
    >
      <div className="relative aspect-[428/745] w-full min-[468px]:aspect-[1920/670] min-[1921px]:aspect-auto min-[1921px]:h-[min(760px,72svh)]">
        {hasMedia ? (
          <SmartImage
            media={media}
            alt=""
            label="Jacob Design Studio interior packages"
            seed="offers-banner"
            sizes="100vw"
            priority
          />
        ) : (
          <Image src={fallbackSrc} alt="" fill sizes="100vw" priority className="object-cover" />
        )}
      </div>
    </section>
  )
}
