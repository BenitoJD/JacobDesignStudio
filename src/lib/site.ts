/**
 * Static fallbacks for brand details. Live values come from the `site-settings` global -
 * these are only used when the CMS has not been seeded yet.
 */
export const SITE_FALLBACK = {
  name: 'Jacob Design Studio',
  tagline: 'Interior design & build studio in Nagercoil, Kanyakumari.',
  description:
    'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. From the first 3D Design Lookbook to handover, we design and build homes, modular kitchens, wardrobes, offices and commercial spaces across Kanyakumari district and Tirunelveli.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: 'info.jacobdesignstudio@gmail.com',
  phoneDisplay: '+91 93445 55508',
  phoneE164: '+919344555508',
  whatsappNumber: '919344555508',
  addressLines: ['10/177K, Family Plaza', 'Colachel Main Road, Pambanvilai', 'Nagercoil, Kanyakumari, Tamil Nadu 629201'],
  mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJM6YOOlHxBDsRG4bmm_dA5dM',
  instagram: 'https://www.instagram.com/jacobdesignstudio2021',
  youtube: 'https://www.youtube.com/@jacobdesignstudio2966',
  hours: 'Mon–Sat: 9:30 AM – 7:00 PM · Sunday: By appointment',
} as const

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hi Jacob Design Studio, I would like to discuss my interior project. Can you share a design consultation and quote?'
