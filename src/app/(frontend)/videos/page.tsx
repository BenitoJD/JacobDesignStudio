import { ArrowRight, ClipboardList, Images, MessageCircle, Palette, Play } from 'lucide-react'
import type { Metadata } from 'next'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { PageHero } from '@/components/layout/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { ButtonLink } from '@/components/ui/Button'
import { Container, LineHeading, Section } from '@/components/ui/Section'
import { VideoGallery, type VideoItem } from '@/components/videos/VideoGallery'
import { normalizeMediaUrl } from '@/lib/format'
import { getGalleryAlbums, getSiteSettings, getShowrooms, getVideos, one } from '@/lib/data'
import { breadcrumbSchema, SITE_URL } from '@/lib/seo'
import type { Media } from '@/lib/types'
import { youtubeId, youtubeThumb } from '@/lib/video'
import { buildLocalizedMetadata } from '@/i18n/server'

function isoDuration(duration?: string | null): string | undefined {
  if (!duration) return undefined
  const parts = duration.split(':').map((p) => Number(p))
  if (parts.some((n) => !Number.isFinite(n))) return undefined
  if (parts.length === 2) return `PT${parts[0]}M${parts[1]}S`
  if (parts.length === 3) return `PT${parts[0]}H${parts[1]}M${parts[2]}S`
  return `PT${parts[0]}S`
}

function absoluteUrl(url?: string | null): string | undefined {
  if (!url) return undefined
  return /^https?:\/\//.test(url) ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`
}

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    title: 'Video Gallery: Interior Walkthroughs, Project Tours & Studio Craft',
    description:
      'Watch real reels from Jacob Design Studio in Nagercoil: home interior walkthroughs, project tours, modular kitchen and wardrobe details and behind-the-scenes studio craft.',
    path: '/videos',
  })
}

export default async function VideosPage() {
  const [videos, site, showrooms, albums] = await Promise.all([
    getVideos(),
    getSiteSettings(),
    getShowrooms(),
    getGalleryAlbums(),
  ])
  const showroom = showrooms[0] || null
  const factoryVisitHref = showroom ? `/showrooms/${showroom.slug}#visit` : '/contact'

  // Hero art: the studio album, so the banner shows real studio and craft photography.
  const factoryItems = albums.filter((a) => a.albumType === 'factory').flatMap((a) => a.images || [])
  const factoryImages = factoryItems
    .map((item) => one(item.image))
    .filter((media): media is Media => Boolean(media))
  const studioHeroImage =
    one(factoryItems.find((item) => /studio|craft|workshop|interior/i.test(item.caption || ''))?.image) ??
    factoryImages[1] ??
    factoryImages[0] ??
    null

  const items: VideoItem[] = []
  for (const v of videos) {
    const projectSlug = one(v.project)?.slug
    const packageSlug = one(v.packageRef)?.slug
    if ((v.source ?? 'youtube') === 'mp4' && v.videoUrl) {
      const instagramUrl = v.instagramUrl || null
      items.push({
        id: v.id,
        title: v.title,
        description: v.description,
        category: v.category,
        source: 'mp4',
        videoUrl: normalizeMediaUrl(v.videoUrl) || v.videoUrl,
        posterUrl: normalizeMediaUrl(v.posterUrl) || v.posterUrl || null,
        instagramUrl,
        orientation: v.orientation === 'portrait' ? 'portrait' : 'landscape',
        duration: v.duration || null,
        credit: instagramUrl ? 'Jacob Design Studio original reel' : null,
        creditKind: instagramUrl ? 'own' : null,
        sourceUrl: instagramUrl,
        projectSlug,
        packageSlug,
      })
      continue
    }
    const yt = youtubeId(v.youtubeUrl)
    if (!yt) continue
    items.push({
      id: v.id,
      title: v.title,
      description: v.description,
      category: v.category,
      source: 'youtube',
      youtubeId: yt,
      posterUrl: youtubeThumb(yt),
      orientation: 'landscape',
      duration: v.duration || null,
      projectSlug,
      packageSlug,
    })
  }
  const instagramUrl = site.instagram || 'https://www.instagram.com/jacobdesignstudio2021/'

  const categoryLabels: Record<string, string> = {
    walkthrough: 'Interior walkthroughs',
    'project-tour': 'Project tours',
    factory: 'Studio & Craft',
    testimonial: 'Client stories',
    tips: 'Design tips & guides',
  }

  const uploadDates = new Map(
    videos.map((v) => [v.id, ((v as unknown as { updatedAt?: string }).updatedAt || new Date().toISOString()).slice(0, 10)]),
  )
  const videoGraph = items.slice(0, 20).map((v) => ({
    '@type': 'VideoObject',
    '@id': `${SITE_URL}/videos#video-${v.id}`,
    name: v.title,
    description: v.description || `${v.title}: interior design & build at Jacob Design Studio`,
    thumbnailUrl: absoluteUrl(v.posterUrl),
    uploadDate: uploadDates.get(v.id) || new Date().toISOString().slice(0, 10),
    url: `${SITE_URL}/videos`,
    ...(v.source === 'youtube' && v.youtubeId
      ? { embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtubeId}` }
      : { contentUrl: absoluteUrl(v.videoUrl), duration: isoDuration(v.duration) }),
    ...(v.credit ? { creditText: v.credit } : {}),
    publisher: { '@id': `${SITE_URL}/#organization` },
  }))

  return (
    <>
      <JsonLd
        id="videos-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Video gallery', path: '/videos' }]),
          ...videoGraph,
        ]}
      />
      <PageHero
        ratio="videos"
        image={studioHeroImage}
        titleTag="div"
        title={
          <>
            <span className="border-b-2 border-white">Spaces. Details. Design &amp; Build.</span>{' '}
            <em>See Our Work in Motion</em>
          </>
        }
      />

      <Section
        tone="canvas"
        className="pb-[50px] pt-[25px] min-[576px]:pb-[75px] min-[576px]:pt-[35px] min-[992px]:pb-[90px] min-[992px]:pt-[55px] min-[1441px]:pb-[115px] min-[1441px]:pt-[75px]"
      >
        <Container>
          <LineHeading
            as="h1"
            className="relative left-[calc(50%_+_var(--rail-safe)_/_2)] mb-[18px] w-screen -translate-x-1/2 min-[576px]:mb-[22px] min-[992px]:mb-[26px] min-[1200px]:mb-[30px]"
          >
            VIDEO GALLERY
          </LineHeading>
          <p className="mx-auto mb-[30px] max-w-3xl text-center text-[15px] leading-[24px] text-body min-[576px]:mb-[36px] min-[576px]:text-[16px] min-[576px]:leading-[26px] min-[992px]:mb-[44px] min-[1200px]:mb-[50px]">
            Real reels from our Nagercoil studio and completed projects: home walkthroughs, modular kitchen and
            wardrobe details, Design Lookbook previews and studio craft with the team. Every clip has sound on.
          </p>
          {items.length ? (
            <>
              <VideoGallery
                videos={items}
                categoryLabels={categoryLabels}
                instagramUrl={instagramUrl}
                youtubeUrl={site.youtube || null}
              />
              <div className="mx-auto mt-12 max-w-5xl border-y border-line bg-sand min-[576px]:mt-16 min-[992px]:mt-20">
                <div className="grid divide-y divide-line min-[992px]:grid-cols-3 min-[992px]:divide-x min-[992px]:divide-y-0">
                  {[
                    {
                      href: '/contact',
                      icon: ClipboardList,
                      title: 'Start your project',
                      copy: 'Share your rooms, timeline and budget for a Design Lookbook and quote.',
                    },
                    {
                      href: factoryVisitHref,
                      icon: Palette,
                      title: 'Visit our Nagercoil studio',
                      copy: 'See materials, finishes and 3D renders at our studio, by appointment.',
                    },
                    {
                      href: '/gallery',
                      icon: Images,
                      title: 'View interior gallery',
                      copy: 'Browse completed interiors, kitchens, wardrobes and studio craft.',
                    },
                  ].map(({ href, icon: Icon, title, copy }) => (
                    <Link
                      key={title}
                      href={href}
                      className="group flex items-start gap-3 px-5 py-4 transition-colors duration-300 hover:bg-[#E3F0F4] min-[992px]:px-6 min-[992px]:py-5"
                    >
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-[#123B44] text-white transition-colors duration-300 group-hover:bg-[#1B5461]">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 font-display text-[16px] font-medium leading-snug text-ink transition-colors duration-300 group-hover:text-evergreen">
                          {title}
                          <ArrowRight
                            className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mt-1 block text-[13.5px] leading-[20px] text-body">{copy}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-2xl rounded-panel border border-dashed border-line bg-card p-8 text-center md:p-12">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#E3F0F4] text-[#123B44]">
                <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-3xl text-ink">See our interiors in motion</h2>
              <p className="mx-auto mt-3 max-w-lg text-body">
                Browse our project case studies and interior gallery, or message us on WhatsApp for a recent
                walkthrough clip from our Nagercoil studio.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 min-[576px]:flex-row">
                <ButtonLink href="/projects" variant="primary" size="lg">
                  View projects <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/gallery" variant="outline" size="lg">
                  View interior gallery
                </ButtonLink>
                <ButtonLink
                  href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent('Hi Jacob Design Studio, could you share a walkthrough video of a recent project?')}`}
                  variant="whatsapp"
                  size="lg"
                  external
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> Ask for a walkthrough clip
                </ButtonLink>
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  )
}
