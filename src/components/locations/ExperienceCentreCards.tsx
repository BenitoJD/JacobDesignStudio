import { MapPin, Phone } from 'lucide-react'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import type { ReactNode } from 'react'
import { DlHeading } from '@/components/locations/typography'
import type { Location, Showroom } from '@/lib/types'

function embedUrl() {
  return 'https://www.openstreetmap.org/export/embed.html?bbox=77.3793%2C8.1645%2C77.3913%2C8.1725&layer=mapnik&marker=8.1685033%2C77.3853138'
}

/**
 * Studio cards (white 431x524 card, shadow, map iframe 220px)
 * with a 3-col coverage / address / map row when the city is a service area.
 */
export function ExperienceCentreCards({
  city,
  location,
  showrooms,
  nearestShowroom,
  sitePhone,
  siteMapsUrl,
  visitHref = '#city-enquiry',
  after,
}: {
  city: string
  location: Location
  showrooms: Showroom[]
  nearestShowroom?: Showroom | null
  sitePhone: string
  siteMapsUrl?: string
  visitHref?: string
  after?: ReactNode
}) {
  const single = showrooms.length === 1
  const hasShowrooms = showrooms.length > 0
  const fallbackShowroom = nearestShowroom || null

  return (
    <section className="bg-white pb-[55px] pt-[42px] min-[992px]:pb-[98px] min-[992px]:pt-[72px]">
      <div className="container-page">
        <DlHeading className="mb-[24px] min-[992px]:mb-[42px]">
          {hasShowrooms ? `Visit Our Studio in ${city}` : `We Design & Build in ${city}`}
        </DlHeading>

        {hasShowrooms ? (
          <>
            <div
              className={
                single
                  ? 'mx-auto w-full max-w-[431px]'
                  : 'grid gap-[22px] min-[768px]:grid-cols-2 min-[992px]:grid-cols-3 min-[992px]:justify-items-center'
              }
            >
              {showrooms.map((s) => {
                const phone = s.phones?.[0] || sitePhone
                const phoneE164 = phone.replace(/[^\d+]/g, '')
                return (
                  <article
                    key={s.id}
                    className="flex w-full min-w-0 flex-col bg-white px-[24px] pb-[26px] pt-[28px] shadow-[0_2px_6px_0_rgba(0,0,0,0.16)] min-[992px]:max-w-[431px] min-[992px]:px-[36px] min-[992px]:pb-[34px] min-[992px]:pt-[34px]"
                  >
                    <h3 className="mb-[18px] text-center text-[18px] font-medium uppercase leading-[24px] text-[#123B44]">
                      {s.name}
                    </h3>
                    <div className="mb-[22px] min-[992px]:mb-[28px]">
                      <p className="mb-[14px] text-center text-[16px] leading-[24px] text-[#33474D] min-[992px]:text-[17px] min-[992px]:leading-[26px]">
                        {s.address}
                      </p>
                      <p className="text-center text-[16px] leading-[24px] text-[#33474D] min-[992px]:text-[17px] min-[992px]:leading-[26px]">
                        Call:{' '}
                        <a href={`tel:${phoneE164}`} className="transition-colors hover:text-[#123B44]">
                          {phone}
                        </a>
                      </p>
                    </div>
                    <div className="mt-auto h-[180px] w-full overflow-hidden bg-[#EDF6F8] min-[992px]:h-[220px]">
                      <iframe
                        title={`Map to ${s.name}`}
                        src={embedUrl()}
                        loading="eager"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full w-full border-0"
                      />
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="mt-[26px] flex flex-col items-center gap-3 text-center min-[992px]:mt-[34px]">
              <Link href={visitHref} className="dl-btn-main btn-sweep">
                Book a Free Consultation
              </Link>
              {single ? (
                <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[14px] text-[#33474D] min-[992px]:text-[15px]">
                  <Link href={`/showrooms/${showrooms[0].slug}`} className="font-medium text-[#123B44] hover:underline">
                    Studio photos, timings &amp; directions →
                  </Link>
                  <Link href={`/locations/${location.slug}`} className="font-medium text-[#123B44] hover:underline">
                    Interior design in {location.city} →
                  </Link>
                </p>
              ) : null}
            </div>
          </>
        ) : (
          <>
            <div className="mx-auto grid max-w-[1320px] gap-[24px] min-[992px]:grid-cols-3 min-[992px]:gap-[16px]">
              <div>
                <p className="text-justify text-[15px] leading-[26px] text-[#33474D] min-[992px]:text-[17px] min-[992px]:leading-[26px]">
                  {[location.intro, location.description].map((s) => (s || '').trim()).filter(Boolean).join(' ')}
                </p>
                <p className="mt-3 text-[15px] leading-[24px] text-[#33474D]/85 min-[992px]:text-[16px]">
                  {city} is a service area: our Nagercoil studio designs and builds interiors for clients here, with site
                  visits arranged across Kanyakumari district and Tirunelveli. Start with a free consultation and a
                  Design Lookbook with 3D renders and an itemised quote.
                </p>
                <Link href={visitHref} className="dl-btn-main btn-sweep mx-0 mt-[22px]">
                  Book a Free Consultation
                </Link>
              </div>

              <div>
                <h3 className="mb-[10px] text-[14px] font-medium uppercase leading-[18px] tracking-[0.02em] text-[#123B44] min-[992px]:mb-[15px] min-[992px]:text-[20px] min-[992px]:leading-[24px]">
                  Studio Address:
                </h3>
                {fallbackShowroom ? (
                  <>
                    <p className="mb-[16px] text-justify text-[15px] leading-[26px] text-[#33474D] min-[992px]:mb-[22px] min-[992px]:text-[17px] min-[992px]:leading-[26px]">
                      {fallbackShowroom.address}
                    </p>
                    <p className="text-[15px] leading-[26px] text-[#33474D] min-[992px]:text-[17px] min-[992px]:leading-[26px]">
                      Call:{' '}
                      <a
                        href={`tel:${(fallbackShowroom.phones?.[0] || sitePhone).replace(/[^\d+]/g, '')}`}
                        className="transition-colors hover:text-[#123B44]"
                      >
                        {fallbackShowroom.phones?.[0] || sitePhone}
                      </a>
                    </p>
                    {fallbackShowroom.hours ? (
                      <p className="mt-3 whitespace-pre-line text-[14px] leading-[24px] text-[#33474D]/80 min-[992px]:text-[15px]">
                        {fallbackShowroom.hours}
                      </p>
                    ) : null}
                    <Link
                      href={`/showrooms/${fallbackShowroom.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#123B44] hover:underline"
                    >
                      <MapPin className="size-[18px]" strokeWidth={1.7} aria-hidden="true" /> Visit our Nagercoil studio →
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="text-[15px] leading-[26px] text-[#33474D]">
                      Jacob Design Studio, Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil, Tamil Nadu 629201.
                    </p>
                    <p className="mt-4 flex items-center gap-2 text-[15px] leading-[26px] text-[#33474D]">
                      <Phone className="size-4 text-[#123B44]" aria-hidden="true" /> {sitePhone}
                    </p>
                  </>
                )}
              </div>

              <div>
                {fallbackShowroom ? (
                  <>
                    <div className="h-[200px] w-full overflow-hidden bg-[#EDF6F8] min-[992px]:h-[270px]">
                      <iframe
                        title={`Map to ${fallbackShowroom.name}`}
                        src={embedUrl()}
                        loading="eager"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full w-full border-0"
                      />
                    </div>
                    <a
                      href={
                        fallbackShowroom.mapsUrl ||
                        siteMapsUrl ||
                        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackShowroom.address)}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#123B44] hover:underline"
                    >
                      <MapPin className="size-[18px]" strokeWidth={1.7} aria-hidden="true" /> Open in Google Maps
                    </a>
                  </>
                ) : (
                  <div className="grid h-[200px] place-items-center border border-[#D6E4E8] bg-[#F4F9FA] text-center text-[15px] text-[#33474D] min-[992px]:h-[270px]">
                    <span>
                      Studio in Nagercoil
                      <br />
                      Site visits across the region
                    </span>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {after ? <div className="mt-[30px] min-[992px]:mt-[44px]">{after}</div> : null}
      </div>
    </section>
  )
}
