import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { RATE_CATEGORIES, RATE_FOOTNOTE, type RateCategoryId } from '@/lib/rates'
import { RateCard } from './RateCard'

type CategoryNote = {
  eyebrow: string
  title: string
  body: string
  href: string
  linkLabel: string
}

/** Helpful context cards that sit beside the smaller categories with practical planning guidance. */
const CATEGORY_NOTES: Partial<Record<RateCategoryId, CategoryNote>> = {
  'ceilings-panelling': {
    eyebrow: 'Ceilings & panelling',
    title: 'Designed ceiling and wall features',
    body: 'False ceiling rates cover standard gypsum or POP layouts with cove provision; fluted panelling and carved pooja units are priced per sq.ft or per unit based on the design. Your Design Lookbook confirms profiles, lighting and finish before work starts.',
    href: '/products/decorative-units',
    linkLabel: 'See decorative units',
  },
  'flooring-painting': {
    eyebrow: 'Flooring & painting',
    title: 'Finishes timed around your handover',
    body: 'Vitrified tiling includes laying with standard skirting; interior painting covers putty, primer and two coats of emulsion; wallpaper is quoted per sq.ft with pasting. Site measurement confirms tile wastage, wall condition and the exact finish schedule.',
    href: '/services/home-interiors',
    linkLabel: 'See home interiors',
  },
  'electrical-lighting': {
    eyebrow: 'Electrical & lighting',
    title: 'Planning that happens before the first wire',
    body: 'Electrical points cover concealed wiring with modular switch boxes; profile lights and smart switch points are priced separately so you can plan your lighting layout room by room. Any extra point or circuit is confirmed in your written quote.',
    href: '/services/home-interiors',
    linkLabel: 'See home interiors',
  },
}

/**
 * Interior planning rate card, displayed category by category with every indicative rate listed separately.
 * Used on the homepage packages block and as a quick reference on /offers.
 */
export function RateGrid({
  showFootnotes = true,
  showCategoryHeadings = true,
}: {
  showFootnotes?: boolean
  showCategoryHeadings?: boolean
}) {
  return (
    <div className="space-y-12 min-[992px]:space-y-16">
      {RATE_CATEGORIES.map((category) => {
        const note = category.items.length <= 3 ? CATEGORY_NOTES[category.id] : null
        return (
          <div key={category.id} id={category.id} className="scroll-mt-28">
            {showCategoryHeadings ? (
              <div className="mb-6 flex items-center justify-center gap-4 min-[992px]:mb-8">
                <span className="hidden h-px flex-1 bg-[#D6E4E8] min-[576px]:block" aria-hidden="true" />
                <h3 className="text-center text-[19px] font-normal uppercase leading-[1.3] tracking-[0.04em] text-[#33474D] min-[576px]:text-[22px] min-[992px]:text-[26px]">
                  {category.name}
                </h3>
                <span className="hidden h-px flex-1 bg-[#D6E4E8] min-[576px]:block" aria-hidden="true" />
              </div>
            ) : null}
            <div className="flex flex-wrap justify-center gap-[18px] min-[576px]:gap-[20px]">
              {category.items.map((item) => (
                <RateCard key={item.id} item={item} priority={false} />
              ))}
              {note ? (
                <article className="flex w-full max-w-[340px] flex-col border border-[#D6E4E8] bg-[#F4F9FA] p-6 text-left min-[576px]:max-w-[640px] min-[992px]:w-auto min-[992px]:min-w-[360px] min-[992px]:max-w-[660px] min-[992px]:flex-1 min-[992px]:basis-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#123B44]">{note.eyebrow}</p>
                  <h4 className="mt-2 font-display text-[22px] font-medium leading-[1.2] text-[#0B2228]">{note.title}</h4>
                  <p className="mt-3 text-[14px] leading-[22px] text-[#33474D]">{note.body}</p>
                  <Link
                    href={note.href}
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#123B44] hover:underline"
                  >
                    {note.linkLabel} <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ) : null}
            </div>
          </div>
        )
      })}
      {showFootnotes ? (
        <p className="mx-auto max-w-[760px] px-1 text-center text-[12px] leading-[18px] text-[#5F7479]">{RATE_FOOTNOTE}</p>
      ) : null}
    </div>
  )
}
