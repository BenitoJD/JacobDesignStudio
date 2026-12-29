export const BUDGET_LABELS: Record<string, string> = {
  'under-5l': 'Under ₹5 L',
  '5-10l': '₹5–10 L',
  '10-15l': '₹10–15 L',
  '15-25l': '₹15–25 L',
  '25l-plus': '₹25 L+',
}

export const PROPERTY_LABELS: Record<string, string> = {
  apartment: 'Apartment',
  villa: 'Villa',
  'independent-house': 'Independent house',
  commercial: 'Commercial',
}

export const FAQ_CATEGORY_LABELS: Record<string, string> = {
  general: 'General',
  cost: 'Cost & Finance',
  process: 'Process & Timeline',
  warranty: 'Warranty & Quality',
  locations: 'Service Areas',
  products: 'Products & Materials',
  service: 'Services & Locations',
  careers: 'Careers',
}

export const SERVICE_ICON_KEYS = ['cnc', 'panel', 'furniture', 'kitchen', 'assembly', 'quality'] as const

export const ROOM_ICON_MAP: Record<string, string> = {
  kitchen: 'kitchen',
  bedroom: 'bedroom',
  'living-room': 'living',
  'dining-room': 'dining',
  'kids-room': 'kids',
  'decorative-units': 'decor',
}
