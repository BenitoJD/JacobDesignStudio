'use client'

import { ChevronDown } from 'lucide-react'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { useState } from 'react'
import { cn } from '@/lib/format'

export type ProjectFilterGroup = {
  label: string
  allHref: string
  allActive: boolean
  options: { label: string; href: string; active: boolean }[]
}

const pill = (selected: boolean) =>
  cn(
    'inline-flex h-11 items-center rounded-[3px] border px-3 text-[12px] font-medium transition-colors duration-300 min-[992px]:px-4 min-[992px]:text-[13px]',
    selected
      ? 'border-[#123B44] bg-[#123B44] text-white'
      : 'border-[#D6E4E8] bg-white text-[#33474D] hover:border-[#123B44]/40 hover:bg-[#E3F0F4] hover:text-[#123B44]',
  )

/**
 * Compact project filters: single-row/wrapping chips from 992px, collapsed behind
 * a Filters toggle on smaller screens so they do not push the showcase down.
 */
export function ProjectFilters({
  groups,
  activeCount,
}: {
  groups: ProjectFilterGroup[]
  activeCount: number
}) {
  const [open, setOpen] = useState(false)
  if (!groups.length) return null

  return (
    <div className="container-page my-1 min-[992px]:my-[6px]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="project-filters"
        className="inline-flex h-11 items-center gap-1.5 rounded-[3px] border border-[#123B44] bg-white px-3 text-[13px] font-medium text-[#123B44] transition-colors hover:bg-[#E3F0F4] min-[992px]:hidden"
      >
        Filters{activeCount ? ` (${activeCount})` : ''}
        <ChevronDown
          className={cn('size-4 transition-transform duration-300', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>
      <div
        id="project-filters"
        className={cn(
          'mt-3 flex-wrap items-center gap-x-5 gap-y-3 min-[992px]:mt-0 min-[992px]:flex min-[992px]:gap-y-2',
          open ? 'flex' : 'hidden',
        )}
      >
        {groups.map((group) => (
          <div key={group.label} className="flex w-full min-w-0 flex-wrap items-center gap-2 min-[992px]:w-auto">
            <span className="w-full whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.12em] text-muted min-[992px]:w-auto min-[992px]:shrink-0">
              {group.label}
            </span>
            <Link href={group.allHref} className={pill(group.allActive)}>
              All
            </Link>
            {group.options.map((opt) => (
              <Link key={opt.label} href={opt.href} className={pill(opt.active)}>
                {opt.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
