import 'dotenv/config'
import fs from 'fs/promises'
import os from 'os'
import path from 'path'
import { getPayload } from 'payload'
import config from '../payload.config'
import { renderSeedPhoto } from './refresh-media'
import { syncVideos } from './video-sync'
import * as D from './seed-data'

const ctx = { disableRevalidate: true }

async function main() {
  const payload = await getPayload({ config })
  console.log('🌱 Seeding Jacob Design Studio…')

  const mediaDir = path.join(os.tmpdir(), 'jds-seed-media')
  await fs.mkdir(mediaDir, { recursive: true })

  async function ensureMedia(slug: string, label: string, width: number, height: number, alt: string) {
    const filename = `${slug}.png`
    const existing = await payload.find({ collection: 'media', where: { filename: { equals: filename } }, limit: 1, depth: 0 })
    if (existing.docs[0]) return existing.docs[0]
    const { buffer, metadata } = await renderSeedPhoto(slug, width, height)
    const filePath = path.join(mediaDir, filename)
    await fs.writeFile(filePath, buffer)
    const data: Record<string, unknown> = { alt: metadata.alt || alt }
    if (metadata.credit) data.credit = metadata.credit
    if (metadata.sourceUrl) data.sourceUrl = metadata.sourceUrl
    if (metadata.license) data.license = metadata.license
    const doc = await payload.create({ collection: 'media', data: data as never, filePath, context: ctx })
    console.log(`   · media ${filename}`)
    return doc
  }

  /* ----------------------------- users ----------------------------- */
  const users = await payload.count({ collection: 'users' })
  if (users.totalDocs === 0) {
    const password = process.env.SEED_ADMIN_PASSWORD || 'JacobStudio@2026!'
    await payload.create({
      collection: 'users',
      data: { name: 'Jacob Studio Admin', email: 'admin@jacobdesignstudio.com', password, role: 'admin' },
    })
    console.log('   · admin user created: admin@jacobdesignstudio.com')
  }

  /* -------------------------- site settings ------------------------- */
  const heroMedia = await ensureMedia(
    'hero-home',
    'Jacob Design Studio living room',
    1600,
    900,
    'Warm, softly lit living room designed by Jacob Design Studio, Nagercoil',
  )
  await payload.updateGlobal({
    slug: 'site-settings',
    context: ctx,
    data: {
      brand: {
        siteName: 'Jacob Design Studio',
        tagline: 'Designing spaces that define your lifestyle.',
        defaultDescription:
          'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. From the first 3D Design Lookbook to handover, we design and build homes, modular kitchens, wardrobes, offices and commercial interiors across Kanyakumari district and Tirunelveli.',
        heroImage: heroMedia.id,
      },
      contact: {
        primaryPhone: '+91 93445 55508',
        primaryPhoneE164: '+919344555508',
        whatsappNumber: '919344555508',
        whatsappMessage: 'Hi Jacob Design Studio, I would like to discuss my interior project. Can you share a design consultation and quote?',
        email: 'info.jacobdesignstudio@gmail.com',
        addressLines: ['10/177K, Family Plaza', 'Colachel Main Road, Pambanvilai', 'Nagercoil, Kanyakumari, Tamil Nadu 629201'],
        mapsUrl: 'https://maps.google.com/?q=8.0846,77.2657',
        hours: 'Mon–Sat: 9:30 AM – 7:00 PM · Sunday: By appointment',
      },
      header: {
        tickerCities: [
          { city: 'Nagercoil · Kanyakumari · Tirunelveli' },
          { city: 'Interior Design & Build Studio' },
          { city: 'Mon–Sat · 9:30 AM – 7:00 PM' },
          { city: 'Design Lookbook · 3D Renders · Turnkey Interiors' },
        ],
      },
      socials: {
        instagram: 'https://www.instagram.com/jacobdesignstudio2021',
        youtube: 'https://www.youtube.com/@jacobdesignstudio2966',
      },
      trustStats: [
        { value: '5+', label: 'Years serving Nagercoil', note: 'Homes, offices and commercial spaces across Kanyakumari' },
        { value: '500+', label: 'Spaces designed & delivered', note: 'Kitchens, wardrobes, living rooms and full homes' },
        { value: '40', label: 'Working days to handover', note: 'Planned schedules from the day the lookbook is approved' },
        { value: '10', label: 'Year warranty on woodwork', note: 'On Premium and Luxe modular interiors' },
        { value: '3D', label: 'Design Lookbook for every project', note: 'See your rooms rendered before work begins' },
      ],
      seo: {
        defaultTitle: 'Jacob Design Studio | Interior Designers & Builders in Nagercoil',
        titleTemplate: '%s | Jacob Design Studio',
        defaultDescription:
          'Interior design and build studio in Nagercoil, Kanyakumari. Turnkey home interiors, modular kitchens, wardrobes, office and commercial interiors with a personalised 3D Design Lookbook. Packages from ₹1,499 per sq.ft.',
      },
    },
  })
  await payload.updateGlobal({
    slug: 'estimator-settings',
    context: ctx,
    data: {
      bhkOptions: [
        { label: '1 BHK (approx. 600 sq.ft)', factor: 0.6 },
        { label: '2 BHK (approx. 1,000 sq.ft)', factor: 1 },
        { label: '3 BHK (approx. 1,500 sq.ft)', factor: 1.5 },
        { label: '4 BHK / Villa (approx. 2,500 sq.ft)', factor: 2.5 },
      ],
      cityOptions: [
        { name: 'Nagercoil', factor: 1 },
        { name: 'Kanyakumari', factor: 1.04 },
        { name: 'Marthandam', factor: 1.03 },
        { name: 'Tirunelveli', factor: 1.06 },
      ],
      emi: { downPaymentPercent: 20, annualInterestRate: 12, tenureMonths: 36 },
      disclaimer:
        'Indicative turnkey interior estimate in ₹ per sq.ft of built-up area. Civil work, loose furniture, appliances, painting, GST and site-specific customisation are quoted separately. Final quote confirmed after site measurement and lookbook approval.',
      whatsappTemplate:
        'Hi Jacob Design Studio, I built an interior estimate: {tier} for {bhk} in {city}. Indicative total: {total}. Please confirm the quote.',
    },
  })
  await payload.updateGlobal({
    slug: 'lead-settings',
    context: ctx,
    data: {
      notificationEmails: ['info.jacobdesignstudio@gmail.com'],
      responseSlaMinutes: 5,
      businessHours: 'Mon–Sat · 9:30 AM – 7:00 PM',
      autoReplyText:
        'Thank you for reaching out to Jacob Design Studio. Our design team will review your requirement and call or WhatsApp you within 5 minutes during business hours (9:30 AM – 7 PM).',
    },
  })
  console.log('   · site settings, estimator settings & lead settings')

  /* ---------------------------- packages ---------------------------- */
  const existingPackages = await payload.count({ collection: 'packages' })
  if (existingPackages.totalDocs === 0) {
    for (const pkg of D.PACKAGES) {
      const hero = await ensureMedia(`package-${pkg.slug}`, pkg.title, 1400, 900, `${pkg.title} by Jacob Design Studio: ${pkg.tagline}`)
      const detail = await ensureMedia(`package-${pkg.slug}-detail`, `${pkg.title} · Detail`, 1400, 900, `${pkg.title} interiors — finishes and details`)
      await payload.create({
        collection: 'packages',
        context: ctx,
        data: {
          ...pkg,
          heroImage: hero.id,
          gallery: [hero.id, detail.id],
          isActive: true,
        } as never,
      })
      console.log(`   · package ${pkg.title}`)
    }
  }

  /* ------------------------ product catalog ------------------------- */
  const existingCats = await payload.count({ collection: 'product-categories' })
  const catIds: Record<string, number> = {}
  if (existingCats.totalDocs === 0) {
    for (const room of D.ROOMS) {
      const hero = await ensureMedia(`room-${room.slug}`, room.name, 1400, 900, `${room.name} interiors designed by Jacob Design Studio`)
      const doc = await payload.create({
        collection: 'product-categories',
        context: ctx,
        data: {
          name: room.name,
          slug: room.slug,
          tagline: room.tagline,
          description: room.description,
          heroImage: hero.id,
          sortOrder: room.sortOrder,
          isActive: true,
        },
      })
      catIds[room.slug] = doc.id
      console.log(`   · room ${room.name}`)
    }
    for (const [i, t] of D.TYPES.entries()) {
      const doc = await payload.create({
        collection: 'product-categories',
        context: ctx,
        data: {
          name: t.name,
          slug: t.slug,
          parent: catIds[t.room],
          tagline: t.tagline,
          sortOrder: i + 1,
          isActive: true,
        },
      })
      catIds[t.slug] = doc.id
    }
    console.log(`   · ${D.TYPES.length} product types`)

    for (const [i, p] of D.PRODUCTS.entries()) {
      const cover = await ensureMedia(`product-${p.slug}`, p.name, 1100, 1100, `${p.name} designed and built by Jacob Design Studio`)
      const alt = await ensureMedia(`product-${p.slug}-2`, `${p.name} · Detail`, 1100, 1100, `${p.name} — detail view of finishes and fittings`)
      await payload.create({
        collection: 'products',
        context: ctx,
        data: {
          name: p.name,
          slug: p.slug,
          category: catIds[p.type],
          shortDescription: p.shortDescription,
          description: p.description,
          gallery: [cover.id, alt.id],
          materials: p.materials,
          finishes: p.finishes,
          specs: p.specs,
          startingPrice: p.startingPrice ?? undefined,
          leadTimeDays: p.leadTimeDays,
          warranty: p.warranty,
          isFeatured: Boolean(p.isFeatured),
          sortOrder: i + 1,
          isActive: true,
        } as never,
      })
    }
    console.log(`   · ${D.PRODUCTS.length} products`)
  }

  /* ---------------------------- services ---------------------------- */
  const existingServices = await payload.count({ collection: 'services' })
  if (existingServices.totalDocs === 0) {
    for (const s of D.SERVICES) {
      const hero = await ensureMedia(`service-${s.slug}`, s.name, 1400, 900, `${s.name} by Jacob Design Studio, Nagercoil`)
      await payload.create({
        collection: 'services',
        context: ctx,
        data: {
          name: s.name,
          slug: s.slug,
          tagline: s.tagline,
          icon: s.icon,
          description: s.description,
          heroImage: hero.id,
          features: s.features,
          sortOrder: s.sortOrder,
          isActive: true,
        },
      })
    }
    console.log(`   · ${D.SERVICES.length} services`)
  }

  /* ---------------------- locations & studio ------------------------ */
  const existingLocations = await payload.count({ collection: 'locations' })
  const locationIds: Record<string, number> = {}
  if (existingLocations.totalDocs === 0) {
    for (const loc of D.LOCATIONS) {
      const hero = await ensureMedia(`location-${loc.slug}`, loc.city, 1400, 900, `Interior design and build in ${loc.city} by Jacob Design Studio`)
      const doc = await payload.create({
        collection: 'locations',
        context: ctx,
        data: {
          city: loc.city,
          slug: loc.slug,
          state: loc.state,
          tagline: loc.tagline,
          heroImage: hero.id,
          intro: loc.intro,
          description: loc.description,
          whyChooseUs: loc.whyChooseUs,
          areasServed: loc.areasServed,
          sortOrder: loc.sortOrder,
          isServiceArea: loc.isServiceArea,
          isActive: true,
        },
      })
      locationIds[loc.slug] = doc.id
    }
    const cover = await ensureMedia('showroom-nagercoil', 'Jacob Design Studio — Nagercoil', 1400, 900, 'Jacob Design Studio showroom and design studio in Nagercoil')
    const g2 = await ensureMedia('showroom-nagercoil-2', 'Material library · Finishes', 1400, 900, 'Material and finish samples at the Jacob Design Studio studio')
    await payload.create({
      collection: 'showrooms',
      context: ctx,
      data: {
        ...D.SHOWROOM,
        location: locationIds['nagercoil'],
        coverImage: cover.id,
        gallery: [cover.id, g2.id],
        isActive: true,
      } as never,
    })
    console.log('   · Nagercoil design studio (single studio)')
  }

  /* -------------------------- testimonials -------------------------- */
  const existingTestimonials = await payload.count({ collection: 'testimonials' })
  const testimonialIds: Record<string, number> = {}
  if (existingTestimonials.totalDocs === 0) {
    for (const item of D.TESTIMONIALS) {
      const { portraitKey, ...t } = item
      const portrait = portraitKey
        ? await ensureMedia(
            `review-portrait-${portraitKey}`,
            `${t.authorName} portrait`,
            900,
            900,
            `Portrait of ${t.authorName} for seeded sample client review`,
          )
        : null
      const doc = await payload.create({
        collection: 'testimonials',
        context: ctx,
        data: {
          ...t,
          ...(portrait ? { photo: portrait.id } : {}),
          isApproved: true,
          isFeatured: Boolean(t.isFeatured),
          verified: false,
        } as never,
      })
      testimonialIds[t.slug] = doc.id
    }
    console.log(`   · ${D.TESTIMONIALS.length} testimonials (sample content)`)

    /* ---------------------------- projects --------------------------- */
    const packages = await payload.find({ collection: 'packages', limit: 10, depth: 0 })
    const pkgBySlug: Record<string, number> = {}
    packages.docs.forEach((p) => (pkgBySlug[p.slug] = p.id))
    const packageByProject: Record<string, string> = {
      'three-bhk-nagercoil': 'premium-interiors',
      'kitchen-makeover-kanyakumari': 'essential-interiors',
      'tech-office-trivandrum': 'premium-interiors',
      'luxe-villa-lookbook-nagercoil': 'luxe-interiors',
    }
    const testimonialByProject: Record<string, string> = {
      'three-bhk-nagercoil': 'arun-three-bhk-nagercoil',
      'kitchen-makeover-kanyakumari': 'priya-kitchen-kanyakumari',
      'tech-office-trivandrum': 'fathima-office-trivandrum',
      'luxe-villa-lookbook-nagercoil': 'beno-villa-nagercoil',
    }
    const projectGalleryCopy: Record<string, [string, string]> = {
      'three-bhk-nagercoil': [
        'Living room with the fluted TV wall and profile lighting',
        'Parallel kitchen with tall pantry and quartz countertop',
      ],
      'kitchen-makeover-kanyakumari': [
        'Acrylic L-shape kitchen after the makeover',
        'Tall pantry unit with pull-outs and under-cabinet lighting',
      ],
      'tech-office-trivandrum': [
        'Open workstation zone with acoustic panelling',
        'Glass-walled cabin and reception lounge',
      ],
      'luxe-villa-lookbook-nagercoil': [
        'Walk-in wardrobe with glass-front units and dresser lighting',
        'Italian modular kitchen with handle-less shutters',
      ],
    }
    for (const p of D.PROJECTS) {
      const [g1Caption, g2Caption] = projectGalleryCopy[p.slug] ?? [
        `${p.title}: finished interiors`,
        `${p.title}: detail view`,
      ]
      const hero = await ensureMedia(`project-${p.slug}`, p.title, 1400, 1050, `${p.title}: interior designed and built by Jacob Design Studio in ${p.city}`)
      const before = await ensureMedia(`project-${p.slug}-before`, `${p.title} · Before`, 1400, 1050, `${p.title} — before the makeover`)
      const g1 = await ensureMedia(`project-${p.slug}-gallery-1`, `${p.city} · Gallery`, 1200, 900, g1Caption)
      const g2 = await ensureMedia(`project-${p.slug}-gallery-2`, `${p.city} · Detail`, 1200, 900, g2Caption)
      const doc = await payload.create({
        collection: 'projects',
        context: ctx,
        data: {
          title: p.title,
          slug: p.slug,
          client: p.client,
          city: p.city,
          propertyType: p.propertyType,
          bhk: p.bhk,
          areaSqft: p.areaSqft,
          style: p.style,
          budgetBand: p.budgetBand,
          startDate: p.startDate,
          handoverDate: p.handoverDate,
          scope: p.scope,
          challenge: p.challenge,
          approach: p.approach,
          outcome: p.outcome,
          materials: p.materials,
          heroImage: hero.id,
          beforeImage: before.id,
          afterImage: hero.id,
          gallery: [
            { image: g1.id, caption: g1Caption, room: 'Living Room' },
            { image: g2.id, caption: g2Caption, room: 'Kitchen' },
          ],
          packageUsed: pkgBySlug[packageByProject[p.slug] ?? 'premium-interiors'],
          testimonial: testimonialIds[testimonialByProject[p.slug] ?? ''],
          isFeatured: p.isFeatured,
          isActive: true,
        } as never,
      })
      const tId = testimonialIds[testimonialByProject[p.slug] ?? '']
      if (tId) {
        await payload.update({ collection: 'testimonials', id: tId, context: ctx, data: { project: doc.id } }).catch(() => undefined)
      }
    }
    console.log(`   · ${D.PROJECTS.length} projects (sample content)`)
  }

  /* -------------------------- gallery albums ------------------------ */
  const existingAlbums = await payload.count({ collection: 'gallery-albums' })
  if (existingAlbums.totalDocs === 0) {
    for (const [ai, album] of D.GALLERY_ALBUMS.entries()) {
      const images: { image: number; caption: string; room: string; style: string; city: string }[] = []
      for (const [ii, item] of album.items.entries()) {
        const m = await ensureMedia(`gallery-${album.slug}-${ii + 1}`, item.room, 1200, 1500, item.caption)
        images.push({ image: m.id, caption: item.caption, room: item.room, style: item.style, city: item.city })
      }
      await payload.create({
        collection: 'gallery-albums',
        context: ctx,
        data: {
          title: album.title,
          slug: album.slug,
          albumType: album.albumType,
          description: album.description,
          cover: images[0]?.image,
          images,
          sortOrder: ai + 1,
          isActive: true,
        } as never,
      })
    }
    console.log(`   · ${D.GALLERY_ALBUMS.length} gallery albums`)
  }

  /* ------------------------------ videos ---------------------------- */
  const videoResult = await syncVideos(payload)
  console.log(
    `   · ${videoResult.total} videos synced (${videoResult.created} created, ${videoResult.updated} updated, ${videoResult.deleted} removed)`,
  )

  /* ------------------------------- FAQs ----------------------------- */
  const existingFaqs = await payload.count({ collection: 'faqs' })
  if (existingFaqs.totalDocs === 0) {
    for (const f of D.FAQS) {
      await payload.create({ collection: 'faqs', context: ctx, data: { ...f, isActive: true } as never })
    }
    console.log(`   · ${D.FAQS.length} FAQs`)
  }

  /* ------------------------------- blog ----------------------------- */
  const existingPosts = await payload.count({ collection: 'blog-posts' })
  if (existingPosts.totalDocs === 0) {
    const author = await payload.create({
      collection: 'authors',
      context: ctx,
      data: D.AUTHOR,
    })
    const catIdsBlog: Record<string, number> = {}
    for (const c of D.BLOG_CATEGORIES) {
      const doc = await payload.create({ collection: 'blog-categories', context: ctx, data: c })
      catIdsBlog[c.slug] = doc.id
    }
    const faqDocs = await payload.find({ collection: 'faqs', limit: 50, depth: 0 })
    for (const [i, post] of D.BLOG_POSTS.entries()) {
      const hero = await ensureMedia(`blog-${post.slug}`, post.title.length > 38 ? post.title.slice(0, 36) + '…' : post.title, 1400, 900, post.title)
      const linkedFaqs = (post.faqQuestions || [])
        .map((q) => faqDocs.docs.find((f) => f.question === q)?.id)
        .filter((id): id is number => Boolean(id))
      await payload.create({
        collection: 'blog-posts',
        context: ctx,
        data: {
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          quickAnswer: post.quickAnswer,
          keyTakeaways: post.keyTakeaways,
          faqs: linkedFaqs,
          author: author.id,
          category: catIdsBlog[post.category],
          heroImage: hero.id,
          content: post.content,
          publishedAt: new Date(Date.now() - i * 7 * 24 * 60 * 60 * 1000).toISOString(),
          readTimeMinutes: post.readTimeMinutes,
          isFeatured: post.isFeatured,
          _status: 'published',
        } as never,
      })
    }
    console.log(`   · ${D.BLOG_POSTS.length} blog posts, ${D.BLOG_CATEGORIES.length} categories`)
  }

  /* ------------------------------- jobs ----------------------------- */
  const existingJobs = await payload.count({ collection: 'jobs' })
  if (existingJobs.totalDocs === 0) {
    for (const j of D.JOBS) {
      await payload.create({
        collection: 'jobs',
        context: ctx,
        data: { ...j, isActive: true, postedAt: new Date().toISOString() } as never,
      })
    }
    console.log(`   · ${D.JOBS.length} jobs`)
  }

  /* ------------------------------ pages ----------------------------- */
  const existingPages = await payload.count({ collection: 'pages' })
  if (existingPages.totalDocs === 0) {
    for (const p of D.PAGES) {
      const hero = await ensureMedia(`page-${p.slug}`, p.heroHeading.length > 34 ? p.heroHeading.slice(0, 32) + '…' : p.heroHeading, 1600, 800, p.title)
      await payload.create({
        collection: 'pages',
        context: ctx,
        data: { ...p, heroImage: hero.id, isActive: true, _status: 'published' } as never,
      })
    }
    console.log(`   · ${D.PAGES.length} pages`)
  }

  /* ---------------------------- redirects --------------------------- */
  const existingRedirects = await payload.count({ collection: 'redirects' })
  if (existingRedirects.totalDocs === 0) {
    for (const r of D.REDIRECTS) {
      await payload.create({ collection: 'redirects', context: ctx, data: { ...r, isActive: true } as never })
    }
    console.log(`   · ${D.REDIRECTS.length} redirects`)
  }

  /* ------------------------ home page blocks ------------------------ */
  console.log('   · tip: run `npm run seed:home` to apply the editable homepage layout')

  console.log('✅ Seed complete.')
  process.exit(0)
}

main().catch((err) => {
  console.error('❌ Seed failed', err)
  process.exit(1)
})
