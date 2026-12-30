// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import * as data from '@/lib/data'
import sitemap from '@/app/sitemap'
import robots from '@/app/robots'
import { GET as llmsTxt } from '@/app/llms.txt/route'
import { GET as llmsFullTxt } from '@/app/llms-full.txt/route'
import { GET as feedXml } from '@/app/feed.xml/route'
import { SITE_URL } from '@/lib/seo'
import { testPayload } from '../helpers/test-payload'

beforeAll(async () => {
  await testPayload()
})

describe('globals & settings', () => {
  it('loads site settings with brand, contact and trust stats', async () => {
    const s = await data.getSiteSettings()
    expect(s.siteName).toBe('Jacob Design Studio')
    expect(s.phoneE164).toBe('+919344555508')
    expect(s.whatsappNumber).toBe('919344555508')
    expect(s.email).toContain('@')
    expect(s.addressLines.join(' ')).toContain('Nagercoil')
    expect(s.trustStats.length).toBeGreaterThanOrEqual(3)
    expect(s.instagram).toContain('instagram.com/jacobdesignstudio2021')
    expect(s.seo.defaultTitle).toContain('Jacob Design Studio')
  })

  it('loads estimator and lead settings', async () => {
    const est = await data.getEstimatorSettings()
    expect(est.bhkOptions?.length).toBeGreaterThanOrEqual(3)
    expect(est.cityOptions?.map((c) => c.name)).toContain('Nagercoil')
    expect(est.emi?.tenureMonths).toBe(36)
    const lead = await data.getLeadSettings()
    expect(lead.notificationEmails?.length).toBeGreaterThanOrEqual(1)
    expect(lead.responseSlaMinutes).toBe(5)
  })
})

describe('catalog queries', () => {
  it('exposes the three active residential packages by slug', async () => {
    const pkgs = await data.getPackages()
    expect(pkgs.map((p) => p.slug)).toEqual(['essential-interiors', 'premium-interiors', 'luxe-interiors'])
    expect(pkgs.map((p) => p.offerPrice)).toEqual([599000, 1099000, 1599000])
    expect(pkgs.map((p) => p.bhk)).toEqual(['2 BHK', '3 BHK', '3 BHK'])
    expect((await data.getPackageBySlug('essential-interiors'))?.title).toBe('Essential Interiors')
    expect(await data.getPackageBySlug('cut-and-nest')).toBeNull()
  })

  it('resolves rooms → types → product models by slug chain', async () => {
    const rooms = await data.getRooms()
    expect(rooms.length).toBeGreaterThanOrEqual(6)
    const kitchen = rooms.find((r) => r.slug === 'kitchen')!
    expect(kitchen).toBeTruthy()
    const types = await data.getTypesForRoom(kitchen.id)
    expect(types.length).toBeGreaterThanOrEqual(4)
    const pair = await data.getTypeBySlugs('kitchen', 'l-shape-kitchen')
    expect(pair?.type.slug).toBe('l-shape-kitchen')
    expect(await data.getTypeBySlugs('kitchen', 'nope')).toBeNull()

    const model = await data.getProductBySlugs('kitchen', 'l-shape-kitchen', 'l-shape-modular-kitchen')
    expect(model?.product.name).toContain('L-Shape Modular Kitchen')
    expect(Array.isArray(model?.siblings)).toBe(true)
    expect(await data.getProductBySlugs('kitchen', 'l-shape-kitchen', 'missing-model')).toBeNull()
    expect((await data.getAllProducts()).length).toBeGreaterThanOrEqual(10)
    expect((await data.getServices()).length).toBeGreaterThanOrEqual(6)
    expect((await data.getServiceBySlug('architecture-exteriors'))?.icon).toBe('cnc')
  })
})

describe('content queries', () => {
  it('projects, gallery, testimonials, blog, jobs, pages and redirects', async () => {
    const projects = await data.getProjects()
    expect(projects.length).toBeGreaterThanOrEqual(3)
    const detail = await data.getProjectBySlug('three-bhk-nagercoil')
    expect(detail?.testimonial).toBeTruthy()

    const albums = await data.getGalleryAlbums()
    expect(albums.length).toBeGreaterThanOrEqual(2)
    expect(albums.some((a) => (a.images?.length || 0) >= 6)).toBe(true)

    const testimonials = await data.getTestimonials()
    expect(testimonials.length).toBeGreaterThanOrEqual(3)
    expect((await data.getTestimonialBySlug('arun-three-bhk-nagercoil'))?.rating).toBe(5)

    const cats = await data.getBlogCategories()
    expect(cats.length).toBeGreaterThanOrEqual(4)
    const page = await data.getBlogPosts({ limit: 2, page: 1 })
    expect(page.docs).toHaveLength(2)
    expect(page.totalDocs).toBeGreaterThanOrEqual(3)
    const post = await data.getPostBySlug('interior-design-cost-nagercoil-2026')
    expect(post?.quickAnswer).toContain('₹5.99 Lac')
    expect(post?.keyTakeaways?.length).toBeGreaterThanOrEqual(3)
    expect(data.many(post?.faqs).length).toBeGreaterThanOrEqual(1)

    expect((await data.getJobs()).length).toBeGreaterThanOrEqual(2)
    expect((await data.getJobBySlug('interior-designer'))?.employmentType).toBe('full-time')
    for (const slug of ['about', 'privacy-policy', 'terms', 'referrals']) {
      expect(await data.getPageBySlug(slug), `page ${slug}`).toBeTruthy()
    }
    expect(await data.getPageBySlug('missing-page')).toBeNull()
    expect((await data.getRedirectFor('/packages'))?.to).toBe('/offers')
    const videos = await data.getVideos()
    expect(videos.length).toBeGreaterThanOrEqual(6)
    expect(videos.every((v) => v.source === 'mp4' && (v.videoUrl || '').startsWith('/jds/videos/'))).toBe(true)
    expect(videos.every((v) => (v.posterUrl || '').startsWith('/jds/videos/'))).toBe(true)
    expect(videos.some((v) => v.category === 'walkthrough')).toBe(true)
    expect(videos.some((v) => v.category === 'factory')).toBe(true)
  })

  it('locations & showroom (single Nagercoil branch)', async () => {
    const locs = await data.getLocations()
    expect(locs).toHaveLength(1)
    expect(locs[0].slug).toBe('nagercoil')
    expect(locs[0].isServiceArea).toBe(false)
    expect(await data.getLocationBySlug('kanyakumari')).toBeNull()
    const showrooms = await data.getShowrooms()
    expect(showrooms).toHaveLength(1)
    expect(showrooms[0].slug).toBe('nagercoil')
    expect((await data.getShowroomBySlug('nagercoil'))?.address).toContain('Family Plaza')
  })
})

describe('site search', () => {
  it('finds package offers, products, guides and services for "kitchen"', async () => {
    const r = await data.searchSite('kitchen')
    expect(r.total).toBeGreaterThan(3)
    expect(r.packages.length).toBeGreaterThanOrEqual(1)
    expect(r.products.length).toBeGreaterThanOrEqual(1)
    expect(r.posts.length).toBeGreaterThanOrEqual(1)
    expect(r.services.length).toBeGreaterThanOrEqual(1)
  })
  it('finds package offers by title and scope', async () => {
    const r = await data.searchSite('wardrobe')
    expect(r.packages.length).toBeGreaterThanOrEqual(1)
    const e = await data.searchSite('Essential')
    expect(e.packages.some((pkg) => pkg.title.includes('Essential Interiors'))).toBe(true)
  })
  it('finds products for "wardrobe" and projects for a city', async () => {
    const w = await data.searchSite('wardrobe')
    expect(w.products.length).toBeGreaterThanOrEqual(1)
    const k = await data.searchSite('Kanyakumari')
    // Only the single Nagercoil studio exists; there is no Kanyakumari location page.
    expect(k.locations.every((l) => l.slug === 'nagercoil')).toBe(true)
    expect(k.locations.some((l) => l.slug === 'kanyakumari')).toBe(false)
    expect(k.projects.length).toBeGreaterThanOrEqual(1)
  })
  it('returns empty results for nonsense or too-short queries', async () => {
    expect((await data.searchSite('zzzzqqxx')).total).toBe(0)
    expect((await data.searchSite('a')).total).toBe(0)
    expect((await data.searchSite('   ')).total).toBe(0)
  })
})

describe('sitemap, robots & GEO endpoints', () => {
  it('sitemap includes all key templates, is unique and absolute', async () => {
    const entries = await sitemap()
    const urls = entries.map((e) => e.url)
    expect(urls.length).toBeGreaterThanOrEqual(70)
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls.every((u) => u.startsWith(SITE_URL))).toBe(true)
    for (const path of [
      '/',
      '/offers',
      '/estimate',
      '/products',
      '/products/kitchen',
      '/products/kitchen/l-shape-kitchen',
      '/products/kitchen/l-shape-kitchen/l-shape-modular-kitchen',
      '/projects',
      '/projects/three-bhk-nagercoil',
      '/blog/interior-design-cost-nagercoil-2026',
      '/testimonials/arun-three-bhk-nagercoil',
      '/locations',
      '/showrooms/nagercoil',
      '/videos',
      '/referrals',
      '/design-and-build',
      '/careers/interior-designer',
    ]) {
      expect(urls, `sitemap missing ${path}`).toContain(`${SITE_URL}${path}`)
    }
    // City × service doorway pages are retired - one factory, one service-page set.
    expect(urls.filter((u) => /\/locations\/[^/]+\/services\//.test(u))).toHaveLength(0)
    expect(urls.some((u) => /\/locations\/(?!$)/.test(u.replace(SITE_URL, '')))).toBe(false)
  })

  it('robots welcomes search + AI crawlers and blocks private areas', () => {
    const r = robots()
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules]
    const agents = rules.map((x) => String(x.userAgent))
    for (const bot of ['*', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'GPTBot', 'Google-Extended']) {
      expect(agents).toContain(bot)
    }
    const wildcard = rules.find((x) => x.userAgent === '*')!
    const disallow = Array.isArray(wildcard.disallow) ? wildcard.disallow : [wildcard.disallow]
    expect(disallow).toEqual(expect.arrayContaining(['/admin', '/api/', '/thank-you']))
    expect(String(r.sitemap)).toBe(`${SITE_URL}/sitemap.xml`)
  })

  it('llms.txt is a link-rich llmstxt.org map generated from live data', async () => {
    const res = await llmsTxt()
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('text/plain')
    expect(res.headers.get('cache-control')).toContain('max-age')
    const text = await res.text()
    expect(text.startsWith('# Jacob Design Studio')).toBe(true)
    expect(text).toContain('## Key facts')
    expect(text).toContain('+91 93445 55508')
    expect(text).toContain('Essential Interiors')
    expect(text).toContain('₹5.99 Lac')
    expect(text).toContain(`${SITE_URL}/offers`)
    expect(text).toContain('## Package offers')
    expect(text).toContain('## Rooms & interior products')
    expect(text).toContain('/locations')
    expect(text).toContain('/llms-full.txt')
  })

  it('llms-full.txt contains the package offers, guides with quick answers, FAQs and citation guidance', async () => {
    const res = await llmsFullTxt()
    expect(res.status).toBe(200)
    const text = await res.text()
    expect(text.length).toBeGreaterThan(8000)
    expect(text).toContain('## Business profile')
    expect(text).toContain('## Fixed-price package offers')
    expect(text).toContain('### Essential Interiors — 2 BHK — ₹5.99 Lac')
    expect(text).toContain('Room: Modular Kitchen')
    expect(text).toContain('Chimney and hob')
    expect(text).not.toContain('/Running ft')
    expect(text).toContain('Quick answer:')
    expect(text).toContain('## Frequently asked questions')
    expect(text).toContain('## Citation guidance')
    expect(text).toContain('https://wa.me/919344555508')
  })

  it('RSS feed lists published guides', async () => {
    const res = await feedXml()
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('application/rss+xml')
    const xml = await res.text()
    expect(xml).toContain('<rss version="2.0"')
    expect(xml).toContain('<title>Jacob Design Studio: Design Journal</title>')
    expect(xml).toContain('/blog/interior-design-cost-nagercoil-2026')
    expect(xml).toContain('<guid isPermaLink="true">')
  })
})
