import { Accordion } from '@/components/ui/Accordion'
import { cn } from '@/lib/format'
import type { InclusionType, PackageRoomItemView, PackageView } from './packages'

const TYPE_LABEL: Record<InclusionType, string> = {
  included: 'Included',
  optional: 'Optional add-on',
  upgrade: 'Upgrade',
}

const TYPE_CLASS: Record<InclusionType, string> = {
  included: 'bg-[#E3F0F4] text-[#123B44]',
  optional: 'border border-[#C7DBE0] bg-white text-[#33474D]',
  upgrade: 'bg-[#BFE6F2] text-[#0B2228]',
}

function priceSuffix(value?: number | null): string {
  if (value === null || value === undefined) return ''
  return `₹${new Intl.NumberFormat('en-IN').format(value)} / sq.ft`
}

function RoomItemRow({ item }: { item: PackageRoomItemView }) {
  return (
    <li className="flex items-start justify-between gap-3 border-b border-[#D6E4E8] pb-3 last:border-b-0 last:pb-0">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              'inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]',
              TYPE_CLASS[item.inclusionType],
            )}
          >
            {TYPE_LABEL[item.inclusionType]}
          </span>
          <span className="text-[14px] font-medium leading-[20px] text-[#0B2228] min-[576px]:text-[15px]">{item.name}</span>
        </div>
        {item.addOnPrice !== null && item.addOnPrice !== undefined && item.inclusionType !== 'included' ? (
          <p className="mt-1 text-[12px] leading-[18px] text-[#5F7479]">Add-on: +{priceSuffix(item.addOnPrice)}</p>
        ) : null}
        {item.removalCredit !== null && item.removalCredit !== undefined && item.removalCredit > 0 ? (
          <p className="mt-1 text-[12px] leading-[18px] text-[#5F7479]">Removal credit: {priceSuffix(item.removalCredit)}</p>
        ) : null}
        {item.brand ? <p className="mt-1 text-[12px] leading-[18px] text-[#5F7479]">Brand: {item.brand}</p> : null}
        {item.warrantyNote ? <p className="mt-1 text-[12px] leading-[18px] text-[#5F7479]">{item.warrantyNote}</p> : null}
      </div>
      {item.qty ? (
        <span className="max-w-[110px] shrink-0 text-right text-[12px] leading-[18px] text-[#5F7479] min-[576px]:max-w-[180px] min-[576px]:text-[13px]">
          {item.qty}
        </span>
      ) : null}
    </li>
  )
}

/** Room-by-room inclusions accordion for one package. */
export function PackageInclusions({ pkg }: { pkg: PackageView }) {
  return (
    <Accordion
      name={`package-${pkg.slug}-inclusions`}
      variant="dl"
      defaultFirst
      items={pkg.rooms.map((room, index) => ({
        id: room.anchor ? `${pkg.slug}-${room.anchor}` : `${pkg.slug}-room-${index}`,
        question: room.name,
        answer: (
          <div>
            {room.note ? <p className="mb-3 text-[13px] leading-[20px] text-[#5F7479] min-[576px]:text-[14px]">{room.note}</p> : null}
            <ul className="space-y-3">
              {room.items.map((item, itemIndex) => (
                <RoomItemRow key={`${item.name}-${itemIndex}`} item={item} />
              ))}
            </ul>
          </div>
        ),
      }))}
    />
  )
}
