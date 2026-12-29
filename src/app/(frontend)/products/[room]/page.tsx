import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BreadcrumbBar } from '@/components/layout/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { Container } from '@/components/ui/Section'
import { ProductBanner } from '@/components/products/ProductBanner'
import { ProductCtaButton } from '@/components/products/ProductCtaButton'
import { TypeShowcase, type TypeShowcaseRow } from '@/components/products/TypeShowcase'
import { getProductCtaChannels } from '@/components/products/ctaConfig'
import { roomBannerCaption, roomIntro, typeIntro } from '@/components/products/copy'
import { getProductsByType, getRoomBySlug, getRooms, getTypesForRoom } from '@/lib/data'
import { absoluteUrl, breadcrumbSchema } from '@/lib/seo'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateStaticParams() {
  const rooms = await getRooms()
  return rooms.map((r) => ({ room: r.slug }))
}

type Props = { params: Promise<{ room: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { room: roomSlug } = await params
  const room = await getRoomBySlug(roomSlug)
  if (!room) return {}
  return buildLocalizedMetadata({
    title: room.seo?.title || `${room.name} Interiors in Nagercoil | Jacob Design Studio`,
    description:
      room.seo?.description ||
      room.description ||
      room.tagline ||
      `Explore ${room.name?.toLowerCase() || 'room'} interiors designed and built by Jacob Design Studio in Nagercoil. See designs, materials, finishes and starting prices.`,
    path: `/products/${room.slug}`,
    image: room.seo?.image || room.heroImage,
  })
}

export default async function RoomPage({ params }: Props) {
  const { room: roomSlug } = await params
  const room = await getRoomBySlug(roomSlug)
  if (!room) notFound()

  const [types, channels] = await Promise.all([getTypesForRoom(room.id), getProductCtaChannels()])
  const rows: TypeShowcaseRow[] = await Promise.all(
    types.map(async (type) => ({
      type,
      products: await getProductsByType(type.id),
      intro: typeIntro(type, room.name),
    })),
  )

  const caption = roomBannerCaption(room)
  const crumbs = [{ name: room.name || '', path: `/products/${room.slug}` }]

  return (
    <>
      <JsonLd
        id="room-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, ...crumbs]),
          {
            '@type': 'CollectionPage',
            '@id': `${absoluteUrl(`/products/${room.slug}`)}#collection`,
            name: `${room.name} Interiors | Jacob Design Studio`,
            url: absoluteUrl(`/products/${room.slug}`),
            description: room.description || room.tagline || undefined,
            isPartOf: { '@id': `${absoluteUrl('/')}#website` },
            inLanguage: 'en-IN',
          },
        ]}
      />

      <ProductBanner
        variant="category"
        strong={caption.strong}
        light={caption.light}
        image={room.heroImage}
        seed={`room-${room.slug}`}
      />

      <BreadcrumbBar items={crumbs} />

      <section className="bg-white pb-[45px] pt-[35px]">
        <Container>
          <h1 className="mb-[30px] text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px] min-[1441px]:text-[40px] min-[1441px]:leading-[45px]">
            {room.slug === 'decorative-units' ? 'Decorative Features for Your Home' : `${room.name} Interiors`}
          </h1>
          <p className="text-justify text-[15px] leading-[22px] text-[#33474D] min-[992px]:text-[16px] min-[992px]:leading-[26px]">
            {roomIntro(room)}
          </p>
        </Container>

        <TypeShowcase room={room} rows={rows} />

        <Container>
          {types.length === 0 ? (
            <p className="mb-[30px] text-center text-[15px] leading-[24px] text-[#33474D]">
              Our {room.name?.toLowerCase()} collection is designed around your home and budget. Call us or share your
              room details and we will put together a personalised Design Lookbook with a transparent quote.
            </p>
          ) : null}

          <div className="flex justify-center">
            <ProductCtaButton
              label="Get a Quote for Your Home"
              interestLabel={`${room.name}: interior design quote`}
              snapshot={{ kind: 'room', room: room.name, slug: room.slug }}
              channels={channels}
            />
          </div>
        </Container>
      </section>
    </>
  )
}

export const dynamic = 'force-dynamic'
