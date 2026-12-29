import { CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BreadcrumbBar } from '@/components/layout/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { Container } from '@/components/ui/Section'
import { SmartImage } from '@/components/ui/SmartImage'
import { ModelGrid } from '@/components/products/ModelGrid'
import { ProductCtaButton } from '@/components/products/ProductCtaButton'
import { ButtonLink } from '@/components/ui/Button'
import { getProductCtaChannels } from '@/components/products/ctaConfig'
import { productDescription } from '@/components/products/copy'
import { getProductBySlugs, one } from '@/lib/data'
import { formatINR, waLink } from '@/lib/format'
import { breadcrumbSchema, productSchema } from '@/lib/seo'
import type { Media } from '@/lib/types'
import { buildLocalizedMetadata } from '@/i18n/server'

type Props = { params: Promise<{ room: string; type: string; model: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { room, type, model } = await params
  const data = await getProductBySlugs(room, type, model)
  if (!data) return {}
  const p = data.product
  return buildLocalizedMetadata({
    title: p.seo?.title || `${p.name}: ${data.type.name}`,
    description:
      p.seo?.description ||
      p.shortDescription ||
      p.description?.slice(0, 155) ||
      `Design and build ${p.name.toLowerCase()} with Jacob Design Studio in Nagercoil: customised design, trusted materials, finishes and installation with a transparent quote.`,
    path: `/products/${room}/${type}/${model}`,
    image: p.seo?.image || p.gallery?.[0],
    noIndex: p.seo?.noIndex,
  })
}

export default async function ModelPage({ params }: Props) {
  const { room: roomSlug, type: typeSlug, model } = await params
  const data = await getProductBySlugs(roomSlug, typeSlug, model)
  if (!data) notFound()
  const { room, type, product, siblings } = data
  const channels = await getProductCtaChannels()

  const path = `/products/${room.slug}/${type.slug}/${product.slug}`
  const crumbs = [
    { name: room.name || '', path: `/products/${room.slug}` },
    { name: type.name || '', path: `/products/${room.slug}/${type.slug}` },
    { name: product.name || '', path },
  ]

  const gallery = product.gallery || []
  const description = productDescription(product, type, room)
  const paragraphs = description
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
  const snapshot = { kind: 'product', product: product.name, slug: product.slug, type: type.name, room: room.name }
  const interestLabel = `${product.name} (${type.name})`
  const waMessage = `Hi Jacob Design Studio, I'm interested in ${product.name} (${type.name}). Please share design details and a quote.`

  const siblingItems = siblings.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    href: `/products/${room.slug}/${type.slug}/${p.slug}`,
    media: p.gallery?.[0] as Media | undefined,
  }))

  return (
    <>
      <JsonLd
        id="product-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, ...crumbs]),
          productSchema(product, `${process.env.NEXT_PUBLIC_SITE_URL || ''}${path}`),
        ]}
      />

      <style>{`@media (max-width: 991px) { body:has(.product-model-page) > header.absolute { background-color: #F4F9FA; } }`}</style>
      <div className="product-model-page bg-[#F4F9FA] pt-[15px] min-[992px]:mt-10 min-[992px]:pt-10">
        <BreadcrumbBar items={crumbs} tone="sand" />

        <section className="pb-[55px] pt-[15px] min-[576px]:pb-[70px] min-[992px]:pb-[85px] min-[1441px]:pb-[100px]">
          <Container>
            {/* Contained square reference photo: keeps the main component or cabinetry subject clearly visible */}
            <div className="relative mx-auto mb-[22px] aspect-square w-full max-w-[420px] overflow-hidden bg-[#E8F1F4] shadow-[0_22px_55px_-30px_rgba(42,30,22,0.55)] min-[576px]:mb-7 min-[576px]:max-w-[520px] min-[992px]:mb-10 min-[992px]:max-w-[640px] min-[1200px]:mb-[50px] min-[1200px]:max-w-[720px]">
              <SmartImage
                media={gallery[0]}
                alt={one(gallery[0])?.alt || `${product.name} interior reference photo`}
                label={product.name}
                seed={product.slug}
                sizes="(min-width: 1200px) 720px, (min-width: 992px) 640px, (min-width: 576px) 520px, 92vw"
                priority
              />
            </div>

            {/* White description card */}
            <div className="mb-5 bg-white px-[15px] pb-[55px] pt-[25px] min-[576px]:mb-10 min-[576px]:px-[30px] min-[576px]:pb-[60px] min-[576px]:pt-8 min-[992px]:mb-[60px] min-[992px]:px-[60px] min-[992px]:pb-[65px] min-[992px]:pt-10 min-[1441px]:mb-20 min-[1441px]:px-[90px] min-[1441px]:pb-[70px] min-[1441px]:pt-[50px]">
              <h1 className="mb-3 text-center text-[22px] font-bold leading-[28px] text-black min-[576px]:mb-[18px] min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:mb-6 min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px] min-[1441px]:mb-[30px] min-[1441px]:text-[40px] min-[1441px]:leading-[45px]">
                {product.name}
              </h1>
              <div className="pt-[3px] min-[576px]:pt-0 min-[768px]:pt-[7px] min-[992px]:pt-[1px] min-[1200px]:pt-[6px] min-[1441px]:pt-0">
                {paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className="text-left text-[15px] leading-[22px] text-[#33474D] min-[576px]:text-justify min-[576px]:text-[16px] min-[576px]:leading-[26px] [&+&]:mt-3"
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Materials, finishes and design specifications */}
              {(product.materials?.length || product.finishes?.length || product.specs?.length) ? (
                <div className="mt-7 grid gap-7 border-t border-[#E8F1F4] pt-6 min-[992px]:grid-cols-2">
                  <div>
                    {product.materials?.length ? (
                      <div>
                        <h2 className="mb-2 font-display text-[20px] font-medium leading-tight text-black min-[992px]:text-[22px]">Materials we use</h2>
                        <ul className="grid gap-1.5 text-[14px] leading-[22px] text-[#33474D] min-[576px]:text-[15px]">
                          {product.materials.map((m) => (
                            <li key={m} className="flex items-start gap-2">
                              <span className="mt-[8px] size-[5px] shrink-0 rounded-full bg-[#1AA3C8]" aria-hidden="true" />
                              <span>{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {product.finishes?.length ? (
                      <div className="mt-5">
                        <h2 className="mb-2 font-display text-[20px] font-medium leading-tight text-black min-[992px]:text-[22px]">Finish options</h2>
                        <ul className="grid gap-1.5 text-[14px] leading-[22px] text-[#33474D] min-[576px]:text-[15px]">
                          {product.finishes.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <span className="mt-[8px] size-[5px] shrink-0 rounded-full bg-[#1B5461]" aria-hidden="true" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                  {product.specs?.length ? (
                    <div>
                      <h2 className="mb-3 font-display text-[20px] font-medium leading-tight text-black min-[992px]:text-[22px]">Design specifications</h2>
                      <dl className="divide-y divide-[#D6E4E8] border-y border-[#D6E4E8]">
                        {product.specs.map((s) => (
                          <div key={`${s.label}-${s.value}`} className="grid grid-cols-[112px_1fr] gap-3 py-2.5 text-[14px] leading-[21px] min-[576px]:grid-cols-[150px_1fr] min-[576px]:text-[15px]">
                            <dt className="font-medium text-[#0B2228]">{s.label}</dt>
                            <dd className="text-[#33474D]">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {gallery[1] ? (
                <div className="mt-8 grid gap-6 border-t border-[#E8F1F4] pt-8 min-[992px]:grid-cols-[minmax(0,440px)_1fr] min-[992px]:items-center min-[992px]:gap-12 min-[992px]:pt-10">
                  <div className="relative mx-auto aspect-square w-full max-w-[400px] overflow-hidden bg-[#E8F1F4] min-[992px]:mx-0 min-[992px]:max-w-none">
                    <SmartImage
                      media={gallery[1]}
                      alt={one(gallery[1])?.alt || `${product.name} design detail reference photo`}
                      label={product.name}
                      seed={`${product.slug}-detail`}
                      sizes="(min-width: 992px) 440px, (min-width: 576px) 400px, 90vw"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="mb-2 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#123B44]">
                      <ShieldCheck className="size-4 text-[#1AA3C8]" aria-hidden="true" /> Design details
                    </p>
                    <h2 className="font-display text-[24px] font-medium leading-tight text-[#0B2228] min-[992px]:text-[28px]">
                      What&rsquo;s included with this piece
                    </h2>
                    <p className="mt-3 text-[15px] leading-[25px] text-[#33474D]">
                      Every piece is checked against your approved Design Lookbook and finish board before it leaves our
                      studio, and again during installation in your home.
                    </p>
                    <ul className="mt-5 grid gap-3 min-[576px]:grid-cols-2 min-[992px]:grid-cols-1">
                      {[
                        'Made to your room measurements and agreed layout',
                        'Finish and colour matched to your approved material board',
                        'Hardware and fittings chosen to suit your design and daily use',
                        'Delivered, installed and styled by our own project team',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-[22px] text-[#33474D]">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#123B44]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-[13.5px] leading-[21px] text-[#5F7479]">
                      Share your room details and we will confirm the design, materials and a written quote before work
                      begins.
                    </p>
                  </div>
                </div>
              ) : null}

              {/* Compact conversion strip (Jacob Design Studio price / lead time / quote actions) */}
              <div className="mt-7 border-t border-[#E8F1F4] pt-6">
                <div className="flex flex-col items-center justify-center gap-x-7 gap-y-4 text-center min-[768px]:flex-row min-[768px]:flex-wrap">
                  <div>
                    <p className="text-[12px] uppercase tracking-[0.08em] text-[#5F7479]">Indicative starting price</p>
                    <p className="text-[22px] font-medium leading-tight text-[#123B44]">
                      {product.startingPrice ? `From ${formatINR(product.startingPrice)}` : 'On request'}
                    </p>
                  </div>
                  <p className="max-w-[300px] text-[13px] leading-[20px] text-[#33474D]">
                    {product.leadTimeDays
                      ? `Indicative lead time ${product.leadTimeDays} working days after design approval`
                      : 'Lead time confirmed after your design consultation'}
                    {product.warranty ? ` · ${product.warranty}` : ''} · GST extra
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <ProductCtaButton
                      label="Get a Quote for This Design"
                      interestLabel={interestLabel}
                      snapshot={snapshot}
                      channels={channels}
                      className="mx-0"
                    />
                    <ButtonLink
                      href={waLink(channels.whatsappNumber, waMessage)}
                      variant="outline"
                      size="md"
                      className="gap-1.5"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>

            {siblings.length ? (
              <>
                <div className="relative mb-6 hidden text-center before:absolute before:left-0 before:top-1/2 before:h-px before:w-full before:bg-[#ddd] min-[576px]:block min-[992px]:mb-[35px] min-[1200px]:mb-[45px] min-[1441px]:mb-[55px]">
                  <h3 className="relative z-[1] mx-auto inline-block w-fit bg-[#F4F9FA] px-[30px] text-[20px] font-normal leading-[1.3] text-black min-[992px]:px-[38px] min-[1200px]:text-[26px] min-[1441px]:px-[48px] min-[1441px]:text-[30px]">
                    More Designs
                  </h3>
                </div>
                <ModelGrid
                  items={siblingItems}
                  initialDesktop={4}
                  initialMobile={6}
                  stepDesktop={4}
                  stepMobile={3}
                  ariaLabel={`More ${type.name} designs`}
                />
              </>
            ) : null}

            <div className="mt-[30px] flex justify-center min-[992px]:mt-[15px]">
              <ProductCtaButton
                label="Get a Quote for Your Home"
                interestLabel={interestLabel}
                snapshot={snapshot}
                channels={channels}
              />
            </div>
          </Container>
        </section>
      </div>
    </>
  )
}

export const dynamic = 'force-dynamic'
