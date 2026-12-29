export type DesignStep = {
  label: string
  lines: readonly [string, string]
  description: string
}

export const DESIGN_STEPS: DesignStep[] = [
  {
    label: 'Discovery & site visit',
    lines: ['Discovery &', 'site visit'],
    description:
      'We start with a conversation about how you live or work, then visit your site across Nagercoil, Kanyakumari district or Tirunelveli to measure rooms, check light, plumbing and structure, and agree the scope and budget.',
  },
  {
    label: 'Design Lookbook & 3D renders',
    lines: ['Design Lookbook', '& 3D renders'],
    description:
      'You receive a personalised Design Lookbook: 3D renders of your actual rooms, material and finish boards, a room-by-room layout and an itemised transparent quote to approve before work begins.',
  },
  {
    label: 'Material selection & transparent quote',
    lines: ['Material selection', '& transparent quote'],
    description:
      'Choose laminates, acrylic, PU, veneer, hardware, counters and lighting at our Nagercoil studio material library. Every line is itemised in writing, with no hidden costs.',
  },
  {
    label: 'Build, supervision & quality checks',
    lines: ['Build, supervision', '& quality checks'],
    description:
      'Our in-house team builds your project while a project supervisor checks measurements, fittings, finishes and safety at each stage, with regular photo updates on WhatsApp.',
  },
  {
    label: 'Styling & handover',
    lines: ['Styling &', 'handover'],
    description:
      'We finish with styling, a joint walkthrough and a snag list cleared before handover. You receive care guides, warranty documents and after-handover support.',
  },
]
