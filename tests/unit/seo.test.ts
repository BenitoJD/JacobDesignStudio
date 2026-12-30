import { describe, expect, it } from 'vitest'
import type { SiteSettingsView } from '@/lib/data'
import {
  SITE_URL,
  absoluteUrl,
  articleSchema,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  gallerySchema,
  howToSchema,
  itemListSchema,
  localBusinessSchema,
  locationSchema,
  offerSchema,
  organizationSchema,
  productSchema,
  projectSchema,
  serviceSchema,
  websiteSchema,
} from '@/lib/seo'

const site: SiteSettingsView = {
  siteName: 'Jacob Design Studio',
  tagline: 'Designing Spaces That Define Your Lifestyle',
  description: 'Full-service interior design & build studio in Nagercoil, Kanyakumari.',
  logo: null,
  heroImage: null,
  phone: '+91 93445 55508',
  phoneE164: '+919344555508',
  whatsappNumber: '919344555508',
  whatsappMessage: 'Hi Jacob Design Studio',
  email: 'info.jacobdesignstudio@gmail.com',
  addressLines: ['10/177K, Family Plaza, Colachel Main Road', 'Pambanvilai, Nagercoil', 'Kanyakumari, Tamil Nadu 629201'],
  mapsUrl: 'https://maps.google.com/?q=8.0846,77.2657',
  hours: 'Mon–Sat: 9:30 AM – 7:00 PM · Sunday: By appointment',
  instagram: 'https://www.instagram.com/jacobdesignstudio2021',
  trustStats: [],
  analytics: {},
  seo: {
    defaultTitle: 'Jacob Design Studio',
    titleTemplate: '%s | Jacob Design Studio',
    defaultDescription: 'Full-service interior design & build studio in Nagercoil, Kanyakumari.',
    defaultOgImage: null,
  },
}

const media = (url: string, alt = 'alt text') =>
  ({ id: 1, url, alt, updatedAt: '2026-01-01', createdAt: '2026-01-01' }) as never

describe('absoluteUrl / buildMetadata', () => {
  it('builds absolute URLs', () => {
    expect(absoluteUrl('/offers')).toBe(`${SITE_URL}/offers`)
    expect(absoluteUrl('https://other.example/x')).toBe('https://other.example/x')
  })

  it('produces canonical, OG, Twitter tags with natural absolute paths', () => {
    const m = buildMetadata({
      title: 'Package Offers',
      description: 'Compare packages',
      path: '/offers',
      image: media('https://cdn.example.com/og.png', 'OG alt'),
    })
    expect(m.title).toBe('Package Offers')
    expect(m.description).toBe('Compare packages')
    expect(m.alternates?.canonical).toBe(`${SITE_URL}/offers`)
    expect(m.robots).toBeUndefined()
    expect(m.openGraph?.url).toBe(`${SITE_URL}/offers`)
    expect((m.openGraph as { siteName?: string })?.siteName).toBe('Jacob Design Studio')
    expect((m.openGraph as { locale?: string })?.locale).toBe('en_IN')
    expect((m.openGraph as { images?: { url: string; alt?: string; width?: number; height?: number }[] })?.images?.[0]).toEqual({
      url: 'https://cdn.example.com/og.png',
      alt: 'OG alt',
      width: 1200,
      height: 630,
    })
    expect((m.twitter as { card?: string })?.card).toBe('summary_large_image')
  })

  it('localizes canonical, OG locale and hreflang alternates for Tamil and Hindi', () => {
    const ta = buildMetadata({ title: 'Price List', description: 'Rates', path: '/offers', locale: 'ta' })
    expect(ta.alternates?.canonical).toBe(`${SITE_URL}/ta/offers`)
    expect((ta.alternates as { languages?: Record<string, string> })?.languages).toMatchObject({
      'en-IN': `${SITE_URL}/offers`,
      'ta-IN': `${SITE_URL}/ta/offers`,
      'hi-IN': `${SITE_URL}/hi/offers`,
      'x-default': `${SITE_URL}/offers`,
    })
    expect((ta.openGraph as { locale?: string; url?: string; alternateLocale?: string[] })?.locale).toBe('ta_IN')
    expect((ta.openGraph as { url?: string })?.url).toBe(`${SITE_URL}/ta/offers`)
    expect((ta.openGraph as { alternateLocale?: string[] })?.alternateLocale).toEqual(['en_IN', 'hi_IN'])

    const hi = buildMetadata({ title: 'Price List', path: '/offers', locale: 'hi' })
    expect(hi.alternates?.canonical).toBe(`${SITE_URL}/hi/offers`)
    expect((hi.openGraph as { locale?: string })?.locale).toBe('hi_IN')
    const en = buildMetadata({ title: 'Price List', path: '/offers' })
    expect(en.alternates?.canonical).toBe(`${SITE_URL}/offers`)
    expect((en.openGraph as { alternateLocale?: string[] })?.alternateLocale).toEqual(['ta_IN', 'hi_IN'])
  })

  it('sets noindex when requested and falls back to the default OG image when none provided', () => {
    const m = buildMetadata({ title: 'Search', path: '/search', noIndex: true })
    expect(m.robots).toEqual({ index: false, follow: false })
    expect((m.openGraph as { images?: { url: string }[] })?.images?.[0]?.url).toBe(`${SITE_URL}/og/jacob-og.jpg`)
  })
})

describe('structured data builders', () => {
  it('organization: NAP, area served, contact point and sameAs', () => {
    const org = organizationSchema(site) as Record<string, any>
    expect(org['@type']).toBe('Organization')
    expect(org['@id']).toBe(`${SITE_URL}/#organization`)
    expect(org.name).toBe('Jacob Design Studio')
    expect(org.alternateName).toBe('Jacob Design')
    expect(org.telephone).toBe('+919344555508')
    expect(org.logo).toBe(`${SITE_URL}/logo/jacob-logo.png`)
    expect(org.image).toBe(`${SITE_URL}/og/jacob-og.jpg`)
    expect(org.address.addressLocality).toBe('Nagercoil')
    expect(org.address.addressRegion).toBe('Tamil Nadu')
    expect(org.address.streetAddress).toBe('10/177K, Family Plaza, Colachel Main Road, Pambanvilai')
    expect(org.areaServed.map((a: { name: string }) => a.name)).toEqual([
      'Nagercoil',
      'Kanyakumari',
      'Tirunelveli',
      'Marthandam',
      'Thuckalay',
      'Colachel',
    ])
    expect(org.contactPoint.contactType).toBe('sales')
    expect(org.contactPoint.availableLanguage).toEqual(['English', 'Tamil', 'Hindi'])
    expect(org.contactPoint.hoursAvailable?.[0]).toMatchObject({ opens: '09:30', closes: '19:00' })
    expect(org.sameAs).toContain(site.instagram)
    expect(org.knowsAbout.length).toBeGreaterThan(3)
    expect(org.knowsAbout).toEqual(expect.arrayContaining(['Interior design and build', 'Modular kitchens']))
  })

  it('website & breadcrumb', () => {
    expect((websiteSchema(site) as Record<string, any>)['@id']).toBe(`${SITE_URL}/#website`)
    const bc = breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Offers', path: '/offers' },
      { name: 'Essential Interiors', path: '/offers/essential-interiors' },
    ]) as Record<string, any>
    expect(bc.itemListElement).toHaveLength(3)
    expect(bc.itemListElement[1]).toMatchObject({ position: 2, name: 'Offers', item: `${SITE_URL}/offers` })
    expect(bc.itemListElement[2]).toMatchObject({
      position: 3,
      name: 'Essential Interiors',
      item: `${SITE_URL}/offers/essential-interiors`,
    })
  })

  it('FAQ, HowTo and ItemList', () => {
    const faq = faqSchema([{ question: 'Cost?', answer: 'Fixed package offer from ₹5.99 Lac*.' }]) as Record<string, any>
    expect(faq.mainEntity[0].acceptedAnswer.text).toBe('Fixed package offer from ₹5.99 Lac*.')
    const how = howToSchema({ name: 'Process', steps: [{ title: 'A', description: 'a' }, { title: 'B', description: 'b' }] }) as Record<string, any>
    expect(how.step).toHaveLength(2)
    expect(how.step[1].position).toBe(2)
    const list = itemListSchema([{ name: 'Essential Interiors', url: '/offers/essential-interiors' }], 'Offers') as Record<string, any>
    expect(list.numberOfItems).toBe(1)
    expect(list.itemListElement[0].url).toBe(`${SITE_URL}/offers/essential-interiors`)
  })

  it('offer / product schemas only emit prices when known', () => {
    const offer = offerSchema({
      title: 'Essential Interiors',
      slug: 'essential-interiors',
      tagline: 'Complete essential interiors: modular kitchen, wardrobes, false ceiling, electricals and standard finishes.',
      offerPrice: 599000,
      originalPrice: 849000,
    }) as Record<string, any>
    expect(offer['@type']).toBe('Product')
    expect(offer.name).toBe('Essential Interiors')
    expect(offer.description).toContain('modular kitchen')
    expect(offer.category).toBe('Interior design & build package')
    expect(offer.brand).toEqual({ '@type': 'Brand', name: 'Jacob Design Studio' })
    expect(offer.url).toBe(`${SITE_URL}/offers/essential-interiors`)
    expect(offer.offers.price).toBe(599000)
    expect(offer.offers.priceCurrency).toBe('INR')
    expect(offer.offers.availability).toBe('https://schema.org/InStock')
    expect(offer.offers.url).toBe(`${SITE_URL}/offers/essential-interiors`)
    expect(offer.offers.seller).toEqual({ '@id': `${SITE_URL}/#organization` })
    expect(offer.offers.priceSpecification).toEqual({
      '@type': 'PriceSpecification',
      price: 599000,
      priceCurrency: 'INR',
      valueAddedTaxIncluded: false,
    })

    const priced = productSchema({ name: 'Wall-Mounted TV Unit', startingPrice: 52000 } as never, `${SITE_URL}/products/x`) as Record<string, any>
    expect(priced.offers.price).toBe(52000)
    expect(priced.brand).toEqual({ '@type': 'Brand', name: 'Jacob Design Studio' })
    const unpriced = productSchema({ name: 'Custom', startingPrice: null } as never, `${SITE_URL}/products/y`) as Record<string, any>
    expect(unpriced.offers).toBeUndefined()
  })

  it('service, article, project, gallery and location schemas', () => {
    const svc = serviceSchema(
      { name: 'Modular Kitchens', slug: 'modular-kitchens', tagline: 'L-shape, parallel, straight and island kitchens.' },
      'Nagercoil',
    ) as Record<string, any>
    expect(svc['@type']).toBe('Service')
    expect(svc.areaServed).toEqual({ '@type': 'City', name: 'Nagercoil' })
    expect(svc.url).toContain('/services/modular-kitchens')

    const art = articleSchema(
      {
        title: 'Cost guide',
        slug: 'cost',
        excerpt: 'Summary',
        quickAnswer: 'Direct answer.',
        publishedAt: '2026-12-01T00:00:00.000Z',
        updatedAt: '2026-12-10T00:00:00.000Z',
        author: { name: 'Jacob Design Studio Team' },
      } as never,
      `${SITE_URL}/blog/cost`,
      site,
    ) as Record<string, any>
    expect(art['@type']).toBe('Article')
    expect(art.abstract).toBe('Direct answer.')
    expect(art.author).toMatchObject({ '@type': 'Person', name: 'Jacob Design Studio Team' })
    expect(art.publisher['@id']).toBe(`${SITE_URL}/#organization`)

    const proj = projectSchema({ title: 'Home', city: 'Nagercoil', challenge: 'Brief' } as never, `${SITE_URL}/projects/home`) as Record<string, any>
    expect(proj['@type']).toBe('CreativeWork')
    expect(proj.locationCreated.name).toBe('Nagercoil')

    const gallery = gallerySchema(
      [{ images: [{ image: media('https://cdn.example.com/a.png'), caption: 'Kitchen' }, { image: 5 }] }] as never,
      `${SITE_URL}/gallery`,
    ) as Record<string, any>
    expect(gallery['@type']).toBe('ImageGallery')
    expect(gallery.name).toBe('Jacob Design Studio: Interior Design Gallery')
    expect(gallery.associatedMedia).toHaveLength(1)

    const svcArea = locationSchema({ city: 'Tirunelveli', slug: 'tirunelveli', isServiceArea: true } as never, `${SITE_URL}/locations/tirunelveli`, site) as Record<string, any>
    expect(svcArea['@type']).toBe('Service')
    expect(svcArea.serviceType).toBe('Interior design and build')
    const showroomLoc = locationSchema({ city: 'Nagercoil', slug: 'nagercoil', isServiceArea: false, phone: '+91 93445 55508' } as never, `${SITE_URL}/locations/nagercoil`, site) as Record<string, any>
    expect(showroomLoc['@type']).toBe('LocalBusiness')
    expect(showroomLoc.image).toBe(`${SITE_URL}/og/jacob-og.jpg`)

    const lb = localBusinessSchema(
      {
        slug: 'nagercoil',
        name: 'Jacob Design Studio — Nagercoil Studio',
        address:
          '10/177K, Family Plaza, Colachel Main Road, Pambanvilai, Nagercoil, Kanyakumari, Tamil Nadu 629201',
        phones: ['+91 93445 55508'],
        hours: 'Mon–Sat: 9:30 AM – 7:00 PM',
        location: { city: 'Nagercoil', state: 'Tamil Nadu' },
        lat: 8.0846,
        lng: 77.2657,
      } as never,
      site,
    ) as Record<string, any>
    expect(lb['@type']).toBe('LocalBusiness')
    expect(lb.name).toBe('Jacob Design Studio — Nagercoil Studio')
    expect(lb.address.addressLocality).toBe('Nagercoil')
    expect(lb.telephone).toBe('+91 93445 55508')
    expect(lb.logo).toBe(`${SITE_URL}/logo/jacob-logo.png`)
    expect(lb.image).toBe(`${SITE_URL}/jds/photos/hero-showroom.jpg`)
    expect(lb.geo).toEqual({ '@type': 'GeoCoordinates', latitude: 8.0846, longitude: 77.2657 })
    expect(lb.openingHoursSpecification?.[0]).toMatchObject({ opens: '09:30', closes: '19:00' })
    expect(lb.parentOrganization['@id']).toBe(`${SITE_URL}/#organization`)
  })
})
