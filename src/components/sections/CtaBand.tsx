import { Check, MessageCircle, Phone } from 'lucide-react'
import { LeadForm } from '@/components/forms/LeadForm'
import { getLeadSettings, getSiteSettings } from '@/lib/data'
import { waLink } from '@/lib/format'

export async function CtaBand({
  id = 'callback',
  eyebrow,
  title = 'Ready to transform your space? Book a free consultation.',
  points = [
    'Free consultation with a designer, online or at our Nagercoil studio',
    'Personalised Design Lookbook with 3D renders and a transparent quote',
    'Indicative rates confirmed after site visit & lookbook approval, GST extra',
  ],
  defaultCity,
}: {
  id?: string
  /** Kept for call-site compatibility; D'LIFE-style sections do not render eyebrows. */
  eyebrow?: string
  title?: string
  points?: string[]
  defaultCity?: string
}) {
  void eyebrow
  const [site, leadSettings] = await Promise.all([getSiteSettings(), getLeadSettings()])
  return (
    <section id={id} className="relative isolate overflow-hidden bg-evergreen py-14 text-white md:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.16),transparent_42%),radial-gradient(circle_at_5%_95%,rgba(217, 164, 65,0.18),transparent_40%)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-30" aria-hidden="true" />
      <div className="container-page relative grid gap-10 min-[992px]:grid-cols-[1fr_460px] min-[992px]:items-center min-[1024px]:pr-[120px]">
        <div>
          <h2 className="max-w-xl font-display text-[22px] font-bold leading-[28px] text-white min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
            {title}
          </h2>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white/90">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/15">
                  <Check className="size-3 text-white" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`tel:${site.phoneE164}`}
              className="inline-flex h-[45px] items-center gap-2 rounded-[8px] border border-white/50 px-5 text-[13px] font-medium text-white transition-colors hover:bg-white/10"
            >
              <Phone className="size-4" aria-hidden="true" /> {site.phone}
            </a>
            <a
              href={waLink(site.whatsappNumber, site.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[45px] items-center gap-2 rounded-[8px] bg-whatsapp px-5 text-[13px] font-medium text-white"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>
          <p className="mt-5 text-xs text-white/65">
            {site.hours} · {site.addressLines.join(', ')}
          </p>
        </div>
        <LeadForm
          source="callback"
          variant="compact"
          defaultCity={defaultCity}
          title="Request a callback"
          subtitle={`Leave your number: our design team will call you within ${leadSettings.responseSlaMinutes || 5} minutes during business hours to discuss your space and book a free consultation.`}
          submitLabel="Request callback"
          slaMinutes={leadSettings.responseSlaMinutes || 5}
          phone={site.phone}
          phoneE164={site.phoneE164}
          whatsappNumber={site.whatsappNumber}
          turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
        />
      </div>
    </section>
  )
}
