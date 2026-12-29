import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { ButtonLink } from '@/components/ui/Button'
import { cn, waLink } from '@/lib/format'
import { formatSqftRate, type PackageView } from './packages'

function badgeFor(pkg: PackageView): string | null {
  if (pkg.badge && pkg.badge.trim()) return pkg.badge
  if (pkg.slug === 'premium-interiors') return 'Most popular'
  return null
}

/** One residential interior package card on /offers. */
export function PackageCard({ pkg, whatsappNumber }: { pkg: PackageView; whatsappNumber: string }) {
  const badge = badgeFor(pkg)
  const popular = pkg.slug === 'premium-interiors' || badge?.toLowerCase() === 'most popular'
  const whatsappMessage = `Hi Jacob Design Studio, I'm interested in the ${pkg.title} package (${formatSqftRate(pkg.offerPrice)}/sq.ft). Please share the inclusions and a quote for my home.`

  return (
    <article
      className={cn(
        'relative flex h-full flex-col border bg-white p-5 min-[576px]:p-6 min-[992px]:p-7',
        popular ? 'border-[#123B44] shadow-[0_14px_38px_rgba(11,34,40,0.13)]' : 'border-[#D6E4E8] shadow-[0_6px_22px_rgba(11,34,40,0.06)]',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#123B44] min-[576px]:text-[12px]">
          {pkg.eyebrow || pkg.bhk}
        </p>
        {badge ? (
          <span
            className={cn(
              'shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] min-[576px]:text-[11px]',
              popular ? 'bg-[#123B44] text-white' : 'bg-[#E3F0F4] text-[#123B44]',
            )}
          >
            {badge}
          </span>
        ) : null}
      </div>

      <h2 className="mt-3 font-display text-[22px] font-semibold leading-[28px] text-[#0B2228] min-[576px]:text-[24px] min-[992px]:text-[26px] min-[992px]:leading-[32px]">
        {pkg.title}
      </h2>
      <p className="mt-1 text-[13px] leading-[20px] text-[#5F7479]">
        {pkg.bhk}
        {pkg.bhk && pkg.people ? ' · ' : ''}
        {pkg.people}
      </p>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
        <span className="font-display text-[34px] font-semibold leading-none text-[#123B44] min-[992px]:text-[38px]">
          {formatSqftRate(pkg.offerPrice)}
        </span>
        <span className="text-[14px] font-medium text-[#33474D]">/ sq.ft</span>
      </div>
      <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-[#5F7479]">Starting rate · built-up area</p>

      {pkg.tagline ? (
        <p className="mt-3 text-[14px] font-medium leading-[21px] text-[#0B2228] min-[576px]:text-[15px] min-[576px]:leading-[22px]">
          {pkg.tagline}
        </p>
      ) : null}
      {pkg.description ? (
        <p className="mt-2 text-[13px] leading-[21px] text-[#33474D] min-[576px]:text-[14px] min-[576px]:leading-[22px]">
          {pkg.description}
        </p>
      ) : null}

      {pkg.highlights.length ? (
        <ul className="mt-4 space-y-2 text-[13px] leading-[20px] text-[#33474D] min-[576px]:text-[14px]">
          {pkg.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-[#123B44]" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto pt-5">
        <div className="grid gap-2.5 min-[468px]:grid-cols-2">
          <ButtonLink href={`#package-${pkg.slug}`} variant={popular ? 'primary' : 'outline'} size="md">
            View inclusions
          </ButtonLink>
          <ButtonLink href="/estimate" variant={popular ? 'outline' : 'primary'} size="md">
            Build my estimate <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium">
          <a
            href={waLink(whatsappNumber, whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#123B44] hover:underline"
          >
            <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp enquiry
          </a>
          <Link href="/contact" className="inline-flex items-center gap-1.5 text-[#123B44] hover:underline">
            Talk to a designer <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
