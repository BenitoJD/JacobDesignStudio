import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { PACKAGE_OFFERS, formatPackagePrice } from '@/lib/package-offers'

/** Compact package-offer promo for blog sidebars and article CTAs. */
export function PackagePromoCard({ className, titleId }: { className?: string; titleId?: string }) {
  return (
    <div className={className}>
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#123B44]">Interior packages</p>
      <h3 id={titleId} className="mt-1 font-display text-[22px] font-medium leading-[28px] text-black">
        Fixed-price package offers
      </h3>
      <ul className="mt-3 space-y-2.5 text-[14px] leading-[20px] text-[#33474D]">
        {PACKAGE_OFFERS.map((pkg) => (
          <li key={pkg.slug} className="flex items-baseline justify-between gap-3 border-b border-[#D6E4E8] pb-2.5 last:border-b-0">
            <span>
              <span className="block font-medium text-[#0B2228]">{pkg.title}</span>
              <span className="text-[12px] text-[#5F7479]">{pkg.bhk}</span>
            </span>
            <span className="whitespace-nowrap text-right">
              {pkg.originalPrice > pkg.offerPrice ? (
                <span className="block text-[11px] text-[#5F7479] line-through">{formatPackagePrice(pkg.originalPrice)}</span>
              ) : null}
              <span className="font-semibold text-[#123B44]">{formatPackagePrice(pkg.offerPrice)}*</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[12px] leading-[18px] text-[#33474D]">
        Fixed package prices for the listed scope, GST extra. Final quote after site measurement and Design Lookbook approval.
      </p>
      <Link href="/offers" className="mt-2 inline-flex text-[13px] font-semibold text-[#123B44] hover:underline">
        Compare package offers →
      </Link>
    </div>
  )
}
