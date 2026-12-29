import { Factory, GraduationCap, Handshake, IndianRupee, Mail, MessageCircle } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { CareersList } from '@/components/careers/CareersList'
import { PageHero } from '@/components/layout/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { Container } from '@/components/ui/Section'
import { getJobs, getSiteSettings } from '@/lib/data'
import { waLink } from '@/lib/format'
import { breadcrumbSchema } from '@/lib/seo'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    title: 'Careers at Jacob Design Studio, Nagercoil: Design, Projects & Studio Roles',
    description:
      'Open roles at Jacob Design Studio in Nagercoil: interior designers, 3D visualisers and interior site supervisors. See why work with us, studio photos and how hiring works. Apply online in minutes.',
    path: '/careers',
  })
}

const WHY_WORK = [
  {
    icon: Factory,
    title: 'Live design & build projects',
    body: 'Work end-to-end on homes, modular kitchens, wardrobes, offices and commercial interiors across Kanyakumari district and Tirunelveli.',
  },
  {
    icon: GraduationCap,
    title: 'Learning and craft growth',
    body: 'Learn 3D visualisation, the Design Lookbook process, material selection, site supervision and installation quality from our senior team.',
  },
  {
    icon: IndianRupee,
    title: 'Timely salary and clear payslips',
    body: 'Your monthly salary is paid on time, with clear payslips and proper records.',
  },
  {
    icon: Handshake,
    title: 'Straightforward studio culture',
    body: 'A respectful, safety-first team that values clear communication with homeowners, offices and commercial clients.',
  },
]

const STUDIO_LIFE = [
  {
    src: '/jds/photos/workshop-team.jpg',
    alt: 'The design and project team at Jacob Design Studio in Nagercoil',
    title: 'Design studio team',
    caption: 'Designers, 3D visualisers and project managers work together in our Nagercoil studio on Colachel Main Road.',
  },
  {
    src: '/jds/photos/jacob-kitchen.jpg',
    alt: 'Modular kitchen designed and built by Jacob Design Studio',
    title: 'Modular kitchens',
    caption: 'Kitchens are planned around how you cook, store and host, with quality carcasses, counters and hardware.',
  },
  {
    src: '/jds/photos/jacob-wardrobe.jpg',
    alt: 'Wardrobe and storage designed and installed by Jacob Design Studio',
    title: 'Wardrobes & storage',
    caption: 'Hinged, sliding and walk-in wardrobes are built and finished to fit each room and the way you live.',
  },
  {
    src: '/jds/photos/jacob-living-room.jpg',
    alt: 'Living room interior styled by Jacob Design Studio',
    title: 'Living & dining',
    caption: 'TV units, panelling, false ceilings and lighting come together in a supervised site build.',
  },
]

const HIRING_STEPS = [
  {
    title: 'Apply on WhatsApp or form',
    body: 'Send your CV on WhatsApp, email it to us, or tap Apply Now on any open role and complete the short form.',
  },
  {
    title: 'Portfolio review or site skill check',
    body: 'Shortlisted candidates meet our design and projects team to review their portfolio, drawings or practical site skills.',
  },
  {
    title: 'Offer and joining',
    body: 'We confirm the role, salary and joining date in writing, then introduce you to your team and live projects.',
  },
]

const CAREERS_WHATSAPP_MESSAGE = 'Hi Jacob Design Studio, I would like to apply for a role at your Nagercoil studio.'

export default async function CareersPage() {
  const [jobs, site] = await Promise.all([getJobs(), getSiteSettings()])
  const contact = { email: site.email, phone: site.phone, phoneE164: site.phoneE164 }

  return (
    <>
      <JsonLd id="careers-schema" data={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Careers', path: '/careers' }])]} />
      <PageHero variant="plain" eyebrow="Careers" crumbs={[{ name: 'Careers', path: '/careers' }]} />

      <section className="bg-white pb-[50px] pt-12 min-[576px]:pb-[65px] min-[576px]:pt-[60px] min-[992px]:pb-[70px] min-[992px]:pt-[68px] min-[1441px]:pb-[80px] min-[1441px]:pt-20">
        <Container>
          <h1 className="mb-[15px] text-[22px] font-bold leading-7 text-black min-[576px]:mb-8 min-[576px]:text-[28px] min-[576px]:font-normal min-[576px]:leading-[34px] min-[992px]:mb-[38px] min-[992px]:text-[34px] min-[992px]:leading-[38px] min-[1441px]:mb-[45px] min-[1441px]:text-[40px] min-[1441px]:leading-[45px]">
            Current Job Vacancies
          </h1>

          {jobs.length ? (
            <CareersList jobs={jobs} contact={contact} />
          ) : (
            <div className="rounded-[5px] bg-white px-6 py-10 text-center shadow-[0_2px_6px_rgba(0,0,0,0.16)]">
              <p className="text-[22px] leading-7 text-black">No open positions right now</p>
              <p className="mx-auto mt-2 max-w-md text-[15px] leading-6 text-[#33474D]">
                We’re always happy to meet interior designers, 3D visualisers, site supervisors and project coordinators. Email your CV to{' '}
                <a href={`mailto:${site.email}`} className="font-medium text-[#123B44] underline">
                  {site.email}
                </a>
                .
              </p>
            </div>
          )}
        </Container>
      </section>

      <section className="bg-[#F4F9FA] pb-[50px] pt-12 min-[576px]:pb-[65px] min-[576px]:pt-[60px] min-[992px]:pb-[70px] min-[992px]:pt-[68px] min-[1441px]:pb-[90px] min-[1441px]:pt-20">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-[22px] font-bold leading-7 text-black min-[576px]:text-[28px] min-[576px]:font-normal min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:leading-[38px] min-[1441px]:text-[40px] min-[1441px]:leading-[45px]">
              Why work at Jacob Design Studio
            </h2>
            <p className="mt-[15px] max-w-2xl text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base">
              Live residential and commercial projects, a studio that values craft and clear communication, and a team
              that invests in your growth. Here is what a career at Jacob Design Studio looks like.
            </p>
          </div>
          <div className="mt-8 grid gap-5 min-[576px]:grid-cols-2 min-[992px]:mt-10 min-[992px]:grid-cols-4">
            {WHY_WORK.map((item) => (
              <div
                key={item.title}
                className="flex h-full flex-col rounded-[10px] bg-white p-6 shadow-[0_2px_6px_rgba(0,0,0,0.16)] min-[992px]:p-7"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#E3F0F4] text-[#123B44]">
                  <item.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[18px] font-medium leading-[24px] text-black min-[576px]:text-[19px]">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-[#33474D] min-[576px]:leading-[26px]">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white pb-[50px] pt-12 min-[576px]:pb-[65px] min-[576px]:pt-[60px] min-[992px]:pb-[70px] min-[992px]:pt-[68px] min-[1441px]:pb-[90px] min-[1441px]:pt-20">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-[22px] font-bold leading-7 text-black min-[576px]:text-[28px] min-[576px]:font-normal min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:leading-[38px] min-[1441px]:text-[40px] min-[1441px]:leading-[45px]">
              Life at the studio
            </h2>
            <p className="mt-[15px] max-w-2xl text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base">
              A look at the spaces and work you will help design, build and hand over from our Nagercoil studio.
            </p>
          </div>
          <div className="mt-8 grid gap-5 min-[576px]:grid-cols-2 min-[992px]:mt-10 min-[992px]:grid-cols-4">
            {STUDIO_LIFE.map((photo) => (
              <figure key={photo.src} className="flex h-full flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#E3F0F4] shadow-[0_2px_6px_rgba(0,0,0,0.16)]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 992px) 25vw, (min-width: 576px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="text-[17px] font-medium leading-[24px] text-black">{photo.title}</p>
                  <p className="mt-1.5 text-[15px] leading-[24px] text-[#33474D] min-[576px]:leading-[26px]">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#F4F9FA] pb-[50px] pt-12 min-[576px]:pb-[65px] min-[576px]:pt-[60px] min-[992px]:pb-[70px] min-[992px]:pt-[68px] min-[1441px]:pb-[90px] min-[1441px]:pt-20">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-[22px] font-bold leading-7 text-black min-[576px]:text-[28px] min-[576px]:font-normal min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:leading-[38px] min-[1441px]:text-[40px] min-[1441px]:leading-[45px]">
              How hiring works
            </h2>
            <p className="mt-[15px] max-w-2xl text-[15px] leading-[22px] text-[#33474D] min-[576px]:leading-[26px] min-[1200px]:text-base">
              Three simple steps from your first message to your first day on the team.
            </p>
          </div>
          <ol className="mt-8 grid gap-5 min-[768px]:grid-cols-3 min-[992px]:mt-10">
            {HIRING_STEPS.map((step, i) => (
              <li
                key={step.title}
                className="flex h-full flex-col rounded-[10px] bg-white p-6 shadow-[0_2px_6px_rgba(0,0,0,0.16)] min-[576px]:p-7"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#123B44] font-display text-lg leading-none text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-[18px] font-medium leading-[24px] text-black min-[576px]:text-[19px]">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-[#33474D] min-[576px]:leading-[26px]">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-evergreen py-14 text-white md:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.16),transparent_42%),radial-gradient(circle_at_5%_95%,rgba(26,163,200,0.2),transparent_40%)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-30" aria-hidden="true" />
        <Container className="relative">
          <div className="max-w-3xl">
            <h2 className="font-display text-[22px] font-bold leading-[28px] text-white min-[576px]:text-[28px] min-[576px]:leading-[34px] min-[992px]:text-[34px] min-[992px]:font-normal min-[992px]:leading-[38px]">
              Ready to join our studio team?
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-[24px] text-white/85 min-[576px]:text-[16px] min-[576px]:leading-[26px]">
              Email your CV to {site.email} or message us on WhatsApp at {site.phone}. Shortlisted candidates are contacted
              within 7 working days.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={waLink(site.whatsappNumber, CAREERS_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[45px] items-center gap-2 rounded-[8px] bg-whatsapp px-5 text-[14px] font-medium text-white"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> Apply on WhatsApp
              </a>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent('Career application at Jacob Design Studio')}`}
                className="inline-flex h-[45px] items-center gap-2 rounded-[8px] border border-white/50 px-5 text-[14px] font-medium text-white transition-colors hover:bg-white/10"
              >
                <Mail className="size-4" aria-hidden="true" /> Email your CV
              </a>
            </div>
            <p className="mt-5 text-xs text-white/65">
              {site.addressLines.join(', ')} · {site.hours}
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}

export const dynamic = 'force-dynamic'
