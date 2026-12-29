import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Jacob Design Studio',
    short_name: 'Jacob Design',
    description:
      'Full-service interior design & build studio in Nagercoil, Kanyakumari: home interiors, modular kitchens, wardrobes, office fit-outs, 3D Design Lookbook and turnkey handover.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#F6FAFB',
    theme_color: '#123B44',
    lang: 'en-IN',
    categories: ['business', 'lifestyle'],
    icons: [
      { src: '/logo/jacob-logo-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/logo/jacob-logo.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
