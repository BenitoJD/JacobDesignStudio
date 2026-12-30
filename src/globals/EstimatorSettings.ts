import type { GlobalConfig } from 'payload'
import { anyone, isAdminOrEditor } from '../access'
import { revalidateGlobalAll } from '../lib/revalidate'

export const EstimatorSettings: GlobalConfig = {
  slug: 'estimator-settings',
  hooks: revalidateGlobalAll(),
  label: 'Estimator Settings',
  admin: {
    group: 'Settings',
    description: 'Home-size factors, location factors and WhatsApp quote template used by the interior estimator.',
  },
  access: {
    read: anyone,
    update: isAdminOrEditor,
  },
  fields: [
    {
      name: 'bhkOptions',
      type: 'array',
      label: 'Home size options',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'factor', type: 'number', required: true, admin: { description: 'Legacy multiplier kept for older saved drafts; the public /estimate page now uses fixed package offers.' } },
      ],
      defaultValue: [
        { label: '1 BHK (approx. 600 sq.ft)', factor: 0.6 },
        { label: '2 BHK (approx. 1,000 sq.ft)', factor: 1 },
        { label: '3 BHK (approx. 1,500 sq.ft)', factor: 1.5 },
        { label: '4 BHK / Villa (approx. 2,500 sq.ft)', factor: 2.5 },
      ],
    },
    {
      name: 'cityOptions',
      type: 'array',
      label: 'Pickup / delivery zone factors',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'factor', type: 'number', required: true, admin: { description: 'Location factor for site logistics (e.g. 1.0 for Nagercoil, 1.04 for Kanyakumari)' } },
      ],
      defaultValue: [
        { name: 'Nagercoil', factor: 1 },
        { name: 'Kanyakumari', factor: 1.04 },
        { name: 'Tirunelveli', factor: 1.06 },
      ],
    },
    {
      name: 'emi',
      type: 'group',
      label: 'EMI assumptions',
      fields: [
        { name: 'downPaymentPercent', type: 'number', defaultValue: 20 },
        { name: 'annualInterestRate', type: 'number', defaultValue: 12, admin: { description: 'Percent per annum (reducing balance)' } },
        { name: 'tenureMonths', type: 'number', defaultValue: 36 },
      ],
    },
    {
      name: 'disclaimer',
      type: 'textarea',
      defaultValue:
        'Fixed package offers are for the listed room-by-room scope; GST extra. Electrical points, civil work, loose appliances and extra rooms are quoted separately. Final scope and price confirmed after site measurement and Design Lookbook approval.',
    },
    {
      name: 'whatsappTemplate',
      type: 'textarea',
      defaultValue:
        'Hi Jacob Design Studio, I built an interior estimate: {tier} for {bhk} in {city}. Indicative total: {total}. Please confirm the quote.',
      admin: { description: 'Placeholders: {tier} {bhk} {city} {total}' },
    },
  ],
}
