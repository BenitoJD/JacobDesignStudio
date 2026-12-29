export const PROCESS_STEPS = [
  {
    title: 'Discovery & consultation',
    description: 'Tell us about your home, rooms, style and timeline. Book a free consultation or share your floor plan and inspiration.',
  },
  {
    title: 'Design Lookbook & quote',
    description: 'We design your rooms with 3D renders, material and finish boards and an itemised transparent quote. Nothing is built until you approve.',
  },
  {
    title: 'Craft & build in our studio',
    description: 'Modular kitchens, wardrobes, panelling and furniture are crafted and finished by our team with quality checks at every stage.',
  },
  {
    title: 'Site installation & quality checks',
    description: 'Our installation team fits every unit with clean finishing, coordinates electrical and plumbing, and runs a final quality walkthrough.',
  },
  {
    title: 'Styling & handover',
    description: 'We style the space, hand over care guides and your warranty, and stay available for post-handover support across Nagercoil, Kanyakumari and Tirunelveli.',
  },
]

export function ProcessSteps({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <ol className="grid gap-7 min-[576px]:grid-cols-2 min-[576px]:gap-x-6 min-[992px]:grid-cols-5 min-[992px]:gap-4">
      {PROCESS_STEPS.map((step, i) => (
        <li key={step.title} className={i === PROCESS_STEPS.length - 1 ? 'relative min-[576px]:col-span-2 min-[992px]:col-span-1' : 'relative'}>
          <div className="flex items-center gap-3 min-[992px]:flex-col min-[992px]:items-start">
            <span
              className={
                tone === 'dark'
                  ? 'grid size-10 shrink-0 place-items-center rounded-full border border-brass-light/40 font-display text-lg text-brass-light'
                  : 'grid size-10 shrink-0 place-items-center rounded-full border border-brass/50 bg-card font-display text-lg text-brass-dark'
              }
            >
              {i + 1}
            </span>
            {i < PROCESS_STEPS.length - 1 ? (
              <span className={tone === 'dark' ? 'hidden h-px flex-1 bg-canvas/15 min-[992px]:block' : 'hidden h-px flex-1 bg-line min-[992px]:block'} aria-hidden="true" />
            ) : null}
          </div>
          <h3 className={tone === 'dark' ? 'mt-3 font-display text-lg text-canvas min-[992px]:mt-4' : 'mt-3 font-display text-lg text-ink min-[992px]:mt-4'}>{step.title}</h3>
          <p className={tone === 'dark' ? 'mt-1.5 text-sm leading-relaxed text-canvas/65' : 'mt-1.5 text-sm leading-relaxed text-body'}>{step.description}</p>
        </li>
      ))}
    </ol>
  )
}
