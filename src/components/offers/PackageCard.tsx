import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { ButtonLink } from '@/components/ui/Button'
import { SmartImage } from '@/components/ui/SmartImage'
import { cn, waLink } from '@/lib/format'
import { formatPackagePrice, packageSavings, type PackageView } from './packages'

function badgeFor(pkg: PackageView): string | null {
  if (pkg.badge && pkg.badge.trim()) return pkg.badge
  if (pkg.slug === 'premium-interiors') return 'Most popular'
  return null
}

/**
 * Fixed-price package offer card (D'LIFE-style offer panel) used on the homepage packages block
 * and on /offers. Shows the striking regular price, the launch offer price, key inclusions and
 * direct enquiry actions — never a per-sq.ft rate.
 */
export function PackageCard({
  pkg,
  whatsappNumber,
  variant = 'full',
}: {
  pkg: PackageView
  whatsappNumber: string
  variant?: 'full' | 'home'
}) {
  const badge = badgeFor(pkg)
  const popular = pkg.slug === 'premium-interiors' || badge?.toLowerCase() === 'most popular'
  const savings = packageSavings(pkg.originalPrice, pkg.offerPrice)
  const highlights = variant === 'home' ? pkg.highlights.slice(0, 4) : pkg.highlights
  const whatsappMessage = `Hi Jacob Design Studio, I'm interested in the ${pkg.title} package (${formatPackagePrice(pkg.offerPrice)} for ${pkg.bhk}). Please share the inclusions and a quote for my home.`
  const href = `/offers#package-${pkg.slug}`

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden border bg-white transition-shadow duration-300',
        popular
          ? 'border-[#123B44] shadow-[0_16px_42px_rgba(11,34,40,0.15)]'
          : 'border-[#D6E4E8] shadow-[0_6px_22px_rgba(11,34,40,0.06)] hover:shadow-[0_14px_34px_rgba(11,34,40,0.11)]',
      )}
    >
      <Link href={href} className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0B2228]" aria-label={`${pkg.title} package inclusions`}>
        <SmartImage
          media={pkg.heroImage}
          alt={`${pkg.title} — ${pkg.tagline || pkg.bhk}`}
          label={pkg.title}
          seed={`package-${pkg.slug}`}
          sizes="(min-width: 1200px) 400px, (min-width: 768px) 50vw, 100vw"
          className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#06161B]/85 via-[#06161B]/15 to-transparent"
          aria-hidden="true"
        />
        {badge ? (
          <span
            className={cn(
              'absolute left-4 top-4 inline-flex rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] shadow-sm min-[576px]:text-[11px]',
              popular ? 'bg-[#123B44] text-white' : 'bg-white/92 text-[#123B44]',
            )}
          >
            {badge}
          </span>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 p-4 text-white min-[576px]:p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">{pkg.eyebrow || pkg.bhk}</p>
          <p className="mt-1 font-display text-[22px] font-semibold leading-[1.15] min-[576px]:text-[24px]">{pkg.title}</p>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 min-[576px]:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">{pkg.bhk}</p>

        <div className="mt-3 border-b border-[#E8F1F4] pb-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">Offer price</p>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            {pkg.originalPrice && pkg.originalPrice > pkg.offerPrice ? (
              <span className="text-[14px] font-medium text-[#5F7479] line-through decoration-[#5F7479]/70">
                {formatPackagePrice(pkg.originalPrice)}
              </span>
            ) : null}
            <span className="font-display text-[30px] font-semibold leading-none text-[#123B44] min-[992px]:text-[34px]">
              {formatPackagePrice(pkg.offerPrice)}
              <span className="align-super text-[15px]">*</span>
            </span>
            {savings ? (
              <span className="inline-flex rounded-full bg-[#E3F0F4] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#123B44]">
                Save {formatPackagePrice(savings)}
              </span>
            ) : null}
          </div>
          <p className="mt-1.5 text-[11px] uppercase tracking-[0.08em] text-[#5F7479]">Fixed package price · GST extra</p>
        </div>

        {pkg.tagline ? (
          <p className="mt-4 text-[15px] font-medium leading-[22px] text-[#0B2228] min-[576px]:text-[16px]">{pkg.tagline}</p>
        ) : null}
        {pkg.description ? (
          <p className="mt-2 text-[13px] leading-[21px] text-[#33474D] min-[576px]:text-[14px] min-[576px]:leading-[22px]">
            {pkg.description}
          </p>
        ) : null}

        {highlights.length ? (
          <ul className="mt-4 space-y-2 text-[13px] leading-[20px] text-[#33474D] min-[576px]:text-[14px]">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-[#123B44]" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-5">
          <div className="grid gap-2.5 min-[468px]:grid-cols-2">
            <ButtonLink href={href} variant={popular ? 'primary' : 'outline'} size="md">
              View package details
            </ButtonLink>
            <ButtonLink href="/contact" variant={popular ? 'outline' : 'primary'} size="md">
              Book a site visit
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
            <Link href="/estimate" className="inline-flex items-center gap-1.5 text-[#123B44] hover:underline">
              Find my package <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
