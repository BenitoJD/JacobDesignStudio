import type { Media, PackageDoc } from '@/lib/types'
import {
  OFFICE_PACKAGE_OFFERS,
  PACKAGE_OFFER_FOOTNOTES,
  PACKAGE_OFFERS,
  formatPackagePrice,
  packageSavings,
  type OfficePackageOffer,
  type PackageOffer,
} from '@/lib/package-offers'

export { formatPackagePrice, packageSavings, PACKAGE_OFFER_FOOTNOTES }
export type { OfficePackageOffer, PackageOffer }

export type InclusionType = 'included' | 'optional' | 'upgrade'

export type PackageRoomItemView = {
  name: string
  qty?: string | null
  inclusionType: InclusionType
  brand?: string | null
  warrantyNote?: string | null
  addOnPrice?: number | null
  removalCredit?: number | null
}

export type PackageRoomView = {
  name: string
  anchor?: string | null
  note?: string | null
  items: PackageRoomItemView[]
}

export type PackageView = {
  title: string
  slug: string
  eyebrow?: string | null
  bhk?: string | null
  badge?: string | null
  people?: string | null
  tagline?: string | null
  description?: string | null
  originalPrice?: number | null
  offerPrice: number
  highlights: string[]
  rooms: PackageRoomView[]
  customisationNote?: string | null
  footnotes: { mark: string; text: string }[]
  heroImage?: Media | null
  gallery: Media[]
}

export type OfficePackage = {
  title: string
  slug: string
  eyebrow: string
  badge?: string | null
  originalPrice: number
  offerPrice: number
  people: string
  summary: string
  covers: string[]
}

export const PACKAGE_FOOTNOTE =
  'Offer price is for the listed package scope; GST extra. Final scope and price are confirmed after site visit, measurement and Design Lookbook approval.'

export function officePackageAnchor(slug: string): string {
  return `office-${slug}`
}

function normalizeSection(value?: string | null): string {
  return (value || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function toPackageView(pkg: PackageDoc): PackageView {
  return {
    title: pkg.title,
    slug: pkg.slug,
    eyebrow: pkg.eyebrow,
    bhk: pkg.bhk,
    badge: pkg.badge,
    people: pkg.people,
    tagline: pkg.tagline,
    description: pkg.description,
    originalPrice: pkg.originalPrice,
    offerPrice: pkg.offerPrice,
    highlights: (pkg.highlights ?? []).filter((value): value is string => Boolean(value && value.trim())),
    rooms: (pkg.rooms ?? []).map((room) => ({
      name: room.name,
      anchor: room.anchor,
      note: room.note,
      items: (room.items ?? []).map((item) => ({
        name: item.name,
        qty: item.qty,
        inclusionType:
          item.inclusionType === 'optional' || item.inclusionType === 'upgrade'
            ? item.inclusionType
            : 'included',
        brand: item.brand,
        warrantyNote: item.warrantyNote,
        // Legacy catalogue fields; the package cards never display per-sq.ft add-on prices.
        addOnPrice: null,
        removalCredit: null,
      })),
    })),
    customisationNote: pkg.customisationNote,
    footnotes: (pkg.footnotes ?? [])
      .filter((footnote) => Boolean(footnote && footnote.text))
      .map((footnote) => ({ mark: footnote.mark || '*', text: footnote.text })),
    heroImage: pkg.heroImage && typeof pkg.heroImage === 'object' ? pkg.heroImage : null,
    gallery: (pkg.gallery ?? []).filter((item): item is Media => Boolean(item && typeof item === 'object')),
  }
}

function offerToView(offer: PackageOffer): PackageView {
  return {
    title: offer.title,
    slug: offer.slug,
    eyebrow: offer.eyebrow,
    bhk: offer.bhk,
    badge: offer.badge,
    people: offer.people,
    tagline: offer.tagline,
    description: offer.description,
    originalPrice: offer.originalPrice,
    offerPrice: offer.offerPrice,
    highlights: offer.highlights,
    rooms: offer.rooms.map((room) => ({
      name: room.name,
      anchor: room.anchor || normalizeSection(room.name),
      note: room.note,
      items: room.items.map((item) => ({
        name: item.name,
        qty: item.qty,
        inclusionType: item.inclusionType === 'optional' || item.inclusionType === 'upgrade' ? item.inclusionType : 'included',
        brand: item.brand,
        warrantyNote: item.warrantyNote,
        addOnPrice: null,
        removalCredit: null,
      })),
    })),
    customisationNote: offer.customisationNote,
    footnotes: offer.footnotes.length ? offer.footnotes : PACKAGE_OFFER_FOOTNOTES,
    heroImage: null,
    gallery: [],
  }
}

/** Fallback content used only when the Packages collection has not been seeded yet. */
export const FALLBACK_PACKAGES: PackageView[] = PACKAGE_OFFERS.map(offerToView)

export const OFFICE_PACKAGES: OfficePackage[] = OFFICE_PACKAGE_OFFERS.map((office) => ({
  title: office.title,
  slug: office.slug,
  eyebrow: office.eyebrow,
  badge: office.badge ?? null,
  originalPrice: office.originalPrice,
  offerPrice: office.offerPrice,
  people: office.people,
  summary: office.summary,
  covers: office.covers,
}))
