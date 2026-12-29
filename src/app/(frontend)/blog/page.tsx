import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogList } from '@/components/blog/BlogList'
import { BlogOfferCta } from '@/components/blog/BlogOfferCta'
import { BlogSidebar } from '@/components/blog/BlogSidebar'
import { PageHero } from '@/components/layout/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { Container } from '@/components/ui/Section'
import { getBlogCategories, getBlogPosts, getGalleryAlbums, one } from '@/lib/data'
import { absoluteUrl, breadcrumbSchema, SITE_URL } from '@/lib/seo'
import { LOCALE_META } from '@/i18n/config'
import { buildLocalizedMetadata, getRequestLocale } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getBlogPosts({ limit: 1, page: 1, mode: 'card' })
  return buildLocalizedMetadata({
    title: 'Design Journal: Interior Ideas, Room Guides & Cost Guides',
    description:
      'Practical interior design guides from Jacob Design Studio in Nagercoil: room ideas, modular kitchens, wardrobes, false ceilings, interior costs and Design Lookbook notes.',
    path: '/blog',
    image: posts.docs[0]?.heroImage,
  })
}

export default async function BlogIndexPage() {
  const [posts, categories, albums, locale] = await Promise.all([
    getBlogPosts({ limit: 200, page: 1, mode: 'card' }),
    getBlogCategories(),
    getGalleryAlbums(),
    getRequestLocale(),
  ])
  if (posts.totalDocs === 0) notFound()

  const sidebarPosts = posts.docs

  // Explicit studio & craft hero so the banner always shows real studio photography.
  const factoryItems = albums.filter((a) => a.albumType === 'factory').flatMap((a) => a.images || [])
  const studioHeroItem =
    factoryItems.find((item) => /studio|craft|workshop|interior/i.test(item.caption || '')) ?? factoryItems[1] ?? factoryItems[0]
  const heroImage = one(studioHeroItem?.image)

  return (
    <>
      <JsonLd
        id="blog-schema"
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Design Journal', path: '/blog' }]),
          {
            '@type': 'Blog',
            '@id': `${absoluteUrl('/blog')}#blog`,
            name: 'Jacob Design Studio Design Journal',
            url: absoluteUrl('/blog'),
            inLanguage: LOCALE_META[locale].htmlLang,
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ]}
      />
      <PageHero
        image={heroImage}
        showBreadcrumbs={false}
        showEyebrow={false}
        showDescription={false}
        title={
          <>
            <strong className="border-b-2 border-white font-medium">Design journal &amp; studio notes:</strong>{' '}
            <em>for homeowners &amp; design lovers.</em>
          </>
        }
        crumbs={[{ name: 'Design Journal', path: '/blog' }]}
      />

      <section className="bg-white py-12 min-[992px]:bg-[#F4F9FA] min-[992px]:pb-20 min-[992px]:pt-[50px]">
        <Container>
          <div className="grid gap-4 min-[992px]:grid-cols-[minmax(0,1fr)_clamp(345px,32vw,429px)] min-[992px]:items-start min-[992px]:justify-center">
            <div className="flex min-w-0 flex-col bg-white min-[992px]:px-[25px] min-[992px]:pb-[60px] min-[992px]:pl-[18px] min-[992px]:pr-[25px] min-[992px]:pt-9">
              <BlogList
                posts={posts.docs}
                mode="index"
                title="Practical guides for thoughtful interiors"
              />
              <BlogOfferCta />
            </div>
            <aside className="hidden min-[992px]:block min-[992px]:self-start">
              <BlogSidebar categories={categories} posts={sidebarPosts} variant="index" />
            </aside>
          </div>
        </Container>
      </section>
    </>
  )
}

export const dynamic = 'force-dynamic'
