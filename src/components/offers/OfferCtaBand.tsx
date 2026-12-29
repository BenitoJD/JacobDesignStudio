import { Check, MessageCircle } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'

type CtaLink = { label: string; href: string }

/**
 * Shared dark CTA band used on /offers and /estimate.
 * Links to the estimator, contact page and WhatsApp instead of embedding a lead form.
 */
export function OfferCtaBand({
  id,
  title,
  description,
  points,
  primary,
  secondary,
  whatsappHref,
}: {
  id?: string
  title: string
  description?: string
  points?: string[]
  primary: CtaLink
  secondary?: CtaLink
  whatsappHref?: string
}) {
  return (
    <section id={id} className="relative isolate overflow-hidden bg-evergreen py-14 text-white md:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.16),transparent_42%),radial-gradient(circle_at_5%_95%,rgba(26,163,200,0.2),transparent_40%)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-30" aria-hidden="true" />
      <div className="container-page relative grid gap-8 min-[992px]:grid-cols-[1.2fr_0.8fr] min-[992px]:items-center min-[1024px]:pr-[80px]">
        <div>
          <h2 className="max-w-2xl font-display text-[22px] font-bold leading-[28px] text-white min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 max-w-2xl text-[15px] leading-[24px] text-white/85 min-[576px]:text-[16px] min-[576px]:leading-[26px]">
              {description}
            </p>
          ) : null}
          {points?.length ? (
            <ul className="mt-6 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/15">
                    <Check className="size-3 text-white" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="flex flex-col gap-3 min-[468px]:flex-row min-[468px]:flex-wrap min-[992px]:flex-col">
          <ButtonLink href={primary.href} variant="light" size="lg" className="min-[468px]:flex-1 min-[992px]:flex-none">
            {primary.label}
          </ButtonLink>
          {secondary ? (
            <ButtonLink
              href={secondary.href}
              variant="outline"
              size="lg"
              className="border-white/70 bg-transparent text-white hover:bg-white hover:text-evergreen min-[468px]:flex-1 min-[992px]:flex-none"
            >
              {secondary.label}
            </ButtonLink>
          ) : null}
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] bg-whatsapp px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:brightness-95 min-[992px]:min-h-[45px]"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> Chat on WhatsApp
            </a>
          ) : null}
        </div>
      </div>
    </section>
  )
}
