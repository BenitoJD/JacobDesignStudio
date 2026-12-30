import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'
import * as D from './seed-data'

const ctx = { disableRevalidate: true }

/**
 * Idempotently syncs the fixed-price package offer content (packages, package mentions in FAQs,
 * blog guides, product metadata, locations and site SEO defaults) into an existing database.
 * Used for production content updates; fresh installs get the same content from `npm run seed`.
 *
 *   npm run sync:offers
 */
async function main() {
  const payload = await getPayload({ config })
  console.log('🔄 Syncing fixed-price package offer content…')

  /* ---------------------------- packages ---------------------------- */
  for (const pkg of D.PACKAGES) {
    const existing = await payload.find({
      collection: 'packages',
      where: { slug: { equals: pkg.slug } },
      limit: 1,
      depth: 0,
    })
    if (!existing.docs[0]) {
      console.log(`   ! package ${pkg.slug} not found (run seed on a fresh database)`)
      continue
    }
    await payload.update({
      collection: 'packages',
      id: existing.docs[0].id,
      context: ctx,
      data: {
        title: pkg.title,
        eyebrow: pkg.eyebrow,
        bhk: pkg.bhk,
        badge: pkg.badge,
        people: pkg.people,
        tagline: pkg.tagline,
        description: pkg.description,
        originalPrice: pkg.originalPrice,
        offerPrice: pkg.offerPrice,
        sortOrder: pkg.sortOrder,
        isFeatured: pkg.isFeatured,
        highlights: pkg.highlights,
        customisationNote: pkg.customisationNote,
        footnotes: pkg.footnotes,
        rooms: pkg.rooms,
        isActive: true,
      } as never,
    })
    console.log(`   · package ${pkg.title} (${pkg.bhk}) updated`)
  }

  /* ---------------------------- products ---------------------------- */
  for (const product of D.PRODUCTS) {
    const existing = await payload.find({
      collection: 'products',
      where: { slug: { equals: product.slug } },
      limit: 1,
      depth: 0,
    })
    if (!existing.docs[0]) continue
    await payload.update({
      collection: 'products',
      id: existing.docs[0].id,
      context: ctx,
      data: {
        startingPrice: product.startingPrice,
        specs: product.specs,
      } as never,
    })
  }
  console.log(`   · ${D.PRODUCTS.length} product records synced`)

  /* ------------------------------ FAQs ------------------------------ */
  for (const faq of D.FAQS) {
    const existing = await payload.find({
      collection: 'faqs',
      where: { question: { equals: faq.question } },
      limit: 1,
      depth: 0,
    })
    if (!existing.docs[0]) continue
    await payload.update({
      collection: 'faqs',
      id: existing.docs[0].id,
      context: ctx,
      data: {
        answer: faq.answer,
        category: faq.category,
        sortOrder: faq.sortOrder,
        isActive: true,
      } as never,
    })
  }
  console.log(`   · ${D.FAQS.length} FAQs synced`)

  /* ---------------------------- locations --------------------------- */
  for (const loc of D.LOCATIONS) {
    const existing = await payload.find({
      collection: 'locations',
      where: { slug: { equals: loc.slug } },
      limit: 1,
      depth: 0,
    })
    if (!existing.docs[0]) continue
    await payload.update({
      collection: 'locations',
      id: existing.docs[0].id,
      context: ctx,
      data: {
        tagline: loc.tagline,
        intro: loc.intro,
        description: loc.description,
        whyChooseUs: loc.whyChooseUs,
        areasServed: loc.areasServed,
      } as never,
    })
  }
  console.log('   · Nagercoil studio location synced')

  /* ------------------------------ pages ----------------------------- */
  for (const page of D.PAGES) {
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: page.slug } },
      limit: 1,
      depth: 0,
    })
    if (!existing.docs[0]) continue
    await payload.update({
      collection: 'pages',
      id: existing.docs[0].id,
      context: ctx,
      data: {
        title: page.title,
        eyebrow: page.eyebrow,
        heroHeading: page.heroHeading,
        heroSubheading: page.heroSubheading,
        content: page.content,
        _status: 'published',
      } as never,
    })
  }
  console.log(`   · ${D.PAGES.length} CMS pages synced`)

  /* ---------------------------- blog posts -------------------------- */
  const faqDocs = await payload.find({ collection: 'faqs', limit: 100, depth: 0 })
  for (const post of D.BLOG_POSTS) {
    const existing = await payload.find({
      collection: 'blog-posts',
      where: { slug: { equals: post.slug } },
      limit: 1,
      depth: 0,
    })
    if (!existing.docs[0]) continue
    const linkedFaqs = (post.faqQuestions || [])
      .map((q) => faqDocs.docs.find((f) => f.question === q)?.id)
      .filter((id): id is number => Boolean(id))
    await payload.update({
      collection: 'blog-posts',
      id: existing.docs[0].id,
      context: ctx,
      data: {
        title: post.title,
        excerpt: post.excerpt,
        quickAnswer: post.quickAnswer,
        keyTakeaways: post.keyTakeaways,
        faqs: linkedFaqs,
        content: post.content,
        readTimeMinutes: post.readTimeMinutes,
        isFeatured: post.isFeatured,
        _status: 'published',
      } as never,
    })
    console.log(`   · blog post ${post.slug} updated`)
  }

  /* ---------------- refresh older posts that quote old rates ---------- */
  const legacyReplacements: [string, string][] = [
    [
      'Turnkey packages start from ₹1,499/sq.ft for Essential Interiors, ₹2,499/sq.ft for Premium Interiors and ₹4,999/sq.ft for Luxe Interiors — indicative starting rates per sq.ft of built-up area, GST extra, with the final quote confirmed only after site measurement and lookbook approval.',
      'Fixed-price package offers are Essential Interiors for a 2 BHK at ₹5.99 Lac* (regular ₹8.49 Lac), Premium Interiors for a 3 BHK at ₹10.99 Lac* (regular ₹15.49 Lac) and Luxe Interiors for a 3 BHK with furnishing and beautification at ₹15.99 Lac* (regular ₹22.99 Lac) — GST extra, with the final scope confirmed only after site measurement and Design Lookbook approval.',
    ],
    ['₹1,499/sq.ft', '₹5.99 Lac*'],
    ['₹2,499/sq.ft', '₹10.99 Lac*'],
    ['₹4,999/sq.ft', '₹15.99 Lac*'],
    ['₹1,499 per sq.ft', '₹5.99 Lac*'],
    ['₹2,499 per sq.ft', '₹10.99 Lac*'],
    ['₹4,999 per sq.ft', '₹15.99 Lac*'],
    ['₹1,999/sq.ft', '₹2.49 Lac*'],
    ['₹1,999 per sq.ft', '₹2.49 Lac*'],
    ['indicative starting rates per sq.ft of built-up area', 'fixed package offers for the listed scope'],
    ['indicative starting rate per sq.ft of built-up area', 'fixed package offer for the listed scope'],
  ]
  const rewrite = (value: unknown): unknown => {
    if (typeof value === 'string') {
      let out = value
      for (const [from, to] of legacyReplacements) out = out.split(from).join(to)
      return out
    }
    if (Array.isArray(value)) return value.map(rewrite)
    if (value && typeof value === 'object') {
      const record = value as Record<string, unknown>
      const next: Record<string, unknown> = {}
      for (const [key, child] of Object.entries(record)) next[key] = rewrite(child)
      return next
    }
    return value
  }
  const allPosts = await payload.find({ collection: 'blog-posts', limit: 200, depth: 0, pagination: false })
  let refreshed = 0
  for (const doc of allPosts.docs) {
    const before = JSON.stringify({
      title: doc.title,
      excerpt: doc.excerpt,
      quickAnswer: doc.quickAnswer,
      keyTakeaways: doc.keyTakeaways,
      content: doc.content,
    })
    if (!/1,499|2,499|4,999|1,999|sq\.ft/.test(before)) continue
    const after = rewrite({ title: doc.title, excerpt: doc.excerpt, quickAnswer: doc.quickAnswer, keyTakeaways: doc.keyTakeaways, content: doc.content }) as {
      title: string
      excerpt: string
      quickAnswer: string
      keyTakeaways: string[]
      content: unknown
    }
    await payload.update({
      collection: 'blog-posts',
      id: doc.id,
      context: ctx,
      data: {
        title: after.title,
        excerpt: after.excerpt,
        quickAnswer: after.quickAnswer,
        keyTakeaways: after.keyTakeaways,
        content: after.content,
        _status: doc._status || 'published',
      } as never,
    })
    refreshed++
    console.log(`   · refreshed pricing mentions in ${doc.slug}`)
  }
  if (!refreshed) console.log('   · no older posts quoted legacy rates')

  /* ---------------------------- site settings ----------------------- */
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  await payload.updateGlobal({
    slug: 'site-settings',
    context: ctx,
    data: {
      seo: {
        ...settings.seo,
        defaultDescription:
          'Interior design and build studio in Nagercoil, Kanyakumari. Turnkey home interiors, modular kitchens, wardrobes, office and commercial interiors with a personalised 3D Design Lookbook. Fixed-price package offers from ₹5.99 Lac*.',
      },
    },
  })
  console.log('   · site settings SEO description synced')

  console.log('✅ Package offer content sync complete. Run `npm run seed:home` to refresh homepage blocks.')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
