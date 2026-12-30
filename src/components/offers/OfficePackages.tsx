import Image from 'next/image'
import { Check, MessageCircle } from 'lucide-react'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { waLink } from '@/lib/format'
import { OFFICE_PACKAGES, formatPackagePrice, officePackageAnchor, packageSavings } from './packages'

const OFFICE_IMAGES: Record<string, string> = {
  'starter-office': '/jds/rooms/office-starter.jpg',
  corporate: '/jds/rooms/office-corporate.jpg',
  flagship: '/jds/photos/hero-showroom.jpg',
}

/** Office & commercial fit-out package cards shown on /offers. */
export function OfficePackages({ whatsappNumber }: { whatsappNumber: string }) {
  return (
    <div className="flex flex-wrap justify-center gap-5 min-[992px]:gap-6 min-[1200px]:gap-7">
      {OFFICE_PACKAGES.map((pkg) => {
        const popular = pkg.badge?.toLowerCase() === 'most popular'
        const savings = packageSavings(pkg.originalPrice, pkg.offerPrice)
        const image = OFFICE_IMAGES[pkg.slug]
        const whatsappMessage = `Hi Jacob Design Studio, I'm interested in the ${pkg.title} office fit-out package (${formatPackagePrice(pkg.offerPrice)} for ${pkg.people}). Please share the inclusions and a quote.`
        return (
          <div
            key={pkg.slug}
            className="w-full min-[768px]:w-[calc(50%-10px)] min-[992px]:w-[calc(33.333%-16px)] min-[1200px]:w-[calc(33.333%-19px)]"
          >
            <article
              id={officePackageAnchor(pkg.slug)}
              className={`flex h-full scroll-mt-28 flex-col overflow-hidden border bg-white ${
                popular ? 'border-[#123B44] shadow-[0_14px_38px_rgba(11,34,40,0.13)]' : 'border-[#D6E4E8] shadow-[0_6px_22px_rgba(11,34,40,0.06)]'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B2228]">
                {image ? (
                  <Image
                    src={image}
                    alt={`${pkg.title} — office and commercial fit-out by Jacob Design Studio`}
                    fill
                    sizes="(min-width: 1200px) 400px, (min-width: 768px) 50vw, 100vw"
                    quality={68}
                    className="object-cover"
                  />
                ) : null}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06161B]/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
                {pkg.badge ? (
                  <span
                    className={`absolute left-4 top-4 shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] min-[576px]:text-[11px] ${
                      popular ? 'bg-[#123B44] text-white' : 'bg-white/92 text-[#123B44]'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-5 min-[576px]:p-6 min-[992px]:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#123B44] min-[576px]:text-[12px]">{pkg.eyebrow}</p>
                <h3 className="mt-2 font-display text-[22px] font-semibold leading-[28px] text-[#0B2228] min-[576px]:text-[24px] min-[992px]:text-[26px] min-[992px]:leading-[32px]">
                  {pkg.title}
                </h3>
                <p className="mt-1 text-[13px] leading-[20px] text-[#5F7479]">{pkg.people}</p>
                <div className="mt-3 border-b border-[#E8F1F4] pb-4">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">Offer price</p>
                    {pkg.originalPrice > pkg.offerPrice ? (
                      <span className="text-[12px] font-medium text-[#5F7479] line-through decoration-[#5F7479]/70">
                        {formatPackagePrice(pkg.originalPrice)}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 font-display text-[30px] font-semibold leading-none text-[#123B44] min-[992px]:text-[34px]">
                    {formatPackagePrice(pkg.offerPrice)}
                    <span className="align-super text-[15px]">*</span>
                  </p>
                  <div className="mt-2 flex min-h-[24px] flex-wrap items-center gap-2">
                    {savings ? (
                      <span className="inline-flex rounded-full bg-[#E3F0F4] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#123B44]">
                        Save {formatPackagePrice(savings)}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.08em] text-[#5F7479]">
                    Starting package price · GST extra
                  </p>
                </div>
                <p className="mt-4 min-h-[42px] text-[13px] leading-[21px] text-[#33474D] min-[576px]:text-[14px] min-[576px]:leading-[21px] min-[768px]:min-h-[63px] min-[1200px]:min-h-[42px]">
                  {pkg.summary}
                </p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#123B44]">What it covers</p>
                <ul className="mt-2.5 space-y-2 text-[13px] leading-[20px] text-[#33474D] min-[576px]:text-[14px]">
                  {pkg.covers.map((cover) => (
                    <li key={cover} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#123B44]" aria-hidden="true" />
                      <span>{cover}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-[13px] font-medium">
                  <Link href="/contact" className="inline-flex items-center gap-1.5 text-[#123B44] hover:underline">
                    Request a quote →
                  </Link>
                  <a
                    href={waLink(whatsappNumber, whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#123B44] hover:underline"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                  </a>
                </div>
              </div>
            </article>
          </div>
        )
      })}
    </div>
  )
}
