import type { FaqItem } from '@/components/locations/NumberedFaq'
import { DEFAULT_PROCESS_STEPS, type ProcessStep } from '@/components/locations/ProcessStrip'
import type { Faq, Location, Service, Showroom } from '@/lib/types'

export function listJoin(items: string[]): string {
  if (!items.length) return ''
  if (items.length === 1) return items[0]
  if (items.length === 2) return `${items[0]} and ${items[1]}`
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

export function cityIntro(l: Location): string {
  const city = l.city
  const base = [l.intro, l.description]
    .map((s) => (s || '').trim())
    .filter(Boolean)
    .join(' ')
  const areas = (l.areasServed || []).filter(Boolean)
  const areasSentence = areas.length
    ? `From our Nagercoil studio, we design and build interiors for homeowners, offices and commercial clients across ${listJoin(areas.slice(0, 6))}${
        areas.length > 6 ? ' and nearby towns' : ''
      }.`
    : ''
  const closing =
    l.isServiceArea === false
      ? `Our studio is at 10/177K, Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil — walk in to see material and finish boards, review a sample Design Lookbook and plan your project with our design team. Call or WhatsApp us for a free consultation and site visit.`
      : `If you are planning a home, office or commercial interior in ${city}, our design team visits your site, measures rooms and prepares a personalised Design Lookbook with 3D renders, material boards and an itemised transparent quote. These are service areas covered from our single Nagercoil studio, not branch offices; we handle design, build, supervision and handover across the region.`
  return [base, areasSentence, closing].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim()
}

export function showroomIntro(showroom: Showroom, location?: Location | null): string {
  const base = [location?.intro, location?.description]
    .map((s) => (s || '').trim())
    .filter(Boolean)
    .join(' ')
  const areas = (location?.areasServed || []).filter(Boolean)
  const areasSentence = areas.length
    ? `We serve homeowners, offices and commercial clients across ${listJoin(areas.slice(0, 6))}${areas.length > 6 ? ' and nearby towns' : ''} from our single Nagercoil studio.`
    : ''
  const visit = `Our studio is at ${showroom.address}. Drop in during business hours to see material and finish boards, review a sample Design Lookbook, discuss packages and book a site visit. Seeing the finishes and 3D renders in person is the best way to plan your interior with confidence.`
  return [base, areasSentence, visit].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim()
}

export function extraLandmark(showroom: Showroom): string | null {
  const landmark = showroom.landmark?.trim()
  if (!landmark) return null
  if (showroom.address.toLowerCase().includes(landmark.toLowerCase())) return null
  return landmark
}

function softLower(name: string) {
  if (name.length > 1 && /[A-Z]/.test(name[0]) && /[A-Z]/.test(name[1])) return name
  return name.charAt(0).toLowerCase() + name.slice(1)
}

export function awardHeading(l: Location): string {
  const city = l.city
  return l.isServiceArea === false
    ? 'A Full-Service Interior Design & Build Studio in Nagercoil'
    : `Interior Design & Build for ${city}`
}

export function awardCopy(l: Location): string {
  const city = l.city
  return `Jacob Design Studio is a full-service interior design and build studio in Nagercoil, serving homeowners, offices and commercial clients across ${city} and Kanyakumari district. From turnkey home interiors, modular kitchens and wardrobes to office fit-outs, architecture and exteriors, every project starts with a personalised Design Lookbook: 3D renders of your actual rooms, material and finish boards, a room-by-room layout and an itemised transparent quote. Once you approve it, our in-house team builds, supervises and styles your space through to handover, with regular photo updates and a clear warranty. Fixed-price packages start from ₹5.99 Lac* (Essential Interiors for a 2 BHK), with Premium at ₹10.99 Lac* and Luxe at ₹15.99 Lac* (GST extra; final quote after site visit and Design Lookbook approval). These are service coverage areas, not branch offices — everything is designed and delivered from our single Nagercoil studio.`
}

export function editorialRowsFor(l: Location): {
  title: string
  body: string
  ctaLabel?: string
  ctaHref?: string
}[] {
  const city = l.city
  return [
    {
      title: `Interior Design & Build for ${city} Homes, Offices & Commercial Spaces`,
      body: `Jacob Design Studio designs, builds and hands over interiors for homeowners, offices and commercial clients in ${city}. Start with turnkey home interiors, modular kitchens, wardrobes and storage, or plan a complete office or retail fit-out. Every project begins with a site visit and a personalised Design Lookbook — 3D renders of your actual rooms, material and finish boards, a room-by-room layout and an itemised transparent quote you approve before work begins.`,
    },
    {
      title: 'From First Visit to Handover, One Accountable Team',
      body: `Our Nagercoil studio handles design, materials, site supervision, quality checks and styling under one roof. We measure your rooms, plan layouts around how you live or work, and build with BWP/MR plywood, HDHMR and quality hardware backed by 5- to 10-year warranties on modular woodwork. Weekly photo updates keep you informed, and every handover includes a joint walkthrough, a cleared snag list, a care guide and after-handover support.`,
      ctaLabel: 'Book a Free Consultation',
      ctaHref: '/contact#enquiry',
    },
  ]
}

export function processParagraphFor(l: Location): string {
  const areas = (l.areasServed || []).slice(0, 4).filter(Boolean)
  const city = l.city
  return `From our Nagercoil studio, we design and build interiors for homeowners, offices and commercial clients across ${city}${
    areas.length ? ` and nearby areas such as ${listJoin(areas)}` : ''
  }. Every project moves through the same five steps — discovery and site visit, a Design Lookbook with 3D renders, material selection and an itemised quote, supervised build with quality checks, then styling and handover.`
}

export function cityFaqs({
  location,
  dbFaqs = [],
  phone,
}: {
  location: Location
  dbFaqs?: Faq[]
  phone: string
}): FaqItem[] {
  const city = location.city
  const areas = (location.areasServed || []).filter(Boolean)
  const areaText = areas.length ? listJoin(areas.slice(0, 6)) : city

  const generated: FaqItem[] = [
    {
      id: 'gen-city-services',
      question: `What interior design and build services does Jacob Design Studio offer in ${city}?`,
      answer: `We offer turnkey home interiors, modular kitchens, wardrobes and storage, office and commercial fit-outs, architecture and exteriors, and 3D visualisation with our Design Lookbook for clients in ${city}.`,
    },
    {
      id: 'gen-city-visit',
      question: `Do you offer site visits, measurements or design consultation in ${city}?`,
      answer: `Yes. We start with a free consultation and a site visit in ${city} to measure your rooms and understand your needs. You then receive a personalised Design Lookbook with 3D renders, material boards, layouts and an itemised quote. Call or WhatsApp ${phone} to book.`,
    },
    {
      id: 'gen-city-cost',
      question: `How much do interior design and build services cost in ${city}?`,
      answer: `Our fixed-price package offers are Essential Interiors ₹5.99 Lac* for a 2 BHK, Premium Interiors ₹10.99 Lac* and Luxe Interiors ₹15.99 Lac* for a 3 BHK; office fit-outs start from ₹2.49 Lac* (Starter Office, up to 10 workstations). All prices are for the listed scope, GST extra, and confirmed in a written itemised quote after site measurement and Design Lookbook approval.`,
    },
    {
      id: 'gen-city-timeline',
      question: `How long does an interior project in ${city} take?`,
      answer: `Most turnkey homes are handed over in about 40–45 working days once the Design Lookbook and materials are approved, subject to scope and site readiness. Your written quote confirms the schedule before work begins.`,
    },
    {
      id: 'gen-city-studio',
      question: 'Where is Jacob Design Studio located?',
      answer: `Our single studio is at 10/177K, Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil, Kanyakumari 629201, near MJ Hospital. All design, project management and handover happen from here. ${
        location.isServiceArea === false
          ? 'Walk in during business hours or book a consultation and site visit.'
          : `Clients from ${city} are welcome to visit the studio by appointment, or we can bring material samples to your site visit.`
      }`,
    },
    {
      id: 'gen-city-warranty',
      question: `What warranty and quality checks do you provide for ${city} projects?`,
      answer: `Our project manager and site supervisor check measurements, fit, finishes and safety at each stage. Modular woodwork carries a 5- to 10-year warranty depending on your package, with a joint walkthrough and cleared snag list before handover. Call or WhatsApp ${phone} for details.`,
    },
    {
      id: 'gen-city-areas',
      question: `Which areas near ${city} do you serve?`,
      answer: `We serve homeowners, offices and commercial clients across ${areaText}, from our single Nagercoil studio. These are service areas, not branches. Call or WhatsApp ${phone} to confirm coverage for your town.`,
    },
    {
      id: 'gen-city-install',
      question: `Do you design, build and install in ${city}?`,
      answer: `Yes. Jacob Design Studio is a full-service design and build studio: we design the space in your Design Lookbook, supply materials and build, install and style it through to handover. There is no separate contractor to coordinate. Call or WhatsApp ${phone} to plan your project.`,
    },
  ]

  const dbItems: FaqItem[] = dbFaqs.map((f) => ({
    id: `db-faq-${f.id}`,
    question: f.question,
    answer: f.answer,
  }))

  const seen = new Set<string>()
  return [...dbItems, ...generated].filter((item) => {
    const key = item.question.toLowerCase().replace(/[^a-z0-9]/g, '')
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function serviceIntro(service: Service, location: Location): string {
  const city = location.city
  const areas = (location.areasServed || []).filter(Boolean)
  const desc = [service.tagline, service.description]
    .map((s) => (s || '').trim())
    .filter(Boolean)
    .join(' ')
  const local = `For clients in ${city}, we deliver ${softLower(service.name)} from our Nagercoil studio${
    areas.length ? `, serving ${listJoin(areas.slice(0, 5))} and nearby areas` : ''
  }. Every project starts with a site visit and a Design Lookbook with 3D renders, material and finish boards, and an itemised transparent quote. We then build, supervise and style the space through to handover.`
  return [desc, local].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim()
}

export function serviceSplitCopy(service: Service, location: Location): string {
  const city = location.city
  return `${
    service.description || service.tagline
  } Book a site visit in ${city} and we'll measure your space, prepare a Design Lookbook with 3D renders and share an itemised quote before work begins. Our team handles design, materials, build, supervision and styling from our Nagercoil studio.`
}

export function serviceFaqs({
  service,
  location,
  dbFaqs = [],
  phone,
}: {
  service: Service
  location: Location
  dbFaqs?: Faq[]
  phone: string
}): FaqItem[] {
  const city = location.city
  const areas = (location.areasServed || []).filter(Boolean)
  const areaText = areas.length ? listJoin(areas.slice(0, 5)) : city
  const features = (service.features || []).filter(Boolean)
  const lower = softLower(service.name)
  const generated: FaqItem[] = [
    {
      id: 'gen-service-what',
      question: `What is ${service.name}?`,
      answer: `${[service.tagline, service.description].map((s) => (s || '').trim()).filter(Boolean).join(' ')}`.trim(),
    },
    {
      id: 'gen-service-city',
      question: `Do you offer ${service.name} in ${city}?`,
      answer: `Yes. Jacob Design Studio provides ${lower} for homeowners, offices and commercial clients across ${city} and nearby areas such as ${areaText}. The work is designed and managed from our Nagercoil studio.`,
    },
    {
      id: 'gen-service-included',
      question: `What is included in your ${service.name} service?`,
      answer: features.length
        ? `Our ${service.name} service covers ${listJoin(features)}. The exact scope is confirmed in writing before work begins.`
        : `Our ${service.name} service starts with a site visit and measurement, a personalised Design Lookbook with 3D renders and material boards, an itemised quote, and finishes with supervised build, quality checks, styling and handover. The exact scope is confirmed in writing before work begins.`,
    },
    {
      id: 'gen-service-cost',
      question: `How much does ${service.name} cost in ${city}?`,
      answer: `Every ${service.name} project is quoted in writing after a site visit and lookbook approval. Fixed package offers are Essential Interiors ₹5.99 Lac* (2 BHK), Premium Interiors ₹10.99 Lac* and Luxe Interiors ₹15.99 Lac* (3 BHK); office fit-outs from ₹2.49 Lac*. GST extra, with the final scope and price itemised for your rooms. Call or WhatsApp ${phone} for a free consultation.`,
    },
    {
      id: 'gen-service-time',
      question: `How long does ${service.name} take?`,
      answer: `Most turnkey interiors are handed over in about 40–45 working days once the Design Lookbook, materials and quote are approved, subject to scope and site readiness. Your written quote confirms the schedule before work begins.`,
    },
    {
      id: 'gen-service-warranty',
      question: `How do you check quality for ${service.name}?`,
      answer: `Our project manager and site supervisor check measurements, fit, alignment, finishes and electrical safety at each stage. Modular woodwork carries a 5- to 10-year warranty depending on your package, and every handover includes a joint walkthrough and cleared snag list. Call or WhatsApp ${phone} for details.`,
    },
  ]
  const dbItems: FaqItem[] = dbFaqs.map((f) => ({ id: `db-faq-${f.id}`, question: f.question, answer: f.answer }))
  const seen = new Set<string>()
  return [...generated, ...dbItems].filter((item) => {
    const key = item.question.toLowerCase().replace(/[^a-z0-9]/g, '')
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const CORE_STEPS: ProcessStep[] = [
  { title: 'Discovery & Site Visit', icon: 'consult' },
  { title: 'Design Lookbook & 3D Renders', icon: 'draw' },
  { title: 'Material Selection & Transparent Quote', icon: 'draw' },
  { title: 'Build, Supervision & Quality Checks', icon: 'factory' },
  { title: 'Styling & Handover', icon: 'handover' },
]

export function serviceProcessSteps(serviceSlug: string): ProcessStep[] {
  if (serviceSlug === 'home-interiors') return CORE_STEPS
  if (serviceSlug === 'modular-kitchens') {
    return [
      { title: 'Kitchen Consultation & Site Measure', icon: 'consult' },
      { title: 'Kitchen Layout & 3D Lookbook', icon: 'draw' },
      { title: 'Materials, Counters & Quote', icon: 'draw' },
      { title: 'Factory Build & Site Installation', icon: 'factory' },
      { title: 'Finishing, Checks & Handover', icon: 'handover' },
    ]
  }
  if (serviceSlug === 'wardrobes-storage') {
    return [
      { title: 'Room Measure & Storage Plan', icon: 'consult' },
      { title: 'Wardrobe Design & 3D Lookbook', icon: 'draw' },
      { title: 'Finishes, Hardware & Quote', icon: 'draw' },
      { title: 'Fabrication & Installation', icon: 'factory' },
      { title: 'Adjustments & Handover', icon: 'handover' },
    ]
  }
  if (serviceSlug === 'office-commercial') {
    return [
      { title: 'Workplace Brief & Site Survey', icon: 'consult' },
      { title: 'Space Plan & 3D Lookbook', icon: 'draw' },
      { title: 'Materials, MEP & Quote', icon: 'draw' },
      { title: 'Fit-out & Site Supervision', icon: 'factory' },
      { title: 'Styling & Handover', icon: 'handover' },
    ]
  }
  if (serviceSlug === 'architecture-exteriors') {
    return [
      { title: 'Site Visit & Feasibility', icon: 'consult' },
      { title: 'Plans, Elevations & 3D Views', icon: 'draw' },
      { title: 'Materials, Landscape & Quote', icon: 'draw' },
      { title: 'Construction & Site Checks', icon: 'factory' },
      { title: 'Finishing & Handover', icon: 'handover' },
    ]
  }
  if (serviceSlug === 'design-visualisation') {
    return [
      { title: 'Brief & Room Measurements', icon: 'consult' },
      { title: 'Concept Boards & Layouts', icon: 'draw' },
      { title: '3D Renders & Design Lookbook', icon: 'factory' },
      { title: 'Revisions & Final Approval', icon: 'delivery' },
      { title: 'Material Boards & Handover Pack', icon: 'handover' },
    ]
  }
  return DEFAULT_PROCESS_STEPS
}

export function showroomFaqs(showroom: Showroom, _location?: Location | null): FaqItem[] {
  const landmarkText = extraLandmark(showroom)
  return [
    {
      id: 'showroom-faq-1',
      question: 'Where is the Jacob Design Studio studio?',
      answer: `We are at ${showroom.address}${landmarkText ? ` (${landmarkText})` : ''}. Open the map on this page or search “${showroom.name}” in Google Maps for turn-by-turn directions.`,
    },
    {
      id: 'showroom-faq-2',
      question: 'What can I do at the Nagercoil studio?',
      answer: `You can see material and finish boards in our library, review a sample Design Lookbook with 3D renders, discuss packages and your budget with our design team, and book a site visit. We are a full-service interior design and build studio, so the same team handles your project from first render to handover.`,
    },
    {
      id: 'showroom-faq-3',
      question: 'Do I need an appointment to visit?',
      answer: `Walk-ins are welcome during business hours${showroom.hours ? ` (${showroom.hours.replace(/\n/g, ' · ')})` : ''}. If you would like a guided consultation or material review ready for your visit, request a slot using the form on this page, call us or message us on WhatsApp and we will confirm a time.`,
    },
    {
      id: 'showroom-faq-4',
      question: 'Can I see materials and finishes before I decide?',
      answer: `Yes. Our studio has a material and finish library with laminates, acrylics, PU, veneers, hardware, counters and lighting options. We pair your selections with a Design Lookbook and an itemised transparent quote, so you know exactly what you are approving before work begins.`,
    },
    {
      id: 'showroom-faq-5',
      question: 'Which areas do you serve from Nagercoil?',
      answer: `Our Nagercoil studio designs and builds interiors for homeowners, offices and commercial clients across Nagercoil, Kanyakumari district and Tirunelveli. These are service areas, not branch offices; site visits are arranged across the region from our single studio.`,
    },
  ]
}

/** Hub FAQ for the single Nagercoil design studio and service areas. */
export function branchFaqs({
  showroom,
  phone,
  dbFaqs = [],
}: {
  showroom: Showroom
  phone: string
  dbFaqs?: Faq[]
}): FaqItem[] {
  const landmarkText = extraLandmark(showroom)
  const hours = (showroom.hours || '').replace(/\n/g, ' · ')
  const curated: FaqItem[] = [
    {
      id: 'branch-faq-1',
      question: 'Is Jacob Design Studio a studio or a furniture showroom?',
      answer: `A full-service interior design and build studio, not a retail furniture warehouse. We are at ${showroom.address}${landmarkText ? ` (${landmarkText})` : ''}, where you can see material and finish samples, review a Design Lookbook and plan your project with our design team.`,
    },
    {
      id: 'branch-faq-2',
      question: 'Do you have branches elsewhere?',
      answer: `No. Nagercoil is our only studio. Kanyakumari district and Tirunelveli are service areas for site visits and project delivery, not branch offices, and we do not operate franchises. Every project is designed and managed from our Nagercoil studio.`,
    },
    {
      id: 'branch-faq-3',
      question: 'Where do I visit for a consultation?',
      answer: `Visit our studio at ${showroom.address}${hours ? ` during ${hours}` : ''}. Call ahead if you would like a guided look at the material library or a Design Lookbook tailored to your rooms.`,
    },
    {
      id: 'branch-faq-4',
      question: 'Do you take projects in my town?',
      answer: `Yes. If you are in Nagercoil, Kanyakumari district or Tirunelveli, we can arrange a site visit and deliver your project. Call or WhatsApp ${phone} with your location, room count and timeline so we can confirm coverage and next steps.`,
    },
    {
      id: 'branch-faq-5',
      question: 'Can I see materials and finishes before I commit?',
      answer: `Yes. Our studio material library has laminates, acrylics, PU, veneers, hardware, countertops and lighting samples. Every selection is recorded in your Design Lookbook and itemised quote so there are no surprises on site.`,
    },
    {
      id: 'branch-faq-6',
      question: 'Can I visit the studio or book a consultation?',
      answer: `Yes. Walk-ins are welcome during business hours${hours ? ` (${hours})` : ''}. For a guided consultation or to review a lookbook for your rooms, request a visit slot on our Studio & Craft page, call ${phone} or message us on WhatsApp and we will confirm a time.`,
    },
    {
      id: 'branch-faq-7',
      question: 'What is the timeline for a project?',
      answer:
        'Most turnkey homes are handed over in about 40–45 working days once the Design Lookbook, materials and quote are approved, subject to scope and site readiness. Your written quote confirms the schedule before work begins.',
    },
    {
      id: 'branch-faq-8',
      question: 'Do you design, build and install everything?',
      answer:
        'Yes. Jacob Design Studio is a full-service design and build studio: we design your space in a Design Lookbook, supply materials, build and install it, supervise quality checks and complete styling and handover. One team is accountable from first visit to final day.',
    },
  ]
  const dbItems: FaqItem[] = dbFaqs.map((f) => ({
    id: `db-branch-faq-${f.id}`,
    question: f.question,
    answer: f.answer,
  }))
  const seen = new Set<string>()
  return [...dbItems, ...curated].filter((item) => {
    const key = item.question.toLowerCase().replace(/[^a-z0-9]/g, '')
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}
