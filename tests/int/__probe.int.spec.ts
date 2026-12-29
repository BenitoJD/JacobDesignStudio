// @vitest-environment node
import { describe, expect, it } from 'vitest'
import * as data from '@/lib/data'
import { testPayload } from '../helpers/test-payload'
import { GET as llmsTxt } from '@/app/llms.txt/route'
import { GET as llmsFullTxt } from '@/app/llms-full.txt/route'
import sitemap from '@/app/sitemap'
import { SITE_URL } from '@/lib/seo'

describe('probe', () => {
  it('probes', async () => {
    const p = await testPayload()
    const pkgs = await data.getPackages()
    console.log('pkgs', pkgs.map((d) => ({ slug: d.slug, title: d.title, isActive: d.isActive, offerPrice: d.offerPrice })))
    const posts = await p.find({ collection: 'blog-posts', limit: 10, depth: 1 })
    console.log('posts', posts.docs.map((d: any) => ({ slug: d.slug, cat: d.category?.slug, faqs: d.faqs?.length, kt: d.keyTakeaways?.length })))
    const vids = await data.getVideos()
    console.log('vids', vids.map((d) => ({ slug: d.slug, url: d.videoUrl, poster: d.posterUrl, cat: d.category, insta: d.instagramUrl })))
    const show = await data.getShowroomBySlug('nagercoil')
    console.log('show', show?.address)
    console.log('redirects', await data.getRedirectFor('/packages'), await data.getRedirectFor('/jobs'))
    const detail = await data.getProjectBySlug('three-bhk-nagercoil')
    console.log('proj testimonial', (detail?.testimonial as any)?.slug)
    console.log('job', (await data.getJobBySlug('interior-designer'))?.employmentType)
    console.log('svcs', (await data.getServices()).map((s) => ({ slug: s.slug, icon: s.icon })))
    for (const q of ['wardrobe', 'kitchen', 'Kanyakumari', 'laminate']) {
      const res = await data.searchSite(q)
      console.log('search', q, {
        total: res.total,
        rates: res.rates.map((r) => r.label),
        products: res.products.map((x) => x.slug),
        posts: res.posts.map((x) => x.slug),
        services: res.services.map((x) => x.slug),
        projects: res.projects.map((x) => x.slug),
        locations: res.locations.map((x) => x.slug),
        pages: res.pages.map((x) => x.slug),
      })
    }
    const rooms = await data.getRooms()
    console.log('rooms', rooms.map((r) => r.slug))
    const kitchen = rooms.find((r) => r.slug === 'kitchen')!
    const types = await data.getTypesForRoom(kitchen.id)
    console.log('types kitchen', types.map((t) => t.slug))
    const model = await data.getProductBySlugs('kitchen', 'l-shape-kitchen', 'l-shape-modular-kitchen')
    console.log('model', model?.product.name, model?.siblings.length)
    console.log('missing', await data.getProductBySlugs('kitchen', 'l-shape-kitchen', 'missing-model'))
    const lt = await (await llmsTxt()).text()
    console.log('llms', lt.length, lt.slice(0, 40), lt.includes('L-Shape Kitchen'), lt.includes('## Offers & indicative rates'), lt.includes('## Key facts'))
    const ft = await (await llmsFullTxt()).text()
    console.log('full', ft.length, ft.includes('## Offers & indicative rates'), ft.includes('### Modular Kitchen'), ft.includes('- L-Shape Kitchen: ₹2,100 /Running ft'), ft.includes('Quick answer:'), ft.includes('https://wa.me/919344555508'))
    const urls = (await sitemap()).map((e) => e.url)
    console.log('sitemap count', urls.length)
    for (const path of ['/products/kitchen', '/products/kitchen/l-shape-kitchen', '/products/kitchen/l-shape-kitchen/l-shape-modular-kitchen', '/projects/three-bhk-nagercoil', '/blog/interior-design-cost-nagercoil-2026', '/testimonials/arun-three-bhk-nagercoil', '/locations', '/showrooms/nagercoil', '/videos', '/referrals', '/design-and-build', '/careers/interior-designer']) console.log('sitemap', path, urls.includes(`${SITE_URL}${path}`))
    console.log('loc subroutes', urls.filter((u) => /\/locations\/[^/]+/.test(u)).slice(0, 5), urls.filter((u) => /\/locations\/[^/]+/.test(u)).length)
    expect(true).toBe(true)
  })
})
