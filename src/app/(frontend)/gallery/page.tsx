import type { Metadata } from 'next'
import Image from 'next/image'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { GalleryGrid, type GalleryImage } from '@/components/gallery/GalleryGrid'
import { PageHero } from '@/components/layout/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { collectGalleryPhotos } from '@/components/services/catalog'
import { Container, LineHeading, Section } from '@/components/ui/Section'
import { getGalleryAlbums, getProjects, mediaUrl, one } from '@/lib/data'
import { breadcrumbSchema, gallerySchema } from '@/lib/seo'
import { buildLocalizedMetadata } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const albums = await getGalleryAlbums()
  return buildLocalizedMetadata({
    title: 'Gallery: Interior Design & Studio & Craft Albums',
    description:
      'Browse interiors, room-wise photos and studio & craft photos from Jacob Design Studio in Nagercoil. Filter by room, style and city.',
    path: '/gallery',
    image: albums[0]?.cover,
  })
}

type Props = { searchParams: Promise<{ room?: string; style?: string; city?: string }> }

export default async function GalleryPage({ searchParams }: Props) {
  const sp = await searchParams
  const [albums, projects] = await Promise.all([getGalleryAlbums(), getProjects()])
  const { factory, interiors } = collectGalleryPhotos(albums)
  const heroImage = factory[0] ?? factory[1] ?? interiors[0] ?? albums[0]?.cover ?? null
  const images: GalleryImage[] = []
  const seenUrls = new Set<string>()
  const addAlbum = (album: (typeof albums)[number]) => {
    ;(album.images || []).forEach((item) => {
      const m = one(item.image)
      const url = mediaUrl(item.image)
      if (!m || !url || seenUrls.has(url)) return
      seenUrls.add(url)
      images.push({
        src: url,
        alt: m.alt || item.caption || album.title,
        caption: item.caption || null,
        room: item.room || null,
        style: item.style || null,
        city: item.city || null,
        album: album.title,
      })
    })
  }
  // Show interior albums and project photos before the studio album repeats studio photos.
  albums.filter((album) => album.albumType !== 'factory').forEach(addAlbum)
  // Include project case study photography so the gallery reflects real completed spaces too.
  projects.forEach((p) => {
    const projectCaption = [p.title, p.city].filter(Boolean).join(' · ')
    const shots = [
      { media: p.heroImage, room: null as string | null, caption: projectCaption },
      { media: p.afterImage, room: null as string | null, caption: projectCaption },
      ...(p.gallery || []).map((g) => ({
        media: g.image,
        room: g.room || null,
        caption: g.caption || projectCaption,
      })),
    ]
    shots.forEach((shot) => {
      const m = one(shot.media)
      const url = mediaUrl(shot.media)
      if (!m || !url || seenUrls.has(url)) return
      seenUrls.add(url)
      images.push({
        src: url,
        alt: m.alt || `${p.title} interior`,
        caption: shot.caption,
        room: shot.room,
        style: p.style || null,
        city: p.city || null,
        album: `${p.title} project`,
      })
    })
  })
  albums.filter((album) => album.albumType === 'factory').forEach(addAlbum)

  const hubImages = [
    images[0]?.src || mediaUrl(projects[0]?.heroImage),
    images[1]?.src || mediaUrl(projects[1]?.heroImage) || images[0]?.src,
    images[2]?.src || mediaUrl(projects[2]?.heroImage) || images[0]?.src,
    mediaUrl(factory[0]) || mediaUrl(heroImage) || images[3]?.src || images[0]?.src,
  ]

  const hubCards = [
    {
      href: '/videos',
      image: hubImages[0],
      titleTop: 'Video',
      titleBottom: 'Gallery',
      copy: 'Watch interior walkthroughs, project tours and behind-the-scenes studio craft clips from our Nagercoil studio.',
      play: true,
    },
    {
      href: '#interior-gallery',
      image: hubImages[1],
      titleTop: 'Interior',
      titleBottom: 'Gallery',
      copy: 'Browse living rooms, kitchens, wardrobes, false ceilings and finished interiors from recent projects.',
      play: false,
    },
    {
      href: '/projects',
      image: hubImages[2],
      titleTop: 'Project',
      titleBottom: 'Stories',
      copy: 'Explore real homes and offices: brief, design approach, materials, timeline and handover.',
      play: false,
    },
    {
      href: '/factory',
      image: hubImages[3],
      titleTop: 'Studio &',
      titleBottom: 'Craft',
      copy: 'Inside our Nagercoil studio: design team, material library, quality checks and installation.',
      play: false,
    },
  ]

  return (
    <>
      <JsonLd
        id="gallery-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery' }]),
          gallerySchema(albums, `${process.env.NEXT_PUBLIC_SITE_URL || ''}/gallery`),
        ]}
      />
      <PageHero
        titleTag="div"
        image={heroImage}
        title={
          <>
            <span className="border-b-2 border-white">Interior Design</span>{' '}
            <em>&amp; Studio &amp; Craft Albums from Our Nagercoil Studio</em>
          </>
        }
      />

      <Section
        tone="canvas"
        className="pb-[35px] pt-[35px] min-[576px]:pb-[55px] min-[576px]:pt-[45px] min-[768px]:pb-[75px] min-[768px]:pt-[55px] min-[992px]:pb-[85px] min-[992px]:pt-[65px] min-[1441px]:pb-[95px] min-[1441px]:pt-[75px]"
      >
        <Container>
          {/* Hub cards - D'LIFE .ProjectSec */}
          <div className="mb-11 min-[576px]:mb-[60px] min-[992px]:mb-[75px] min-[1200px]:mb-[90px] min-[1441px]:mb-[110px]">
            <LineHeading
              as="h1"
              className="relative left-[calc(50%_+_var(--rail-safe)_/_2)] mb-[22px] w-screen -translate-x-1/2 min-[576px]:mb-8 min-[992px]:mb-[45px]"
            >
              INTERIORS, STUDIO &amp; CRAFT
            </LineHeading>
            <div className="grid gap-4 min-[768px]:grid-cols-2 min-[1200px]:grid-cols-4">
              {hubCards.map((card) => (
                <Link
                  key={card.titleTop}
                  href={card.href}
                  className="group flex h-full flex-col bg-white shadow-[0_3px_25px_rgba(0,0,0,0.1)]"
                >
                  <div className="relative aspect-[786/758] w-full overflow-hidden bg-sand">
                    {card.image ? (
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes="(min-width: 1200px) 25vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.08]"
                      />
                    ) : null}
                    {card.play ? (
                      <span className="absolute left-1/2 top-1/2 block size-[56px] -translate-x-1/2 -translate-y-1/2 min-[576px]:size-[72px] min-[992px]:size-[82px] min-[1441px]:size-[100px]">
                        <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true" focusable="false">
                          <circle cx="60" cy="60" r="58" fill="none" stroke="#fff" strokeWidth="4" />
                          <path d="M37 26.5 L93.1 60 L37 93.6 Z" fill="#fff" />
                        </svg>
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col px-[30px] pb-[40px] pt-[30px] text-center min-[992px]:pb-[42px] min-[992px]:pt-[35px]">
                    <h2 className="gw-gallery-card-title mb-[22px] text-[24px] font-normal uppercase leading-[29px] text-black min-[576px]:text-[26px] min-[576px]:leading-[31px] min-[992px]:text-[29px] min-[992px]:leading-[34px] min-[1200px]:text-[32px] min-[1200px]:leading-[38px] min-[1441px]:text-[35px] min-[1441px]:leading-[42px]">
                      {card.titleTop}
                      <br className="hidden min-[992px]:block" />{' '}
                      <span className="font-black">{card.titleBottom}</span>
                    </h2>
                    <p
                      className="mb-[22px] text-left text-[15px] leading-[22px] text-[#33474D] min-[576px]:mb-[25px] min-[576px]:text-base min-[576px]:leading-[26px] min-[1200px]:min-h-[130px]"
                    >
                      {card.copy}
                    </p>
                    <span className="btn-sweep mx-auto mt-auto inline-flex h-11 min-w-[60px] items-center justify-center rounded-[5px] bg-[#123B44] px-[15px] text-[13px] font-normal text-white [--sweep-color:#1B5461] min-[576px]:h-[44px] min-[576px]:min-w-[79px] min-[576px]:rounded-[8px] min-[576px]:px-5 min-[576px]:text-[17px]">
                      View
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Interior gallery */}
          <div>
            <LineHeading
              as="h2"
              wide
              className="[&>h2]:text-[24px] [&>h2]:font-normal [&>h2]:leading-[28px] [&>h2>strong]:font-bold min-[576px]:[&>h2]:text-[28px] min-[576px]:[&>h2]:leading-[34px] min-[992px]:[&>h2]:text-[34px] min-[992px]:[&>h2]:leading-[38px] min-[1441px]:[&>h2]:text-[40px] min-[1441px]:[&>h2]:leading-[45px]"
            >
              Interior <strong className="font-bold">Gallery</strong>
            </LineHeading>
            {images.length ? (
              <GalleryGrid images={images} initial={{ room: sp.room, style: sp.style, city: sp.city }} />
            ) : (
              <div className="rounded-card border border-dashed border-line bg-card p-10 text-center">
                <p className="font-display text-2xl text-ink">Gallery photos aren’t available right now</p>
                <p className="mt-2 text-body">
                  See our project case studies for full project details.
                </p>
              </div>
            )}
          </div>
        </Container>
      </Section>
    </>
  )
}

export const dynamic = 'force-dynamic'
