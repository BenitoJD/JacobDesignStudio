import Image from 'next/image'
import { Accordion } from '@/components/ui/Accordion'
import { cn } from '@/lib/format'
import { packageRoomImage } from '@/lib/package-room-images'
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

function RoomItemRow({ item }: { item: PackageRoomItemView }) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 border-b border-[#D6E4E8] pb-3 last:border-b-0 last:pb-0 min-[576px]:grid-cols-[auto_minmax(0,1fr)_auto]">
      <span
        className={cn(
          'order-1 mt-[1px] inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]',
          TYPE_CLASS[item.inclusionType],
        )}
      >
        {TYPE_LABEL[item.inclusionType]}
      </span>
      {item.qty ? (
        <span className="order-2 justify-self-end text-right text-[12px] leading-[18px] text-[#5F7479] min-[576px]:order-3 min-[576px]:max-w-[150px] min-[576px]:text-[13px]">
          {item.qty}
        </span>
      ) : null}
      <div className={cn('order-3 col-span-2 min-w-0 min-[576px]:order-2 min-[576px]:col-span-1', !item.qty && 'min-[576px]:col-span-2')}>
        <p className="text-[14px] font-medium leading-[20px] text-[#0B2228] min-[576px]:text-[15px]">{item.name}</p>
        {item.brand ? <p className="mt-1 text-[12px] leading-[18px] text-[#5F7479]">Brand: {item.brand}</p> : null}
        {item.warrantyNote ? <p className="mt-1 text-[12px] leading-[18px] text-[#5F7479]">{item.warrantyNote}</p> : null}
        {item.inclusionType !== 'included' ? (
          <p className="mt-1 text-[12px] leading-[18px] text-[#5F7479]">Quoted separately in your written quote.</p>
        ) : null}
      </div>
    </li>
  )
}

/** Room-by-room inclusions accordion for one package, with relevant room photography on every room. */
export function PackageInclusions({ pkg }: { pkg: PackageView }) {
  return (
    <Accordion
      name={`package-${pkg.slug}-inclusions`}
      variant="dl"
      defaultFirst
      items={pkg.rooms.map((room, index) => {
        const image = packageRoomImage(room.anchor, room.name)
        return {
          id: room.anchor ? `${pkg.slug}-${room.anchor}` : `${pkg.slug}-room-${index}`,
          question: (
            <span className="flex w-full min-w-0 items-center gap-2 min-[390px]:gap-3">
              {image ? (
                <span className="relative block h-[40px] w-[52px] shrink-0 overflow-hidden rounded-[5px] bg-[#0B2228] ring-1 ring-[#123B44]/10 min-[390px]:h-[44px] min-[390px]:w-[60px] min-[576px]:h-[54px] min-[576px]:w-[76px]">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="64px"
                    quality={68}
                    className="object-cover"
                  />
                </span>
              ) : null}
              <span className="min-w-0 flex-1">{room.name}</span>
            </span>
          ),
          answer: (
            <div className="text-left">
              {image ? (
                <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-[4px] bg-[#0B2228]">
                  <Image
                    src={image}
                    alt={`${room.name} interiors — ${pkg.title} package inclusion`}
                    fill
                    sizes="(min-width: 992px) 560px, 100vw"
                    quality={68}
                    className="object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06161B]/35 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
              ) : null}
              {room.note ? <p className="mb-3 text-[13px] leading-[20px] text-[#5F7479] min-[576px]:text-[14px]">{room.note}</p> : null}
              <ul className="space-y-3">
                {room.items.map((item, itemIndex) => (
                  <RoomItemRow key={`${item.name}-${itemIndex}`} item={item} />
                ))}
              </ul>
            </div>
          ),
        }
      })}
    />
  )
}
