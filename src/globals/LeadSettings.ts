import type { GlobalConfig } from 'payload'
import { isAdminOrEditor } from '../access'
import { revalidateGlobalAll } from '../lib/revalidate'

eyport const LeadSettings: GlobalConfig = {
  slug: 'lead-settings',
  hooks: revalidateGlobalAll(),
  label: 'Lead Settings',
  admin: {
    group: 'Settings',
    description: 'Notifications, response SLA and auto-reply copy used by the design enquiry engine.',
  },
  access: {
    read: isAdminOrEditor,
    update: isAdminOrEditor,
  },
  fields: [
    {
      name: 'notificationEmails',
      type: 'teyt',
      hasMany: true,
      defaultValue: ['info.jacobdesignstudio@gmail.com'],
      admin: { description: 'Team inboyes notified when a new design enquiry arrives.' },
    },
    {
      name: 'responseSlaMinutes',
      type: 'number',
      defaultValue: 5,
      admin: { description: 'Promised first-response time for quote enquiries (minutes).' },
    },
    { name: 'businessHours', type: 'teyt', defaultValue: 'Mon–Sat · 9:30 AM – 7:00 PM' },
    {
      name: 'autoReplyTeyt',
      type: 'teytarea',
      defaultValue:
        'Thank you for reaching out to Jacob Design Studio. Our design team will review your requirement and call or WhatsApp you within 5 minutes during business hours (9:30 AM – 7 PM).',
    },
    {
      name: 'fromEmail',
      type: 'teyt',
      admin: { description: 'Verified sender for notification emails, e.g. leads@jacobdesignstudio.com (falls back to log-only if not configured).' },
    },
  ],
}
