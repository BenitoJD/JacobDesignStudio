import { ArrowRight, Check, Clock, Mail, MapPin, MessageCircle, PackageOpen, Phone, Truck } from 'lucide-react'
import Image from 'next/image'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { extraLandmark } from '@/components/locations/content'
import { DlHeading } from '@/components/locations/typography'
import { FACTORY_STATS, MACHINE_TILES, SERVICE_ZONES } from '@/components/locations/coverage'
import type { SiteSettingsView } from '@/lib/data'
import { waLink } from '@/lib/format'
import type { Showroom } from '@/lib/types'

function telDigits(showroom: Showroom, site: SiteSettingsView) {
  return (showroom.phones?.[0] || site.phone).replace(/[^\d+]/g, '') || site.phoneE164
}

/** OpenStreetMap embed centred on the Jacob Design Studio studio in Nagercoil; loads without API keys or cookies. */
const MAP_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=77.3793%2C8.1645%2C77.3913%2C8.1725&layer=mapnik&marker=8.1685033%2C77.3853138'

function mapEmbed() {
  return MAP_EMBED_URL
}

function mapLink(showroom: Showroom, site: SiteSettingsView) {
  return showroom.mapsUrl || site.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(showroom.address)}`
}

/** Four-cell NAP facts strip - address, hours, phone/WhatsApp, studio visits. */
export function VisitFacts({ showroom, site }: { showroom: Showroom; site: SiteSettingsView }) {
  const phone = showroom.phones?.[0] || site.phone
  const hours = (showroom.hours || site.hours).replace(/\n/g, ' · ')
  return (
    <div className="grid border-y border-[#D6E4E8] min-[576px]:grid-cols-2 min-[992px]:grid-cols-4">
      <div className="border-b border-[#D6E4E8] py-5 min-[576px]:pr-5 min-[992px]:border-b-0 min-[992px]:border-r min-[992px]:px-5 min-[992px]:pl-0">
        <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5F7479]">
          <MapPin className="size-4 text-[#123B44]" aria-hidden="true" /> Design studio
        </p>
        <p className="mt-2 text-[14px] leading-[21px] text-[#0B2228]">{showroom.address}</p>
      </div>
      <div className="border-b border-[#D6E4E8] py-5 min-[576px]:pl-5 min-[992px]:border-b-0 min-[992px]:border-r min-[992px]:px-5 min-[576px]:max-[991px]:border-l">
        <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5F7479]">
          <Clock className="size-4 text-[#123B44]" aria-hidden="true" /> Studio hours
        </p>
        <p className="mt-2 text-[14px] leading-[21px] text-[#0B2228]">{hours}</p>
      </div>
      <div className="border-b border-[#D6E4E8] py-5 min-[576px]:border-b-0 min-[992px]:border-r min-[992px]:px-5">
        <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5F7479]">
          <Phone className="size-4 text-[#123B44]" aria-hidden="true" /> Call or WhatsApp
        </p>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] leading-[21px]">
          <a href={`tel:${telDigits(showroom, site)}`} className="font-medium text-[#0B2228] hover:text-[#123B44]">
            {phone}
          </a>
          <a
            href={waLink(showroom.whatsapp || site.whatsappNumber, site.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#123B44] hover:underline"
          >
            <MessageCircle className="size-3.5" aria-hidden="true" /> WhatsApp
          </a>
        </p>
      </div>
      <div className="py-5 min-[576px]:max-[991px]:border-l min-[576px]:max-[991px]:border-[#D6E4E8] min-[992px]:px-5">
        <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5F7479]">
          <PackageOpen className="size-4 text-[#123B44]" aria-hidden="true" /> Visit &amp; consultations
        </p>
        <p className="mt-2 text-[14px] leading-[21px] text-[#0B2228]">
          See materials and finishes, review your Design Lookbook and book a site visit.
        </p>
      </div>
    </div>
  )
}

/** Single studio origin card + delivery service-area rows (not branches). */
export function CoverageRouteBoard({ showroom, site }: { showroom: Showroom; site: SiteSettingsView }) {
  const maps = mapLink(showroom, site)
  const hours = (showroom.hours || site.hours).replace(/\n/g, ' · ')
  return (
    <section id="service-areas" className="scroll-mt-[110px] bg-[#F4F9FA] pb-[42px] pt-[38px] min-[992px]:pb-[72px] min-[992px]:pt-[62px]">
      <div className="container-page">
        <div className="mb-[26px] grid gap-4 min-[992px]:mb-[34px] min-[992px]:grid-cols-[1.05fr_0.95fr] min-[992px]:items-end">
          <DlHeading align="left" className="mb-0">
            One studio. Service across the region.
          </DlHeading>
          <p className="text-[14px] leading-[23px] text-[#33474D] min-[992px]:text-right min-[992px]:text-[15px] min-[992px]:leading-[25px]">
            These are service areas, not branches. Every project is designed and managed from our Nagercoil studio. We
            arrange site visits, material selection and project delivery across Kanyakumari district and Tirunelveli.
          </p>
        </div>

        <div className="grid gap-[18px] min-[992px]:grid-cols-[0.84fr_1.16fr] min-[992px]:gap-[22px]">
          <article className="flex min-w-0 flex-col overflow-hidden bg-[#123B44] text-white">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/jds/photos/hero-showroom.jpg"
                alt="Material and finish library at the Jacob Design Studio studio in Nagercoil"
                fill
                sizes="(min-width: 992px) 40vw, 100vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#123B44]/70 via-transparent to-black/10" aria-hidden="true" />
            </div>
            <div className="flex flex-1 flex-col p-6 min-[992px]:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">The only studio</p>
              <h3 className="mt-2 font-display text-[25px] font-normal leading-[29px] text-white min-[992px]:text-[30px] min-[992px]:leading-[34px]">
                {showroom.name}
              </h3>
              <p className="mt-3 flex items-start gap-2.5 text-[14px] leading-[22px] text-white/85">
                <MapPin className="mt-1 size-4 shrink-0 text-white/75" aria-hidden="true" /> {showroom.address}
              </p>
              <p className="mt-2 flex items-start gap-2.5 text-[14px] leading-[22px] text-white/85">
                <Clock className="mt-1 size-4 shrink-0 text-white/75" aria-hidden="true" /> {hours}
              </p>
              <p className="mt-2 flex items-start gap-2.5 text-[14px] leading-[22px] text-white/85">
                <Phone className="mt-1 size-4 shrink-0 text-white/75" aria-hidden="true" /> {showroom.phones?.[0] || site.phone}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-6">
                <a
                  href={maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[42px] items-center gap-2 rounded-[8px] border border-white/50 px-4 text-[13px] font-medium text-white transition-colors hover:bg-white/10 min-[992px]:h-[45px] min-[992px]:px-5"
                >
                  <MapPin className="size-4" aria-hidden="true" /> Get directions
                </a>
                <Link href={`/showrooms/${showroom.slug}#visit`} className="text-[14px] font-medium text-white underline-offset-4 hover:underline">
                  Plan a studio visit →
                </Link>
              </div>
            </div>
          </article>

          <div className="flex min-w-0 flex-col">
            <p className="mb-3 text-[14px] leading-[22px] text-[#33474D]">
              Site visits and project delivery are arranged across the region from our single Nagercoil studio. The same
              design team, packages and finishes apply wherever your project is.
            </p>
            <div className="flex flex-col divide-y divide-[#C7DBE0] border-y border-[#C7DBE0]">
              {SERVICE_ZONES.map((zone) => (
                <article key={zone.id} className="grid gap-2 py-5 min-[576px]:grid-cols-[64px_1fr] min-[576px]:gap-x-4 min-[576px]:gap-y-1">
                  <span className="font-display text-[30px] font-normal leading-none text-[#123B44]" aria-hidden="true">
                    {zone.number}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5F7479]">
                      Service area {zone.number} · {zone.state}
                    </p>
                    <h3 className="mt-1 font-display text-[21px] font-medium leading-[25px] text-[#0B2228] min-[992px]:text-[24px] min-[992px]:leading-[29px]">
                      {zone.label}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {zone.towns.map((town) => (
                        <span key={town} className="inline-flex rounded-full border border-[#C7DBE0] bg-white/75 px-2.5 py-1 text-[12px] leading-[16px] text-[#33474D]">
                          {town}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[13px] leading-[20px] text-[#33474D]">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="size-3.5 text-[#123B44]" aria-hidden="true" /> Site visits: arranged from Nagercoil
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="size-3.5 text-[#123B44]" aria-hidden="true" /> Design, build &amp; handover: one studio
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3 rounded-[8px] border border-[#C7DBE0] bg-white/75 p-4 min-[576px]:flex-row min-[576px]:items-center min-[576px]:justify-between">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 size-4 shrink-0 text-[#123B44]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5F7479]">
                    Outside these two districts?
                  </p>
                  <p className="mt-1 text-[13px] leading-[20px] text-[#33474D]">
                    Our studio is in Nagercoil. Send your location on WhatsApp and we&apos;ll confirm whether we can take
                    your project or suggest the next best step.
                  </p>
                </div>
              </div>
              <a
                href={waLink(
                  site.whatsappNumber,
                  `Hi Jacob Design Studio, I'd like to check if you take projects in my town.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-[8px] border border-[#123B44] px-4 text-[13px] font-medium text-[#123B44] transition-colors hover:bg-[#123B44] hover:text-white"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** On-site editorial split with the four things clients do at the Nagercoil studio. */
export function OnSiteSplit({ showroom }: { showroom: Showroom }) {
  const points = [
    'Walk through our material and finish library and shortlist laminates, acrylics, PU, veneer and hardware.',
    'Review a sample Design Lookbook with 3D renders, layouts and material boards.',
    'Discuss packages, timelines and an itemised quote with our design and project team.',
    'Book a site visit and start your room-by-room plan with one accountable team.',
  ]
  const bring = ['Floor plan or sketch', 'Room photos', 'BHK / carpet area', 'Style references', 'Timeline & budget', 'Site address']
  return (
    <section className="bg-white pb-[42px] pt-[38px] min-[992px]:pb-[76px] min-[992px]:pt-[68px]">
      <div className="container-page">
        <div className="grid items-center gap-[26px] min-[992px]:grid-cols-2 min-[992px]:gap-[52px]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E4F0F3]">
            <Image
              src="/jds/photos/hero-showroom.jpg"
              alt="Material library and design studio interior at Jacob Design Studio, Nagercoil"
              fill
              sizes="(min-width: 992px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <DlHeading align="left" className="mb-[14px] min-[992px]:mb-[18px]">
              See the materials. Review the lookbook. Plan your build.
            </DlHeading>
            <p className="text-[15px] leading-[24px] text-[#33474D] min-[992px]:text-[16px] min-[992px]:leading-[26px]">
              Our Nagercoil studio is where your project comes together: material boards, 3D renders, layouts and the
              team that will build and supervise your space. Bring your floor plan or room photos, review finishes in
              person and leave with a clear next step.
            </p>
            <ul className="mt-5 space-y-2.5">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] leading-[23px] text-[#33474D] min-[992px]:text-[16px] min-[992px]:leading-[25px]">
                  <span className="mt-[8px] size-[6px] shrink-0 rounded-full bg-[#123B44]" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-[8px] border border-[#D6E4E8] bg-[#F4F9FA] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5F7479]">Bring to your visit</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {bring.map((item) => (
                  <span key={item} className="rounded-full bg-white px-2.5 py-1 text-[12px] leading-[16px] text-[#33474D]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-[24px] flex flex-wrap items-center gap-x-5 gap-y-3 min-[992px]:mt-[30px]">
              <Link href={`/showrooms/${showroom.slug}#visit`} className="dl-btn-main btn-sweep mx-0">
                Plan a studio visit
              </Link>
              <Link href={`/showrooms/${showroom.slug}`} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#123B44] hover:underline min-[992px]:text-[15px]">
                Studio photos &amp; visit guide <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Lazy map + full NAP/directions panel. */
export function DirectionsPanel({
  showroom,
  site,
  heading = 'Find us on Colachel Main Road.',
}: {
  showroom: Showroom
  site: SiteSettingsView
  heading?: string
}) {
  const phone = showroom.phones?.[0] || site.phone
  const phoneHref = `tel:${telDigits(showroom, site)}`
  const maps = mapLink(showroom, site)
  const landmark = extraLandmark(showroom)
  const hours = showroom.hours || site.hours
  return (
    <section className="bg-white pb-[42px] pt-[16px] min-[992px]:pb-[78px] min-[992px]:pt-[26px]">
      <div className="container-page">
        <DlHeading align="left" className="mb-[18px] min-[992px]:mb-[26px]">
          {heading}
        </DlHeading>
        <div className="grid gap-[18px] min-[992px]:grid-cols-[1.06fr_0.94fr] min-[992px]:gap-[22px] min-[992px]:items-stretch">
          <div className="relative min-h-[260px] w-full overflow-hidden bg-[#EDF6F8] min-[992px]:min-h-[410px]">
            <iframe
              title={`Map to ${showroom.name}`}
              src={mapEmbed()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          <div className="flex flex-col justify-center border border-[#D6E4E8] bg-[#F4F9FA] p-6 min-[992px]:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">Design studio</p>
            <h3 className="mt-2 font-display text-[24px] font-medium leading-[29px] text-[#0B2228]">{showroom.name}</h3>
            <div className="mt-5 space-y-3 text-[14px] leading-[23px] text-[#33474D] min-[992px]:text-[15px] min-[992px]:leading-[25px]">
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 size-[18px] shrink-0 text-[#123B44]" aria-hidden="true" />
                <span>
                  {showroom.address}
                  {landmark ? <span className="block text-[#33474D]/75">Landmark: {landmark}</span> : null}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="mt-1 size-[18px] shrink-0 text-[#123B44]" aria-hidden="true" />
                <span className="whitespace-pre-line">{hours}</span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="mt-1 size-[18px] shrink-0 text-[#123B44]" aria-hidden="true" />
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a href={phoneHref} className="font-medium text-[#0B2228] hover:text-[#123B44]">
                    {phone}
                  </a>
                  <a
                    href={waLink(showroom.whatsapp || site.whatsappNumber, site.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#123B44] hover:underline"
                  >
                    <MessageCircle className="size-3.5" aria-hidden="true" /> WhatsApp
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="mt-1 size-[18px] shrink-0 text-[#123B44]" aria-hidden="true" />
                <a href={`mailto:${showroom.email || site.email}`} className="break-all font-medium text-[#123B44] hover:underline">
                  {showroom.email || site.email}
                </a>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={maps} target="_blank" rel="noopener noreferrer" className="dl-btn-main btn-sweep mx-0">
                <MapPin className="size-4" aria-hidden="true" /> Get directions
              </a>
              <a
                href={phoneHref}
                className="dl-btn-main btn-sweep mx-0 border border-[#123B44] bg-white text-[#123B44] [--sweep-color:#123B44] hover:border-[#123B44] hover:text-white"
              >
                <Phone className="size-4" aria-hidden="true" /> Call {phone}
              </a>
            </div>
            <p className="mt-4 text-[12px] leading-[19px] text-[#5F7479]">
              Parking is available near Family Plaza on Colachel Main Road. If you are coming from outside Nagercoil,
              call ahead and we&apos;ll keep time aside for your consultation and material review.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Studio snapshot + service index; links to the full /factory Studio & Craft story. */
export function FactorySnapshot() {
  return (
    <section className="bg-[#F4F9FA] pb-[42px] pt-[38px] min-[992px]:pb-[76px] min-[992px]:pt-[64px]">
      <div className="container-page">
        <div className="grid gap-10 min-[992px]:grid-cols-[0.8fr_1.2fr] min-[992px]:gap-[52px] min-[992px]:items-start">
          <div className="min-w-0">
            <DlHeading align="left" className="mb-[14px] min-[992px]:mb-[18px]">
              Design, materials and craft. One studio. No outsourcing.
            </DlHeading>
            <p className="text-[15px] leading-[24px] text-[#33474D] min-[992px]:text-[16px] min-[992px]:leading-[26px]">
              Our designers, 3D visualisers and project managers work from the same Nagercoil studio that runs your
              build. From the Design Lookbook and material library to site supervision, quality checks and handover, every
              stage is handled in-house.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5">
              {FACTORY_STATS.map((stat) => (
                <div key={stat.label} className="border-t border-[#C7DBE0] pt-4">
                  <p className="font-display text-[27px] font-normal leading-none text-[#123B44] min-[1200px]:text-[32px]">{stat.value}</p>
                  <p className="mt-2 text-[13px] leading-[20px] text-[#33474D]">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12px] leading-[18px] text-[#5F7479]">
              *Typical timeline for a turnkey interior from Design Lookbook approval; varies with scope, site readiness and material selection.
            </p>
            <Link
              href="/factory"
              className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#123B44] hover:underline min-[992px]:text-[15px]"
            >
              Full Studio &amp; Craft guide <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-[10px] min-[576px]:grid-cols-2">
            {MACHINE_TILES.map((tile) => (
              <Link
                key={tile.title}
                href={tile.href}
                className="group flex min-w-0 flex-col overflow-hidden border border-[#C7DBE0] bg-white transition-colors hover:border-[#123B44]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E4F0F3]">
                  <Image
                    src={tile.image}
                    alt={tile.alt}
                    fill
                    sizes="(min-width: 992px) 30vw, (min-width: 576px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4 min-[992px]:p-5">
                  <h3 className="font-display text-[19px] font-medium leading-[23px] text-[#0B2228]">{tile.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-[20px] text-[#33474D]">{tile.spec}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#123B44]">
                    Explore service <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
