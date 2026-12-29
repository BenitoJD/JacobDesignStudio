import { RATE_CATEGORIES, formatRate, rateAmount, type RateItem } from '@/lib/rates'

/** Semantic, printable interior planning rate card grouped by category. */
export function RateTable() {
  return (
    <div className="overflow-hidden border border-[#D6E4E8] bg-white">
      {RATE_CATEGORIES.map((category) => (
        <div key={category.id} className="border-b border-[#D6E4E8] last:border-b-0">
          <div className="bg-[#0B2228] px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-white min-[576px]:px-7">
            {category.name}
          </div>
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{category.name} indicative rates</caption>
            <tbody>
              {category.items.map((item) => (
                <tr key={item.id} className="border-b border-[#E8F1F4] last:border-b-0">
                  <th scope="row" className="px-5 py-3.5 text-[14px] font-normal leading-[1.4] text-black min-[576px]:px-7 min-[576px]:text-[15px]">
                    {item.label}
                  </th>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right text-[15px] font-semibold leading-[1.4] text-[#123B44] min-[576px]:px-7 min-[576px]:text-[16px]">
                    {rateAmount(item)}
                    {item.unit ? <span className="ml-1 text-[12px] font-normal text-[#33474D] min-[576px]:text-[13px]">{item.unit}</span> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  )
}

/** Compact promo for blog sidebars — highlights four planning rates with a link to the estimator. */
export function RatePromoCard({ className, titleId }: { className?: string; titleId?: string }) {
  const picks: RateItem[] = [
    RATE_CATEGORIES[0].items[0], // L-Shape Kitchen ₹2,100 /Running ft
    RATE_CATEGORIES[1].items[0], // Hinged Wardrobe ₹1,650 /Sq.ft
    RATE_CATEGORIES[2].items[0], // False Ceiling ₹95 /Sq.ft
    RATE_CATEGORIES[3].items[0], // Vitrified Tiling ₹135 /Sq.ft
  ]
  return (
    <div className={className}>
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#123B44]">Interior rate card</p>
      <h3 id={titleId} className="mt-1 font-display text-[22px] font-medium leading-[28px] text-black">
        Transparent planning rates
      </h3>
      <ul className="mt-3 space-y-2 text-[14px] leading-[22px] text-[#33474D]">
        {picks.map((item) => (
          <li key={item.id} className="flex items-baseline justify-between gap-3 border-b border-[#D6E4E8] pb-2 last:border-b-0">
            <span>{item.label}</span>
            <span className="whitespace-nowrap font-semibold text-[#123B44]">{formatRate(item)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[12px] leading-[18px] text-[#33474D]">
        Indicative rates, GST extra. Final quote confirmed after site measurement and lookbook approval.
      </p>
    </div>
  )
}
