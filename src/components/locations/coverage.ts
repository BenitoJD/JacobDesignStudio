/**
 * Service coverage around our single Nagercoil design studio.
 * These are service areas for site visits and project delivery only - not branch offices.
 */
export type ServiceZone = {
  id: string
  number: string
  label: string
  state: string
  towns: string[]
}

export const SERVICE_ZONES: ServiceZone[] = [
  {
    id: 'nagercoil',
    number: '01',
    label: 'Nagercoil & Kanyakumari district',
    state: 'Tamil Nadu',
    towns: [
      'Nagercoil town',
      'Pambanvilai',
      'Vetturnimadam',
      'Kottar',
      'Vadasery',
      'Chettikulam',
      'Suchindram',
      'Agastheeswaram',
      'Kanyakumari',
      'Thuckalay',
      'Marthandam',
      'Kuzhithurai',
      'Colachel',
      'Karungal',
      'Palliyadi',
      'Thovalai',
      'Boothapandi',
    ],
  },
  {
    id: 'tirunelveli',
    number: '02',
    label: 'Tirunelveli',
    state: 'Tamil Nadu',
    towns: ['Tirunelveli'],
  },
]

export const COVERAGE_SUMMARY = 'Nagercoil & Kanyakumari district, and Tirunelveli'

export const MACHINE_TILES = [
  {
    title: 'Modular kitchens',
    image: '/jds/photos/jacob-kitchen.jpg',
    alt: 'Modular kitchen designed and built by Jacob Design Studio in Nagercoil',
    spec: 'L-shape, parallel, straight and island kitchens with quartz counters and smart storage.',
    href: '/services/modular-kitchens',
  },
  {
    title: 'Wardrobes & storage',
    image: '/jds/photos/jacob-wardrobe.jpg',
    alt: 'Wardrobe and storage designed by Jacob Design Studio',
    spec: 'Hinged, sliding and walk-in wardrobes, loft storage and utility units.',
    href: '/services/wardrobes-storage',
  },
  {
    title: 'Office & commercial',
    image: '/jds/photos/hero-office.jpg',
    alt: 'Office and commercial interior designed by Jacob Design Studio',
    spec: 'Workspaces, cabins, reception, showrooms and hospitality fit-outs built around your team.',
    href: '/services/office-commercial',
  },
  {
    title: 'Design & 3D Lookbook',
    image: '/jds/photos/jacob-living-room.jpg',
    alt: '3D visualisation and Design Lookbook by Jacob Design Studio',
    spec: '3D renders, material boards and a room-by-room layout you approve before work begins.',
    href: '/services/design-visualisation',
  },
]

export const FACTORY_STATS = [
  { value: '3D', label: 'Design Lookbook with every project' },
  { value: '40', label: 'Working days to handover' },
  { value: '10-Year', label: 'Warranty on modular woodwork' },
  { value: '5+', label: 'Years serving Nagercoil & Kanyakumari' },
]
