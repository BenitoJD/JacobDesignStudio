/**
 * Seeds the Home Page builder global with the Jacob Design Studio homepage layout as editable blocks.
 * Safe to re-run: it replaces the global's sections with the defaults below.
 *
 *   npm run seed:home
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'

async function main() {
  const payload = await getPayload({ config })

  async function mediaId(key: string): Promise<number | undefined> {
    const res = await payload.find({
      collection: 'media',
      where: { filename: { equals: `${key}.png` } },
      limit: 1,
      depth: 0,
    })
    return res.docs[0]?.id
  }

  const sections = [
    {
      blockType: 'hero',
      autoplay: true,
      slides: [
        {
          image: await mediaId('service-home-interiors'),
          title: 'Spaces that feel like you.',
          badge: 'Interior design & build · Nagercoil',
          note: 'From the first lookbook to the final cushion, we design and build your home end to end.',
          href: '/contact',
        },
        {
          image: await mediaId('service-design-visualisation'),
          title: 'See your rooms before we build them.',
          badge: 'Our signature Design Lookbook',
          note: 'Personalised 3D renders, material boards and an itemised quote — approved by you first.',
          href: '/design-and-build',
        },
        {
          image: await mediaId('service-modular-kitchens'),
          title: 'Kitchens, wardrobes & living spaces made to fit.',
          badge: 'Modular interiors · 10-year warranty',
          note: 'Explore room-by-room designs, finishes and transparent package pricing.',
          href: '/products',
        },
        {
          image: await mediaId('package-luxe-interiors'),
          title: 'Transparent packages. No surprises.',
          badge: 'Package offers from ₹5.99 Lac*',
          note: 'Compare the Essential, Premium and Luxe package offers and talk to a designer on WhatsApp.',
          href: '/estimate',
        },
      ],
    },
    { blockType: 'stats', heading: 'Interior Design & Build in Nagercoil' },
    {
      blockType: 'packages',
      heading: 'Our Packages',
      intro:
        'Fixed-price package offers for 2 BHK and 3 BHK homes — choose the scope that fits and we tailor every room in your Design Lookbook.',
      limit: 3,
      ctaLabel: 'Compare packages',
      ctaHref: '/offers',
    },
    { blockType: 'rooms', heading: 'Explore Our Rooms', ctaLabel: 'Book a Free Consultation', ctaHref: '/contact' },
    {
      blockType: 'process',
      headingPrefix: 'From Brief to',
      headingAccent: 'Beautiful Handover*',
      note: 'Typical timeline 40–45 working days after lookbook approval; varies with home size, scope and material availability.',
      steps: [
        { title: 'Site visit, measurements\n& your brief', icon: 'design' },
        { title: '3D Design Lookbook\n& itemised quote', icon: 'drawing' },
        { title: 'Material selection\n& design freeze', icon: 'factory' },
        { title: 'Build, installation\n& quality checks', icon: 'delivery' },
        { title: 'Styling, handover\n& aftercare', icon: 'handover' },
      ],
    },
    {
      blockType: 'editorial',
      rows: [
        {
          heading: 'A design studio that builds what it designs',
          body: 'Jacob Design Studio is a full-service interior design and build studio in Pambanvilai, Nagercoil. Our designers, 3D visualisers, carpenters and site supervisors work as one team on every project — so the kitchen, wardrobes, TV wall and lighting you approve in your Design Lookbook are exactly what gets built.\n\nWe serve homes, offices, showrooms and hospitality spaces across Nagercoil, Kanyakumari district and Tirunelveli. One studio, one team, one point of contact from the first site visit to handover.',
          image: await mediaId('room-living-room'),
          imageCaption: 'Warm Minimal living room · Nagercoil',
          ctaLabel: 'Explore Design & Build',
          ctaHref: '/design-and-build',
        },
        {
          heading: 'Your Design Lookbook: see it before we build it',
          body: 'Every Jacob project begins with a personalised Design Lookbook — a digital booklet with photoreal 3D renders of your actual rooms, material and finish boards, a furniture layout and an itemised transparent quote. Review it at home, ask for revisions and approve it before any work starts.\n\nPremium and Luxe packages add a VR walkthrough. It is the reason our clients enjoy smooth, on-schedule builds — and it is the detail that sets Jacob Design Studio apart.',
          image: await mediaId('service-design-visualisation'),
          imageCaption: 'Photoreal 3D render · Jacob Design Studio',
          ctaLabel: 'Book a Free Consultation',
          ctaHref: '/contact',
        },
      ],
    },
    { blockType: 'testimonials', countLabel: '500+', title: 'Spaces Designed & Delivered', limit: 12 },
    { blockType: 'video', enabled: true, description: 'Step inside our studio and the homes we have delivered' },
    {
      blockType: 'factory',
      heading: 'Inside our Nagercoil studio & workshop',
      body: 'Our studio on Colachel Main Road is where every project starts: you meet your designer, touch the laminates and veneers in our material library, and walk through your 3D lookbook on screen. Behind the studio, our workshop prepares modular kitchens, wardrobes and custom furniture with measured precision.\n\nFrom the first site check to the final styling, a dedicated project manager keeps every room aligned with your approved lookbook and shares progress updates all the way to handover.',
      checklist: [
        { text: 'Design Lookbook & 3D renders' },
        { text: 'Material & finish library' },
        { text: 'Modular kitchens & wardrobes' },
        { text: 'Site execution & quality checks' },
        { text: 'Styling & handover' },
      ],
      ctaLabel: 'Book a Free Consultation',
      ctaHref: '/contact',
      images: [
        { image: await mediaId('gallery-studio-and-craft-1'), caption: 'Design review at the studio' },
        { image: await mediaId('gallery-studio-and-craft-2'), caption: 'Material & finish library' },
      ],
    },
    { blockType: 'blogs', heading: 'Design Ideas & Studio Notes', buttonLabel: 'View All Articles', buttonHref: '/blog', limit: 5 },
  ]

  await payload.updateGlobal({
    slug: 'home-page',
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: { sections: sections as any },
  })
  console.log('✓ Home Page global seeded with', sections.length, 'editable blocks')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
