'use client'

import Image from 'next/image'
import { Check, MessageCircle, Phone, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { formatPackagePrice, packageSavings, type PackageView } from '@/components/offers/packages'
import { normalizeMediaUrl, waLink } from '@/lib/format'

type Props = {
  packages: PackageView[]
  whatsappNumber: string
  phone: string
  phoneE164: string
  slaMinutes?: number
}

/**
 * Package selector for /estimate — pick one of the fixed-price package offers to see the
 * package price, savings and a ready-to-send WhatsApp enquiry. No per-sq.ft or per-unit rates.
 */
export function PackageEstimator({ packages, whatsappNumber, phone, phoneE164, slaMinutes = 5 }: Props) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const selected = packages.find((pkg) => pkg.slug === selectedSlug) ?? null
  const selectedHeroUrl = normalizeMediaUrl(selected?.heroImage?.url)
  const savings = selected ? packageSavings(selected.originalPrice, selected.offerPrice) : null

  const whatsappMessage = selected
    ? `Hi Jacob Design Studio, I'm interested in the ${selected.title} package (${formatPackagePrice(selected.offerPrice)} for ${selected.bhk}). Please share the inclusions and a quote for my home.`
    : 'Hi Jacob Design Studio, please help me choose the right interior package for my home.'

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 min-[992px]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] min-[992px]:items-start">
      <div className="space-y-6">
        <section className="overflow-hidden rounded-card border border-line bg-white">
          <div className="flex flex-col gap-1 bg-[#0B2228] px-4 py-3 text-white min-[576px]:flex-row min-[576px]:items-center min-[576px]:justify-between min-[576px]:gap-3 min-[576px]:px-5">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white min-[576px]:text-[14px]">
              Choose your package
            </h2>
            <span className="text-[10px] uppercase tracking-[0.08em] text-white/65 min-[576px]:text-[11px]">
              Fixed package price · GST extra
            </span>
          </div>
          <div className="space-y-4 p-4 min-[576px]:p-5">
            {packages.map((pkg) => {
              const isSelected = selectedSlug === pkg.slug
              const save = packageSavings(pkg.originalPrice, pkg.offerPrice)
              const heroUrl = normalizeMediaUrl(pkg.heroImage?.url)
              return (
                <button
                  key={pkg.slug}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSlug(pkg.slug)}
                  className={`relative block w-full overflow-hidden rounded-[10px] border text-left transition-all ${
                    isSelected
                      ? 'border-[#123B44] bg-[#F4F9FA] ring-2 ring-[#123B44]/20'
                      : 'border-[#D6E4E8] bg-white hover:border-[#1AA3C8]/70 hover:bg-[#F9FCFD]'
                  }`}
                >
                  {heroUrl ? (
                    <span className="relative block h-[112px] w-full overflow-hidden bg-[#0B2228] min-[576px]:hidden">
                      <Image src={heroUrl} alt="" fill sizes="(max-width: 575px) 100vw, 1px" quality={68} className="object-cover" />
                      <span
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06161B]/45 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                    </span>
                  ) : null}
                  <div className="p-4 min-[576px]:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {heroUrl ? (
                          <span className="relative hidden h-[58px] w-[86px] shrink-0 overflow-hidden rounded-[5px] bg-[#0B2228] min-[576px]:block min-[992px]:h-[64px] min-[992px]:w-[96px]">
                            <Image src={heroUrl} alt="" fill sizes="96px" quality={68} className="object-cover" />
                          </span>
                        ) : null}
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">
                            {pkg.eyebrow || pkg.bhk} · {pkg.bhk}
                          </p>
                          <p className="mt-1 font-display text-[22px] font-semibold leading-[28px] text-[#0B2228] min-[576px]:text-[24px]">
                            {pkg.title}
                          </p>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2 ${
                          isSelected ? 'border-[#123B44] bg-[#123B44] text-white' : 'border-[#C7DBE0] text-transparent'
                        }`}
                      >
                        <Check className="size-3.5" />
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      {pkg.originalPrice && pkg.originalPrice > pkg.offerPrice ? (
                        <span className="text-[13px] font-medium text-[#5F7479] line-through decoration-[#5F7479]/70">
                          {formatPackagePrice(pkg.originalPrice)}
                        </span>
                      ) : null}
                      <span className="font-display text-[26px] font-semibold leading-none text-[#123B44]">
                        {formatPackagePrice(pkg.offerPrice)}
                        <span className="align-super text-[13px]">*</span>
                      </span>
                      {save ? (
                        <span className="inline-flex rounded-full bg-[#E3F0F4] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#123B44]">
                          Save {formatPackagePrice(save)}
                        </span>
                      ) : null}
                    </div>
                    {pkg.tagline ? (
                      <p className="mt-2 text-[14px] font-medium leading-[21px] text-[#0B2228]">{pkg.tagline}</p>
                    ) : null}
                    {pkg.highlights.length ? (
                      <ul className="mt-3 grid gap-1.5 text-[13px] leading-[20px] text-[#33474D] min-[576px]:grid-cols-2">
                        {pkg.highlights.slice(0, 4).map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2">
                            <Check className="mt-0.5 size-3.5 shrink-0 text-[#123B44]" aria-hidden="true" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        <section className="grid gap-4 min-[576px]:grid-cols-2">
          <div className="border border-line bg-white p-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#123B44]">Every package includes</p>
            <ul className="mt-3 space-y-2 text-[14px] leading-[21px] text-[#33474D]">
              {[
                'Free site visit and room measurement',
                'Personalised 3D Design Lookbook',
                'Room-by-room written quote with inclusions',
                'Supervision, installation and handover',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#123B44]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-line bg-white p-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#123B44]">Want something different?</p>
            <p className="mt-2 text-[14px] leading-[21px] text-[#33474D]">
              Every offer can be customised — add a room, swap finishes or include furnishing. Compare the full room-by-room
              inclusions, or talk to a designer for an office fit-out.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[13px] font-semibold text-[#123B44]">
              <Link href="/offers" className="hover:underline">
                Compare full inclusions →
              </Link>
              <Link href="/offers#office-fitouts" className="hover:underline">
                Office fit-outs →
              </Link>
            </div>
          </div>
        </section>
      </div>

      <aside className="sticky top-[96px] rounded-card border border-line bg-white p-5 shadow-[0_6px_24px_rgba(11,34,40,0.08)] min-[992px]:top-[110px]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#123B44]">Your package estimate</p>
        {selected ? (
          <>
            {selectedHeroUrl ? (
              <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-[#0B2228]">
                <Image src={selectedHeroUrl} alt="" fill sizes="(min-width: 992px) 420px, 100vw" quality={68} className="object-cover" />
              </div>
            ) : null}
            <p className="mt-3 font-display text-[20px] font-medium leading-[26px] text-[#0B2228]">{selected.title}</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              {selected.originalPrice && selected.originalPrice > selected.offerPrice ? (
                <span className="text-[13px] font-medium text-[#5F7479] line-through decoration-[#5F7479]/70">
                  {formatPackagePrice(selected.originalPrice)}
                </span>
              ) : null}
              <span className="font-display text-[34px] font-semibold leading-none text-[#123B44]">
                {formatPackagePrice(selected.offerPrice)}
                <span className="align-super text-[15px]">*</span>
              </span>
            </div>
            {savings ? (
              <p className="mt-2 inline-flex rounded-full bg-[#E3F0F4] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#123B44]">
                You save {formatPackagePrice(savings)}
              </p>
            ) : null}
            <p className="mt-2 text-[12px] leading-[18px] text-[#5F7479]">
              Fixed package price for the listed {selected.bhk} scope. GST extra; final scope confirmed after site visit,
              measurement and Design Lookbook approval.
            </p>
          </>
        ) : (
          <>
            <p className="mt-2 font-display text-[34px] font-semibold leading-none text-[#123B44]">₹0</p>
            <p className="mt-2 text-[12px] leading-[18px] text-[#5F7479]">
              Select Essential, Premium or Luxe to see your fixed package offer. GST extra; final scope after site visit and
              Design Lookbook approval.
            </p>
          </>
        )}

        <div className="mt-5 grid gap-2.5">
          <a
            href={waLink(whatsappNumber, whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#123B44] px-4 py-2.5 text-center text-[13px] font-semibold text-white transition-colors hover:bg-[#0B2228]"
          >
            <MessageCircle className="size-4" aria-hidden="true" /> Send package enquiry on WhatsApp
          </a>
          <div className="grid gap-2.5 min-[468px]:grid-cols-2">
            <Link
              href="/contact"
              className="inline-flex min-h-[42px] items-center justify-center rounded-[8px] border border-[#123B44] px-3 py-2 text-center text-[13px] font-semibold text-[#123B44] transition-colors hover:bg-[#F4F9FA]"
            >
              Book a site visit
            </Link>
            <a
              href={`tel:${phoneE164}`}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[8px] border border-[#C7DBE0] px-3 py-2 text-center text-[13px] font-semibold text-[#123B44] transition-colors hover:bg-[#F4F9FA]"
            >
              <Phone className="size-3.5" aria-hidden="true" /> Call us
            </a>
          </div>
        </div>

        <p className="mt-3 text-[12px] leading-[18px] text-[#5F7479]">
          Our team usually replies within {slaMinutes} minutes during business hours. Call {phone} for help choosing a
          package.
        </p>
        <button
          type="button"
          onClick={() => setSelectedSlug(null)}
          disabled={!selected}
          className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#5F7479] transition-colors hover:text-[#123B44] disabled:cursor-default disabled:opacity-40"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" /> Clear selection
        </button>
      </aside>
    </div>
  )
}
