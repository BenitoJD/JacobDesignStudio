import type { GlobalConfig } from 'payload'
import { anyone, isAdminOrEditor } from '../access'
import { revalidateGlobalAll } from '../lib/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Settings',
  },
  access: {
    read: anyone,
    update: isAdminOrEditor,
  },
  hooks: revalidateGlobalAll(),
  fields: [
    {
      name: 'brand',
      type: 'group',
      label: 'Brand',
      fields: [
        { name: 'siteName', type: 'text', defaultValue: 'Jacob Design Studio', required: true },
        { name: 'tagline', type: 'text', defaultValue: 'Interior design & build studio in Nagercoil, Kanyakumari.' },
        { name: 'logo', type: 'upload', relationTo: 'media' },
        {
          name: 'heroImage',
          type: 'upload',
          relationTo: 'media',
          admin: { description: 'Home page hero visual (landscape). Replace with a real project photograph when available.' },
        },
        { name: 'defaultDescription', type: 'textarea', defaultValue: 'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. We design and build homes, modular kitchens, wardrobes, offices and commercial interiors with a personalised 3D Design Lookbook.' },
      ],
    },
    {
      name: 'header',
      type: 'group',
      label: 'Header & service area',
      fields: [
        {
          name: 'tickerCities',
          type: 'array',
          label: 'Top-bar highlights',
          defaultValue: [
            { city: 'Chettikulam, Nagercoil' },
            { city: 'Interior Design & Build Studio' },
            { city: 'Mon–Sat · 9:00 AM – 7:00 PM' },
            { city: 'Pickup or delivery at actuals' },
          ],
          admin: {
            description: 'Short highlights shown in the header top bar, separated by hyphens. Keep to studio location, hours or service notes.',
          },
          fields: [{ name: 'city', type: 'text', required: true }],
        },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      label: 'Contact',
      fields: [
        { name: 'primaryPhone', type: 'text', defaultValue: '+91 93445 55508', required: true },
        { name: 'primaryPhoneE164', type: 'text', defaultValue: '+919344555508', required: true },
        { name: 'whatsappNumber', type: 'text', defaultValue: '919344555508', required: true, admin: { description: 'Digits with country code, e.g. 919344555508' } },
        { name: 'whatsappMessage', type: 'textarea', defaultValue: 'Hi Jacob Design Studio, I would like to discuss my interior project. Can you share a design consultation and quote?' },
        { name: 'email', type: 'text', defaultValue: 'info.jacobdesignstudio@gmail.com', required: true },
        { name: 'addressLines', type: 'text', hasMany: true, defaultValue: ['10/177K, Family Plaza', 'Colachel Main Road, Pambanvilai', 'Nagercoil, Kanyakumari, Tamil Nadu 629201'] },
        { name: 'mapsUrl', type: 'text', defaultValue: 'https://www.google.com/maps/place/?q=place_id:ChIJM6YOOlHxBDsRG4bmm_dA5dM' },
        { name: 'hours', type: 'text', defaultValue: 'Mon–Sat: 9:30 AM – 7:00 PM · Sunday: By appointment' },
      ],
    },
    {
      name: 'socials',
      type: 'group',
      label: 'Social links',
      fields: [
        { name: 'instagram', type: 'text', defaultValue: 'https://www.instagram.com/jacobdesignstudio2021' },
        { name: 'facebook', type: 'text' },
        { name: 'youtube', type: 'text' },
        { name: 'linkedin', type: 'text' },
      ],
    },
    {
      name: 'trustStats',
      type: 'array',
      label: 'Trust stats (hero / trust bar)',
      admin: { description: 'Facts you can stand behind, e.g. years serving Nagercoil, spaces delivered, handover days, warranty years and the 3D Design Lookbook.' },
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
        { name: 'note', type: 'text', admin: { description: 'Optional basis / as-of note.' } },
      ],
    },
    {
      name: 'analytics',
      type: 'group',
      label: 'Analytics & marketing',
      fields: [
        { name: 'ga4Id', type: 'text', admin: { description: 'G-XXXXXXX' } },
        { name: 'gtmId', type: 'text', admin: { description: 'GTM-XXXXXXX' } },
        { name: 'metaPixelId', type: 'text' },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO defaults',
      fields: [
        { name: 'defaultTitle', type: 'text', defaultValue: 'Jacob Design Studio | Interior Designers & Builders in Nagercoil' },
        { name: 'titleTemplate', type: 'text', defaultValue: '%s | Jacob Design Studio' },
        { name: 'defaultDescription', type: 'textarea', defaultValue: 'Jacob Design Studio is a full-service interior design and build studio in Nagercoil, Kanyakumari. We design and build homes, modular kitchens, wardrobes, offices and commercial interiors with a personalised 3D Design Lookbook.' },
        { name: 'defaultOgImage', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
