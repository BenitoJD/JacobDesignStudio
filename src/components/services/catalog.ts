import { one } from '@/lib/relations'
import type { GalleryAlbum, Media, Service } from '@/lib/types'

export const SERVICE_TILE_LABELS: Record<string, string> = {
  'home-interiors': 'Home Interiors',
  'modular-kitchens': 'Kitchens',
  'wardrobes-storage': 'Wardrobes',
  'office-commercial': 'Office & Commercial',
  'architecture-exteriors': 'Architecture',
  'design-visualisation': '3D Lookbook',
}

export const SERVICE_TILE_ORDER = [
  'home-interiors',
  'modular-kitchens',
  'wardrobes-storage',
  'office-commercial',
  'architecture-exteriors',
  'design-visualisation',
]

export const SERVICE_BANNER_LINES: Record<string, string> = {
  'home-interiors': 'Designed, Built & Styled',
  'modular-kitchens': 'Planned Around How You Cook',
  'wardrobes-storage': 'Storage That Fits Your Life',
  'office-commercial': 'Workspaces That Work',
  'architecture-exteriors': 'Inside Out, Considered',
  'design-visualisation': 'Your Design Lookbook',
}

export function serviceTileLabel(service: Pick<Service, 'name' | 'slug'> | null | undefined): string {
  if (!service) return 'Service'
  return SERVICE_TILE_LABELS[service.slug || ''] || (service.name || 'Service').toUpperCase()
}

export function collectGalleryPhotos(albums: GalleryAlbum[]): { factory: Media[]; interiors: Media[] } {
  const factory: Media[] = []
  const interiors: Media[] = []
  for (const album of albums) {
    const target = album.albumType === 'factory' ? factory : interiors
    for (const item of album.images ?? []) {
      const media = one((item as { image?: Media | number | null }).image)
      if (media) target.push(media)
    }
  }
  return { factory, interiors }
}

export function orderServicesForMosaic(services: Service[]): Service[] {
  const bySlug = new Map(services.map((s) => [s.slug, s]))
  const ordered: Service[] = []
  for (const slug of SERVICE_TILE_ORDER) {
    const found = bySlug.get(slug)
    if (found) {
      ordered.push(found)
      bySlug.delete(slug)
    }
  }
  for (const rest of bySlug.values()) ordered.push(rest)
  return ordered
}
