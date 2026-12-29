import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { CutoutHeading } from '@/components/locations/typography'
import { SmartImage } from '@/components/ui/SmartImage'
import { cn } from '@/lib/format'
import type { ProductCategory } from '@/lib/types'

type MosaicRoom = {
  room: ProductCategory
  label: string
}

const ROOM_SPEC: { slug: string; label: string; fallback: string }[] = [
  { slug: 'kitchen', label: 'Kitchen', fallback: 'Kitchen' },
  { slug: 'bedroom', label: 'Bedroom', fallback: 'Bedroom' },
  { slug: 'living-room', label: 'Living Room', fallback: 'Living Room' },
  { slug: 'dining-room', label: 'Dining Room', fallback: 'Dining Room' },
]

function Tile({ item, className, sizes, big }: { item: MosaicRoom; className: string; sizes: string; big?: boolean }) {
  return (
    <Link
      href={`/products/${item.room.slug}`}
      className={`group relative block overflow-hidden bg-white ${className}`}
    >
      <span className="absolute inset-0 overflow-hidden transition-all duration-500 ease-out group-hover:scale-[1.1] group-hover:opacity-20 group-focus-visible:scale-[1.1] group-focus-visible:opacity-20 motion-reduce:transition-none">
        <SmartImage media={item.room.heroImage} label={item.label} seed={item.room.slug} sizes={sizes} />
      </span>
      <span
        className={cn(
          'absolute inset-0 z-10 grid place-items-center px-3 text-center font-display font-bold uppercase leading-[1.05] tracking-normal text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.3)] transition-colors duration-500 group-hover:text-[#123B44] group-focus-visible:text-[#123B44]',
          big
            ? 'text-[32px] min-[992px]:text-[48px] min-[1200px]:text-[56px] min-[1440px]:text-[64px]'
            : 'text-[24px] min-[992px]:text-[34px] min-[1200px]:text-[38px] min-[1440px]:text-[42px]',
        )}
      >
        {item.label}
      </span>
    </Link>
  )
}

/**
 * Room mosaic: kitchen, bedroom, living room and dining room interiors we design and build.
 * 70/30 asymmetric layout (kitchen top-left; bedroom + living bottom-left; dining tall right).
 */
export function RoomMosaic({
  rooms,
  heading = 'Rooms We Design & Build',
  ctaHref = '/contact#enquiry',
  ctaLabel = 'Book a Free Consultation',
}: {
  rooms: ProductCategory[]
  heading?: string
  ctaHref?: string
  ctaLabel?: string
}) {
  const items: MosaicRoom[] = ROOM_SPEC.map((spec) => {
    const found =
      rooms.find((r) => r.slug === spec.slug && (r.parent === null || r.parent === undefined || typeof r.parent === 'object')) ||
      rooms.find((r) => r.slug === spec.slug) ||
      rooms.find((r) => r.name?.toLowerCase() === spec.fallback.toLowerCase())
    return found ? { room: found, label: spec.label } : null
  }).filter((x): x is MosaicRoom => Boolean(x))

  if (items.length < 4) return null
  const [kitchen, bedroom, living, dining] = items

  return (
    <section className="bg-[#F4F9FA] pb-[45px] pt-[45px] min-[992px]:pb-[55px] min-[992px]:pt-[65px]">
      <div className="container-page">
        <CutoutHeading>{heading}</CutoutHeading>

        {/* Desktop 70/30 mosaic */}
        <div className="hidden h-[646px] grid-cols-[928fr_392fr] gap-[6px] min-[992px]:grid">
          <div className="grid min-w-0 grid-rows-2 gap-[6px]">
            <Tile item={kitchen} className="h-full w-full" sizes="(min-width: 992px) 68vw, 70vw" big />
            <div className="grid grid-cols-2 gap-[6px]">
              <Tile item={bedroom} className="h-full w-full" sizes="34vw" />
              <Tile item={living} className="h-full w-full" sizes="34vw" />
            </div>
          </div>
          <Tile item={dining} className="h-full w-full" sizes="30vw" />
        </div>

        {/* Mobile mosaic */}
        <div className="flex flex-col gap-[3px] min-[992px]:hidden">
          <Tile item={kitchen} className="h-[195px] w-full" sizes="(max-width: 991px) 100vw, 1px" big />
          <div className="grid h-[155px] grid-cols-2 gap-[3px]">
            <Tile item={bedroom} className="h-full w-full" sizes="50vw" />
            <Tile item={living} className="h-full w-full" sizes="50vw" />
          </div>
          <Tile item={dining} className="h-[195px] w-full" sizes="(max-width: 991px) 100vw, 1px" big />
        </div>

        <div className="mt-[30px] text-center min-[992px]:mt-[52px]">
          <Link href={ctaHref} className="dl-btn-main btn-sweep">
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
