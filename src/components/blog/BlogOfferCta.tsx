import Image from 'next/image'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { PackagePromoCard } from '@/components/offers/PackagePromoCard'

/**
 * Price-list promo shown below the guides listing inside the main white column.
 */
export function BlogOfferCta() {
  return (
    <section aria-labelledby="journal-offer" className="mt-6 border-t border-[#D6E4E8] pt-8">
      <div className="flex flex-col gap-5 min-[768px]:flex-row min-[768px]:items-center min-[768px]:gap-7">
        <Link
          href="/offers"
          className="group relative block aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#E8F1F4] min-[768px]:aspect-[1080/900] min-[768px]:w-[300px]"
          aria-label="Jacob Design Studio packages and offers"
        >
          <Image
            src="/og/jacob-og.jpg"
            alt="Jacob Design Studio interior packages"
            fill
            sizes="(min-width: 768px) 300px, 100vw"
            className="object-cover object-top transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
          />
        </Link>
        <div className="min-w-0 flex-1 text-center min-[768px]:text-left">
          <PackagePromoCard titleId="journal-offer" />
          <Link
            href="/offers"
            className="btn-sweep mt-4 inline-flex h-[45px] w-fit items-center justify-center rounded-lg bg-[#123B44] px-5 text-[13px] font-medium leading-[normal] text-white [--sweep-color:#1B5461]"
          >
            View packages &amp; offers
          </Link>
        </div>
      </div>
    </section>
  )
}
