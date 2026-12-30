/**
 * Relevant room imagery for the room-by-room package inclusions on /offers.
 * Static, optimized photographs in public/jds/rooms (credits in rooms/manifest.json).
 */
const ROOM_IMAGE_BY_ANCHOR: Record<string, string> = {
  'design-lookbook': '/jds/rooms/lookbook.jpg',
  foyer: '/jds/rooms/foyer.jpg',
  'living-room': '/jds/rooms/living-room.jpg',
  'dining-room': '/jds/rooms/dining-room.jpg',
  'master-bedroom': '/jds/rooms/master-bedroom.jpg',
  'kids-bedroom': '/jds/rooms/kids-bedroom.jpg',
  'guest-bedroom': '/jds/rooms/guest-bedroom.jpg',
  'modular-kitchen': '/jds/rooms/modular-kitchen.jpg',
  'site-execution-handover': '/jds/rooms/site-execution.jpg',
  'finishes-handover': '/jds/rooms/handover.jpg',
  'finishes-styling-handover': '/jds/rooms/styling.jpg',
  'kitchen-accessories': '/jds/rooms/modular-kitchen.jpg',
}

/** Fallback match by room name when an admin enters a custom anchor or room name. */
export function packageRoomImage(anchor?: string | null, name?: string | null): string | null {
  const key = (anchor || '').trim().toLowerCase()
  if (key && ROOM_IMAGE_BY_ANCHOR[key]) return ROOM_IMAGE_BY_ANCHOR[key]
  const n = (name || '').trim().toLowerCase()
  if (!n) return null
  if (/lookbook|design/.test(n)) return ROOM_IMAGE_BY_ANCHOR['design-lookbook']
  if (/foyer|entry/.test(n)) return ROOM_IMAGE_BY_ANCHOR.foyer
  if (/kids|child/.test(n)) return ROOM_IMAGE_BY_ANCHOR['kids-bedroom']
  if (/guest/.test(n)) return ROOM_IMAGE_BY_ANCHOR['guest-bedroom']
  if (/master|bedroom/.test(n)) return ROOM_IMAGE_BY_ANCHOR['master-bedroom']
  if (/dining/.test(n)) return ROOM_IMAGE_BY_ANCHOR['dining-room']
  if (/living/.test(n)) return ROOM_IMAGE_BY_ANCHOR['living-room']
  if (/kitchen/.test(n)) return ROOM_IMAGE_BY_ANCHOR['modular-kitchen']
  if (/styling|finish/.test(n)) {
    if (/styling/.test(n)) return ROOM_IMAGE_BY_ANCHOR['finishes-styling-handover']
    return ROOM_IMAGE_BY_ANCHOR['finishes-handover']
  }
  if (/execution|site|install/.test(n)) return ROOM_IMAGE_BY_ANCHOR['site-execution-handover']
  if (/handover|hand over/.test(n)) return ROOM_IMAGE_BY_ANCHOR['finishes-handover']
  return null
}
