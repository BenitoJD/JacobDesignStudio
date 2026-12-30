/**
 * Renders seeded media from real photographs in public/jds/photos and public/jds/reviews.
 *
 *   npx tsx src/scripts/refresh-media.ts
 *
 * Every photo is a real photograph: Jacob Design Studio's own project photographs and
 * licensed Pexels / stock photographs (credits recorded in the manifest files).
 */
import 'dotenv/config'
import { existsSync, readFileSync } from 'fs'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from '../payload.config'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(dirname, '../..')
const srcDir = path.join(root, 'public/jds')
const photoDir = path.join(srcDir, 'photos')
const reviewDir = path.join(srcDir, 'reviews')
const mediaDir = path.join(root, 'media')
const ogPath = path.join(root, 'public/og/jacob-og.jpg')

type PhotoInfo = {
  file: string
  sourcePage?: string
  directUrl?: string
  photographer?: string
  license?: string
  subject?: string
}

let photoIndex = new Map<string, PhotoInfo>()

function loadPhotoIndex() {
  photoIndex = new Map()
  for (const manifestPath of [path.join(photoDir, 'manifest.json'), path.join(reviewDir, 'manifest.json')]) {
    if (!existsSync(manifestPath)) continue
    try {
      const parsed = JSON.parse(readFileSync(manifestPath, 'utf8')) as {
        photos?: PhotoInfo[]
        portraits?: (PhotoInfo & { file: string })[]
        people?: (PhotoInfo & { file: string })[]
      }
      const base = manifestPath.includes(`${path.sep}reviews${path.sep}`) ? 'reviews' : 'photos'
      for (const entry of [...(parsed.photos || []), ...(parsed.portraits || []), ...(parsed.people || [])]) {
        if (!entry?.file) continue
        photoIndex.set(`${base}/${path.basename(entry.file)}`, entry)
      }
    } catch (err) {
      console.warn('Could not read photo manifest', manifestPath, err)
    }
  }
}

const FALLBACKS = [
  'hero-living.jpg',
  'jacob-kitchen.jpg',
  'jacob-bedroom.jpg',
  'jacob-wardrobe.jpg',
  'jacob-living-room.jpg',
  'jacob-dining.jpg',
  'hero-office.jpg',
  'hero-showroom.jpg',
  'jacob-bathroom.jpg',
  'jacob-cafe.jpg',
]

const KEY_MAP: Record<string, string> = {
  'hero-home': 'hero-living.jpg',

  // Rooms
  'room-kitchen': 'jacob-kitchen.jpg',
  'room-bedroom': 'jacob-bedroom.jpg',
  'room-living-room': 'hero-living.jpg',
  'room-dining-room': 'jacob-dining.jpg',
  'room-decorative-units': 'fluted-feature-panel-1.jpg',
  'room-kids-room': 'bed-headboard-kit-1.jpg',

  // Services
  'service-home-interiors': 'hero-living.jpg',
  'service-modular-kitchens': 'jacob-kitchen.jpg',
  'service-wardrobes-storage': 'jacob-wardrobe.jpg',
  'service-office-commercial': 'hero-office.jpg',
  'service-architecture-exteriors': 'jacob-cafe.jpg',
  'service-design-visualisation': 'jacob-living-room.jpg',

  // Packages
  'package-essential-interiors': 'package-essential-2bhk.jpg',
  'package-essential-interiors-detail': 'package-essential-detail.jpg',
  'package-premium-interiors': 'package-premium-3bhk.jpg',
  'package-premium-interiors-detail': 'package-premium-detail.jpg',
  'package-luxe-interiors': 'package-luxe-3bhk.jpg',
  'package-luxe-interiors-detail': 'package-luxe-detail.jpg',

  // Location & studio
  'location-nagercoil': 'hero-showroom.jpg',
  'showroom-nagercoil': 'hero-showroom.jpg',
  'showroom-nagercoil-2': 'first-article-trial-panel-2.jpg',

  // Products (cover + detail)
  'product-l-shape-modular-kitchen': 'category-kitchen-components.jpg',
  'product-l-shape-modular-kitchen-2': 'pressed-kitchen-shutter-1.jpg',
  'product-parallel-modular-kitchen': 'pressed-kitchen-shutter-1.jpg',
  'product-parallel-modular-kitchen-2': 'tall-pantry-panel-set-1.jpg',
  'product-straight-line-modular-kitchen': 'pressed-kitchen-shutter-2.jpg',
  'product-straight-line-modular-kitchen-2': 'tall-pantry-panel-set-2.jpg',
  'product-island-kitchen-breakfast-counter': 'jacob-kitchen.jpg',
  'product-island-kitchen-breakfast-counter-2': 'drawer-box-set-1.jpg',
  'product-hinged-wardrobe-with-loft': 'pressed-wardrobe-shutter-1.jpg',
  'product-hinged-wardrobe-with-loft-2': 'wardrobe-loft-panel-1.jpg',
  'product-sliding-door-wardrobe': 'pressed-wardrobe-shutter-2.jpg',
  'product-sliding-door-wardrobe-2': 'wardrobe-loft-panel-2.jpg',
  'product-walk-in-wardrobe-system': 'category-wardrobe-components.jpg',
  'product-walk-in-wardrobe-system-2': 'wardrobe-back-partition-set-1.jpg',
  'product-hydraulic-bed-with-storage': 'bed-headboard-kit-1.jpg',
  'product-hydraulic-bed-with-storage-2': 'bed-headboard-kit-2.jpg',
  'product-wall-mounted-tv-unit': 'tv-unit-carcass-kit-1.jpg',
  'product-wall-mounted-tv-unit-2': 'tv-unit-carcass-kit-2.jpg',
  'product-l-shape-lounge-sofa': 'jacob-living-room.jpg',
  'product-l-shape-lounge-sofa-2': 'hero-living.jpg',
  'product-foyer-console-mirror-unit': 'category-shutters-doors.jpg',
  'product-foyer-console-mirror-unit-2': 'shelf-panel-32mm-2.jpg',
  'product-jaali-partition-screen': 'cnc-jaali-panel-1.jpg',
  'product-jaali-partition-screen-2': 'cnc-jaali-panel-2.jpg',
  'product-glass-front-crockery-unit': 'jacob-dining.jpg',
  'product-glass-front-crockery-unit-2': 'category-drawer-hardware-parts.jpg',
  'product-eight-seater-dining-set': 'jacob-dining.jpg',
  'product-eight-seater-dining-set-2': 'jacob-cafe.jpg',
  'product-bar-cabinet-sideboard': 'category-drawer-hardware-parts.jpg',
  'product-bar-cabinet-sideboard-2': 'jacob-dining.jpg',
  'product-dining-bench-storage-console': 'jacob-dining.jpg',
  'product-dining-bench-storage-console-2': 'drawer-box-set-2.jpg',
  'product-carved-pooja-mandir-unit': 'pooja-mandir-panel-kit-1.jpg',
  'product-carved-pooja-mandir-unit-2': 'pooja-mandir-panel-kit-2.jpg',
  'product-cove-tray-false-ceiling': 'category-feature-panels.jpg',
  'product-cove-tray-false-ceiling-2': 'wall-panelling-kit-2.jpg',
  'product-fluted-wall-panelling-set': 'fluted-feature-panel-1.jpg',
  'product-fluted-wall-panelling-set-2': 'wall-panelling-kit-1.jpg',
  'product-study-table-with-bookshelf': 'study-table-panel-kit-1.jpg',
  'product-study-table-with-bookshelf-2': 'study-table-panel-kit-2.jpg',
  'product-kids-bedroom-set': 'bed-headboard-kit-1.jpg',
  'product-kids-bedroom-set-2': 'study-table-panel-kit-1.jpg',
  'product-ergonomic-kids-study-desk': 'study-table-panel-kit-2.jpg',
  'product-ergonomic-kids-study-desk-2': 'study-table-panel-kit-1.jpg',
  'product-loft-bed-with-bunk': 'shelf-panel-32mm-1.jpg',
  'product-loft-bed-with-bunk-2': 'wardrobe-loft-panel-1.jpg',
  'product-toy-storage-reading-nook': 'shelf-panel-32mm-2.jpg',
  'product-toy-storage-reading-nook-2': 'drawer-box-set-2.jpg',

  // Projects
  'project-three-bhk-nagercoil': 'hero-living.jpg',
  'project-three-bhk-nagercoil-before': 'jacob-living-room.jpg',
  'project-three-bhk-nagercoil-gallery-1': 'jacob-bedroom.jpg',
  'project-three-bhk-nagercoil-gallery-2': 'jacob-kitchen.jpg',
  'project-kitchen-makeover-kanyakumari': 'after-kitchen.jpg',
  'project-kitchen-makeover-kanyakumari-before': 'before-kitchen.jpg',
  'project-kitchen-makeover-kanyakumari-gallery-1': 'jacob-kitchen.jpg',
  'project-kitchen-makeover-kanyakumari-gallery-2': 'pressed-kitchen-shutter-1.jpg',
  'project-tech-office-trivandrum': 'hero-office.jpg',
  'project-tech-office-trivandrum-before': 'jacob-cafe.jpg',
  'project-tech-office-trivandrum-gallery-1': 'jacob-cafe.jpg',
  'project-tech-office-trivandrum-gallery-2': 'jacob-living-room.jpg',
  'project-luxe-villa-lookbook-nagercoil': 'jacob-dining.jpg',
  'project-luxe-villa-lookbook-nagercoil-before': 'jacob-living-room.jpg',
  'project-luxe-villa-lookbook-nagercoil-gallery-1': 'jacob-wardrobe.jpg',
  'project-luxe-villa-lookbook-nagercoil-gallery-2': 'jacob-bathroom.jpg',

  // Blog
  'blog-interior-design-cost-nagercoil-2026': 'jacob-dining.jpg',
  'blog-kitchen-layouts-explained': 'jacob-kitchen.jpg',
  'blog-hinged-vs-sliding-wardrobe': 'jacob-wardrobe.jpg',
  'blog-design-lookbook-process': 'hero-living.jpg',
  'blog-false-ceiling-designs-cost': 'fluted-feature-panel-2.jpg',
  'blog-small-bedroom-storage-ideas': 'jacob-bedroom.jpg',

  // Pages
  'page-about': 'hero-living.jpg',
  'page-privacy-policy': 'jacob-living-room.jpg',
  'page-terms': 'jacob-dining.jpg',
  'page-referrals': 'jacob-cafe.jpg',
}

const GALLERY_SIGNATURE = [
  'hero-living.jpg',
  'jacob-kitchen.jpg',
  'jacob-bedroom.jpg',
  'jacob-wardrobe.jpg',
  'pressed-wardrobe-shutter-2.jpg',
  'category-wardrobe-components.jpg',
  'category-drawer-hardware-parts.jpg',
  'pooja-mandir-panel-kit-1.jpg',
  'bed-headboard-kit-1.jpg',
  'hero-office.jpg',
  'category-shutters-doors.jpg',
  'fluted-feature-panel-1.jpg',
]

const GALLERY_CRAFT = [
  'workshop-team.jpg',
  'first-article-trial-panel-2.jpg',
  'workshop-craftsman.jpg',
  'hinge-bored-wardrobe-side-1.jpg',
  'jacob-kitchen.jpg',
  'jacob-living-room.jpg',
]

function keyToSource(seed: string): { dir: 'photos' | 'reviews'; file: string } {
  if (seed.startsWith('review-portrait-')) {
    const suffix = seed.slice('review-portrait-'.length)
    return { dir: 'reviews', file: `review-${suffix}.jpg` }
  }
  if (seed.startsWith('gallery-signature-interiors-')) {
    const idx = Math.max(0, parseInt(seed.split('-').pop() || '1', 10) - 1)
    return { dir: 'photos', file: GALLERY_SIGNATURE[idx % GALLERY_SIGNATURE.length] }
  }
  if (seed.startsWith('gallery-studio-and-craft-')) {
    const idx = Math.max(0, parseInt(seed.split('-').pop() || '1', 10) - 1)
    return { dir: 'photos', file: GALLERY_CRAFT[idx % GALLERY_CRAFT.length] }
  }
  const mapped = KEY_MAP[seed]
  if (mapped) return { dir: 'photos', file: mapped }

  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0
  return { dir: 'photos', file: FALLBACKS[Math.abs(h) % FALLBACKS.length] }
}

function sourcePathFor(seed: string): { full: string; rel: string } {
  const { dir, file } = keyToSource(seed)
  const full = path.join(dir === 'reviews' ? reviewDir : photoDir, file)
  if (existsSync(full)) return { full, rel: `${dir}/${file}` }
  const fallback = path.join(photoDir, FALLBACKS[0])
  return { full: fallback, rel: `photos/${FALLBACKS[0]}` }
}

export type SeedPhotoMetadata = {
  alt?: string
  credit?: string
  sourceUrl?: string
  license?: string
}

async function renderSingle(seed: string, width: number, height: number): Promise<{ buffer: Buffer; rel: string }> {
  const { full, rel } = sourcePathFor(seed)
  const buffer = await sharp(full)
    .rotate()
    .resize(width, height, { fit: 'cover', position: 'attention' })
    .modulate({ brightness: 1.01, saturation: 0.98 })
    .png({ quality: 92, compressionLevel: 9 })
    .toBuffer()
  return { buffer, rel }
}

/** Renders a seeded media entry from its real source photograph and returns metadata for the Media record. */
export async function renderSeedPhoto(
  seed: string,
  width: number,
  height: number,
): Promise<{ buffer: Buffer; metadata: SeedPhotoMetadata }> {
  loadPhotoIndex()
  const { buffer, rel } = await renderSingle(seed, width, height)
  const info = photoIndex.get(rel)
  if (!info) return { buffer, metadata: {} }
  return {
    buffer,
    metadata: {
      alt: info.subject,
      credit: `Photo: ${info.photographer || 'Pexels contributor'} · ${info.license || 'Pexels Free License'}`,
      sourceUrl: info.sourcePage,
      license: info.license,
    },
  }
}

async function writeOgImage() {
  const source = path.join(photoDir, 'hero-living.jpg')
  if (!existsSync(source)) return
  await fs.mkdir(path.dirname(ogPath), { recursive: true })
  await sharp(source).rotate().resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 90, mozjpeg: true }).toFile(ogPath)
}

type MediaSize = { filename?: string | null; width?: number | null; height?: number | null }

async function main() {
  loadPhotoIndex()
  await fs.mkdir(mediaDir, { recursive: true })
  await writeOgImage()
  console.log('✓ wrote', path.relative(root, ogPath))

  const payload = await getPayload({ config })
  const docs = await payload.find({ collection: 'media', limit: 1000, depth: 0, pagination: false })
  console.log(`Refreshing ${docs.docs.length} media documents and their size variants…`)

  let done = 0
  let variants = 0
  let metadataUpdates = 0
  for (const doc of docs.docs) {
    if (!doc.filename) continue
    const ext = path.extname(doc.filename)
    const seed = doc.filename.slice(0, -ext.length)
    const width = doc.width || 1400
    const height = doc.height || 900
    const { buffer, rel } = await renderSingle(seed, width, height)
    await fs.writeFile(path.join(mediaDir, doc.filename), buffer)
    done += 1

    const sizes = ((doc as unknown as { sizes?: Record<string, MediaSize | null> }).sizes || {}) as Record<string, MediaSize | null>
    for (const size of Object.values(sizes)) {
      if (!size?.filename) continue
      const variant = await renderSingle(seed, size.width || width, size.height || height)
      await fs.writeFile(path.join(mediaDir, size.filename), variant.buffer)
      variants += 1
    }

    const info = photoIndex.get(rel)
    if (info) {
      const credit = `Photo: ${info.photographer || 'Pexels contributor'} · ${info.license || 'Pexels Free License'}`
      const nextAlt = info.subject || (doc as unknown as { alt?: string }).alt || ''
      const current = doc as unknown as { alt?: string | null; credit?: string | null; sourceUrl?: string | null; license?: string | null }
      const patch: Record<string, string> = {}
      if (nextAlt && current.alt !== nextAlt) patch.alt = nextAlt
      if (current.credit !== credit) patch.credit = credit
      if (info.sourcePage && current.sourceUrl !== info.sourcePage) patch.sourceUrl = info.sourcePage
      if (info.license && current.license !== info.license) patch.license = info.license
      if (Object.keys(patch).length) {
        try {
          await payload.update({ collection: 'media', id: doc.id, data: patch as never })
          metadataUpdates += 1
        } catch (err) {
          console.warn(`Could not update credit metadata for ${doc.filename}`, err)
        }
      }
    }

    if (done % 10 === 0) console.log(`  · ${done}/${docs.docs.length} ${doc.filename}`)
  }
  console.log(`✅ Refreshed ${done} media files, ${variants} size variants and ${metadataUpdates} credit records.`)
  process.exit(0)
}

const invokedDirectly =
  typeof process.argv[1] === 'string' && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (invokedDirectly) {
  main().catch((err) => {
    console.error('refresh-media failed', err)
    process.exit(1)
  })
}
