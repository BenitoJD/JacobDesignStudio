import { MessageCircle, Phone } from 'lucide-react'
import Image from 'next/image'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { LanguageSwitcher } from '@/components/i18n/LanguageSwitcher'
import { getRooms, getServices, getShowrooms, getSiteSettings } from '@/lib/data'
import { cn, waLink } from '@/lib/format'
import { FooterAccordion, FooterAccordionGroup } from './FooterAccordion'
import { FooterSocialIcon, type FooterSocialName } from './footer/SocialIcon'

const listLinkCls =
  'flex w-full text-[13px] leading-[normal] text-[#33474D] transition-all duration-300 hover:text-[#123B44] min-[768px]:text-[14px] min-[1200px]:text-[15px] min-[1441px]:text-[16px]'

const listItemSpacingCls = 'mb-[5px] min-[768px]:mb-[8px] min-[1200px]:mb-[10px] min-[1441px]:mb-[12px]'

const FOOTER_HIGHLIGHTS = [
  'Design Lookbook',
  '3D renders & walkthroughs',
  'Material & finish library',
  'Modular kitchens & wardrobes',
  'Site execution & quality checks',
  'Styling & handover',
]

export async function Footer() {
  const [site, rooms, services, showrooms] = await Promise.all([
    getSiteSettings(),
    getRooms(),
    getServices(),
    getShowrooms(),
  ])

  const showroom = showrooms[0] || null
  const studioHref = showroom ? `/showrooms/${showroom.slug}` : '/locations'
  const studioAddress = showroom?.address || site.addressLines.join(', ')
  const studioHours = showroom?.hours || site.hours
  const studioPhone = showroom?.phones?.[0] || site.phone
  const studioMaps = showroom?.mapsUrl || site.mapsUrl
  const [emailUser, emailDomain] = site.email.includes('@') ? site.email.split('@') : [site.email, '']

  const usefulLinks = [
    ...rooms.slice(0, 6).map((r) => ({ label: `${r.name}`, href: `/products/${r.slug}` })),
  ]

  const serviceLinks = [...services.slice(0, 6).map((s) => ({ label: `${s.name}`, href: `/services/${s.slug}` }))]

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Company', href: '/about' },
    { label: 'Design & Build', href: '/design-and-build' },
    { label: 'Offers', href: '/offers' },
    { label: 'Projects', href: '/projects' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Videos', href: '/videos' },
    { label: 'Blogs', href: '/blog' },
    { label: 'Contact', href: '/contact' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Careers', href: '/careers' },
    { label: 'Design Partner Programme', href: '/referrals' },
    { label: 'Studio', href: studioHref },
    { label: 'Studio & Craft', href: '/factory' },
    { label: 'Service Areas', href: '/locations#service-areas' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Sitemap', href: '/sitemap' },
  ]

  const pinterest = (site as typeof site & { pinterest?: string | null }).pinterest
  const instagramHref = site.instagram || 'https://www.instagram.com/jacobdesignstudio2021'
  const youtubeHref = site.youtube || 'https://www.youtube.com/@jacobdesignstudio2966'
  const socials: { label: string; href: string; name: FooterSocialName }[] = []
  socials.push({ label: 'Instagram', href: instagramHref, name: 'instagram' })
  socials.push({ label: 'YouTube', href: youtubeHref, name: 'youtube' })
  if (site.facebook) socials.push({ label: 'Facebook', href: site.facebook, name: 'facebook' })
  if (pinterest) socials.push({ label: 'Pinterest', href: pinterest, name: 'pinterest' })
  if (site.linkedin) socials.push({ label: 'LinkedIn', href: site.linkedin, name: 'linkedin' })
  socials.push({
    label: 'WhatsApp',
    href: waLink(site.whatsappNumber, site.whatsappMessage),
    name: 'whatsapp',
  })

  return (
    <footer className="bg-[#E8F1F4] text-[#33474D]">
      <div className="container-page pb-0 pt-[10px] min-[468px]:pt-[25px] min-[576px]:pb-[50px] min-[576px]:pt-[65px]">
        <FooterAccordionGroup defaultOpen="showrooms">
          <div className="grid grid-cols-12 gap-0">
            {/* Single Nagercoil studio */}
            <FooterAccordion
              id="showrooms"
              title="Studio"
              subtitle="Interior Design & Build · Nagercoil"
              defaultOpen
              className={cn(
                'col-span-12 border-b border-[#C7DBE0] min-[576px]:border-b-0',
                'mb-0 min-[577px]:mb-[25px] min-[769px]:mb-0',
                'min-[768px]:col-span-9 min-[992px]:col-span-6',
                'min-[768px]:pr-[45px] min-[1200px]:pr-[25px] min-[1441px]:pr-[54px]',
              )}
            >
              <div className="grid gap-x-4 gap-y-6 min-[576px]:grid-cols-2 min-[1200px]:gap-x-6">
                <div className="min-w-0">
                  <Link
                    href={studioHref}
                    className="block text-[13px] font-medium uppercase leading-[normal] text-[#33474D] transition-colors hover:text-[#123B44] min-[390px]:text-[14px] min-[576px]:text-[15px] min-[1200px]:text-[16px]"
                  >
                    {showroom?.name || 'Jacob Design Studio — Nagercoil'}
                  </Link>
                  <p className="mt-2 text-[11px] leading-[18px] text-[#33474D] min-[469px]:text-[12px] min-[768px]:text-[13px] min-[1200px]:text-[14px]">
                    {studioAddress}
                  </p>
                  <p className="mt-2 text-[11px] leading-[18px] text-[#33474D] min-[469px]:text-[12px] min-[768px]:text-[13px] min-[1200px]:text-[14px]">
                    Call:{' '}
                    <a href={`tel:${site.phoneE164}`} className="whitespace-nowrap transition-colors hover:text-[#123B44]">
                      {studioPhone}
                    </a>
                  </p>
                  <p className="mt-1 whitespace-pre-line text-[11px] leading-[18px] text-[#33474D]/80 min-[469px]:text-[12px] min-[768px]:text-[13px] min-[1200px]:text-[14px]">
                    {studioHours}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#123B44]">Visit &amp; directions</p>
                  <ul className="m-0 mt-2 list-none space-y-[6px] p-0 min-[768px]:space-y-[8px]">
                    <li>
                      <a href={studioMaps} target="_blank" rel="noopener noreferrer" className={listLinkCls}>
                        Get directions →
                      </a>
                    </li>
                    <li>
                      <Link href={`${studioHref}#visit`} className={listLinkCls}>
                        Plan a studio visit
                      </Link>
                    </li>
                    <li>
                      <Link href="/locations#service-areas" className={listLinkCls}>
                        Service areas
                      </Link>
                    </li>
                    <li>
                      <a
                        href={`mailto:${site.email}`}
                        className="block w-full break-words text-[13px] leading-[normal] text-[#33474D] transition-all duration-300 hover:text-[#123B44] min-[768px]:text-[14px] min-[992px]:text-[12px] min-[1200px]:text-[14px] min-[1441px]:text-[15px]"
                      >
                        {emailDomain ? (
                          <>
                            {emailUser}
                            <wbr />@{emailDomain}
                          </>
                        ) : (
                          site.email
                        )}
                      </a>
                    </li>
                  </ul>
                  <p className="mt-3 text-[10px] leading-[16px] text-[#33474D]/75 min-[768px]:text-[11px] min-[768px]:leading-[18px]">
                    Serving Nagercoil, Kanyakumari district and Tirunelveli from our Nagercoil studio. These are service
                    areas, not branches.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 min-[1200px]:mt-7" style={{ borderTop: '1px solid #C7DBE0' }}>
                <div className="flex flex-col gap-3 min-[576px]:flex-row min-[576px]:items-end min-[576px]:justify-between">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#123B44]">
                      Have a project in mind?
                    </p>
                    <p className="mt-1 max-w-[360px] text-[11px] leading-[17px] text-[#33474D] min-[768px]:text-[12px] min-[768px]:leading-[19px]">
                      Share your rooms, floor plan or inspiration for a free consultation, an indicative estimate and a
                      personalised Design Lookbook during business hours.
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <a
                      href={waLink(site.whatsappNumber, site.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-[36px] items-center justify-center gap-1.5 rounded-[6px] bg-[#123B44] px-3 text-[11px] font-medium text-white transition-colors hover:bg-[#1B5461] min-[1200px]:text-[12px]"
                    >
                      <MessageCircle className="size-3.5" aria-hidden="true" /> WhatsApp us
                    </a>
                    <a
                      href={`tel:${site.phoneE164}`}
                      className="inline-flex h-[36px] items-center justify-center gap-1.5 rounded-[6px] border border-[#123B44] px-3 text-[11px] font-medium text-[#123B44] transition-colors hover:bg-[#123B44] hover:text-white min-[1200px]:text-[12px]"
                    >
                      <Phone className="size-3.5" aria-hidden="true" /> Call
                    </a>
                  </div>
                </div>
                <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
                  {FOOTER_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#C7DBE0] bg-white/55 px-2.5 py-1 text-[10px] leading-[14px] text-[#33474D] min-[768px]:text-[11px]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FooterAccordion>

            {/* Useful links */}
            <FooterAccordion
              id="useful"
              title="Useful Links"
              className={cn(
                'col-span-12 border-b border-[#C7DBE0] min-[576px]:border-b-0',
                'min-[576px]:col-span-6 min-[768px]:order-3 min-[768px]:col-span-12 min-[992px]:order-none min-[992px]:col-span-3',
                'min-[992px]:pl-[15px] min-[1200px]:pl-[30px] min-[1441px]:pl-[78px]',
              )}
            >
              <Link
                href="/products"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#123B44] transition-colors hover:text-[#1B5461]"
              >
                Products
              </Link>
              <ul className="m-0 mb-[15px] list-none p-0 min-[576px]:mb-0">
                {usefulLinks.map((l, index) => (
                  <li
                    key={`${l.label}-${l.href}`}
                    className={cn('leading-[normal]', index < usefulLinks.length - 1 && listItemSpacingCls)}
                  >
                    <Link href={l.href} className={listLinkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/services"
                className="mb-2 mt-4 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#123B44] transition-colors hover:text-[#1B5461]"
              >
                What We Do
              </Link>
              <ul className="m-0 mb-[15px] list-none p-0 min-[576px]:mb-0">
                {serviceLinks.map((l, index) => (
                  <li
                    key={`${l.label}-${l.href}`}
                    className={cn('leading-[normal]', index < serviceLinks.length - 1 && listItemSpacingCls)}
                  >
                    <Link href={l.href} className={listLinkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterAccordion>

            {/* Quick links */}
            <FooterAccordion
              id="quick"
              title="Quick Links"
              className={cn(
                'col-span-12 border-b border-[#C7DBE0] min-[576px]:border-b-0',
                'min-[575px]:pl-[20px] min-[576px]:col-span-6 min-[768px]:order-2 min-[768px]:col-span-3',
                'min-[992px]:order-none min-[992px]:col-span-3 min-[992px]:pl-[40px] min-[1200px]:pl-[70px] min-[1441px]:pl-[122px]',
              )}
            >
              <ul className="m-0 mb-[15px] list-none p-0 min-[576px]:mb-0">
                {quickLinks.map((l, index) => (
                  <li
                    key={`${l.label}-${l.href}`}
                    className={cn('leading-[normal]', index < quickLinks.length - 1 && listItemSpacingCls)}
                  >
                    <Link href={l.href} className={listLinkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterAccordion>
          </div>
        </FooterAccordionGroup>
      </div>

      {/* Dark bottom bar - extends behind the <468px fixed bottom nav */}
      <div className="bg-[#33474D] text-white">
        <div className="container-page flex flex-col items-center justify-between gap-1 pb-[110px] pt-[15px] min-[390px]:pb-[125px] min-[468px]:pb-5 min-[468px]:pt-5 md:flex-row md:gap-0">
          <div className="flex w-full items-center justify-center md:w-7/12 min-[992px]:justify-start">
            <Link
              href="/"
              aria-label="Jacob Design Studio: Home"
              className="hidden w-auto shrink-0 min-[992px]:block"
            >
              <Image
                src="/logo/jacob-logo-white.png"
                alt="Jacob Design Studio"
                width={432}
                height={512}
                loading="lazy"
                unoptimized
                className="h-[42px] w-auto object-contain min-[1200px]:h-[46px]"
              />
            </Link>
            <p className="text-center text-[13px] leading-[22px] text-white min-[768px]:leading-[26px] min-[992px]:flex-1 min-[992px]:pl-3 min-[992px]:text-left min-[992px]:text-[14px] min-[1200px]:text-[15px] min-[1441px]:text-[16px]">
              © {new Date().getFullYear()} Jacob Design Studio. Interior Design &amp; Build in Nagercoil, Kanyakumari. All
              Rights Reserved.
            </p>
          </div>
          <div className="flex w-full flex-col items-center gap-3 md:w-5/12 md:items-end">
            <LanguageSwitcher variant="footer" />
            <ul className="flex items-center gap-[10px] min-[1200px]:gap-3 min-[1441px]:gap-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="block size-[26px] rounded-full transition-transform duration-300 hover:scale-110 min-[992px]:size-[30px] min-[1200px]:size-[34px] min-[1441px]:size-[38px]"
                  >
                    <FooterSocialIcon name={s.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
