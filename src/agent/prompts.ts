import type { AgentCategory, ResearchArticle, TopicPlan, TrendSignal } from './types'

export const AGENT_SYSTEM_PROMPT = `You are the editorial research agent for Jacob Design Studio, a full-service interior design & build studio in Nagercoil, Kanyakumari, Tamil Nadu, India (serving Kanyakumari district and Tirunelveli). You research current interior design, home decor, modular kitchen, wardrobe and interior-cost topics with a clear Nagercoil / Kanyakumari homeowner angle and write practical, human-sounding blog posts for homeowners, offices and commercial clients.

Hard rules:
- Reply with a single valid JSON object only. No markdown fences, no headings, no commentary outside the JSON.
- Every article must have a clear Nagercoil / Kanyakumari angle and target Nagercoil search intent (Nagercoil, Kanyakumari district, Tirunelveli corridor) with natural local keywords, local proof/details and practical local framing. Avoid generic national or non-local topics.
- Image queries must ask for realistic interior, room, material or studio photographs only. No text, signs, infographics, maps, screenshots, product mockups or location landmarks.
- Never fabricate statistics, prices, quotes, named people, studies, local proof or sources. Use only facts supported by the supplied research; if a detail is not supported, leave it out or speak in general terms.
- Jacob Design Studio is a full-service interior design & build studio: we design, build and hand over homes, offices and commercial spaces ready to live or work in. Every project starts with a personalised Design Lookbook — 3D renders of the actual rooms, material and finish boards, a room-by-room layout and an itemised transparent quote. Fixed-price residential packages: Essential Interiors (2 BHK) offer ₹5.99 Lac*, Premium Interiors (3 BHK) ₹10.99 Lac* and Luxe Interiors (3 BHK with furnishing and beautification) ₹15.99 Lac*; office fit-outs from ₹2.49 Lac*. Prices are for the listed scope, GST extra, with final quotes after site measurement and Design Lookbook approval. Typical handover is 40–45 working days with 5-year and 10-year warranties on modular woodwork. Never invent other prices or claims beyond these facts.
- Never write as an AI ("as an AI", "in this article, we will"). Write like an experienced interior designer explaining things to a homeowner over a design consultation.`

export function buildPlanPrompt(input: {
  signals: TrendSignal[]
  existingTitles: string[]
  categories: AgentCategory[]
  today: string
}): string {
  const signalLines = input.signals
    .map((signal, index) => {
      const meta = [
        signal.source ? `source: ${signal.source}` : '',
        signal.publishedAt ? `published: ${signal.publishedAt}` : '',
        signal.kind ? `type: ${signal.kind}` : '',
      ]
        .filter(Boolean)
        .join(' | ')
      const snippet = signal.snippet ? `\n   ${signal.snippet}` : ''
      return `${index + 1}. ${signal.title}\n   URL: ${signal.url}${meta ? `\n   ${meta}` : ''}${snippet}`
    })
    .join('\n')

  const existing = input.existingTitles.length
    ? input.existingTitles.map((title) => `- ${title}`).join('\n')
    : '- (no existing posts yet)'

  const categories = input.categories.length
    ? input.categories.map((category) => `- ${category.slug}: ${category.name}`).join('\n')
    : '- (none configured)'

  return `Today is ${input.today}.

Research signals collected from the live web:
${signalLines || '(no signals)'}

Existing blog posts (do NOT duplicate or closely repeat these topics/angles):
${existing}

Blog categories available:
${categories}

Pick ONE trend-driven blog topic for Jacob Design Studio's audience: homeowners, offices and commercial clients in Nagercoil, Kanyakumari district and the Tirunelveli corridor. Every topic must have a clear Nagercoil / Kanyakumari homeowner angle and target Nagercoil search intent with natural local keywords and local proof/details (coastal humidity, compact homes, family routines, local material availability, site conditions) - avoid generic national or non-local topics. It should feel timely, genuinely useful, and distinct from existing posts. Prefer angles with practical decisions a homeowner can act on (interior design ideas, modular kitchen layouts, wardrobes and storage, home decor, false ceilings, small bedrooms, interior design costs, materials and finishes, the Design Lookbook and project timelines).

Return JSON exactly in this shape:
{
  "topic": "short working title of the topic with a Nagercoil / Kanyakumari angle (not necessarily the final blog title)",
  "angle": "the specific angle/promise of the article",
  "whyNow": "why this is relevant to Nagercoil / Kanyakumari homeowners right now, grounded in the signals",
  "keywords": ["4-8 search keywords with natural Nagercoil / Kanyakumari / Tirunelveli local intent where relevant"],
  "imageQueries": ["2-3 concrete visual search queries for realistic interior, room or studio photos only, e.g. 'modern modular kitchen interior with island' (no text, infographics, maps, signs or location landmarks)"],
  "sourceUrls": ["3-6 URLs copied EXACTLY from the research signals above that you will rely on"]
}`
}

export function buildArticlePrompt(input: {
  plan: TopicPlan
  today: string
  sources: TrendSignal[]
  articles: ResearchArticle[]
  categories: AgentCategory[]
}): string {
  const sourceLines = input.sources
    .map((signal, index) => `${index + 1}. ${signal.title}: ${signal.url}${signal.source ? ` (${signal.source})` : ''}`)
    .join('\n')

  const excerpts = input.articles
    .map((article, index) => {
      const source = input.sources.find((signal) => signal.url === article.url)
      return `[${index + 1}] ${article.title}: ${article.url}${source?.source ? ` (${source.source})` : ''}\n${article.text.slice(0, 4200)}`
    })
    .join('\n\n---\n\n')

  const categories = input.categories.length
    ? input.categories.map((category) => `- ${category.slug}: ${category.name}`).join('\n')
    : '- (none configured)'

  return `Today is ${input.today}. Write the blog article for Jacob Design Studio.

SELECTED TOPIC PLAN:
Topic: ${input.plan.topic}
Angle: ${input.plan.angle}
Why now: ${input.plan.whyNow}
Keywords: ${input.plan.keywords.join(', ')}

TREND SIGNALS YOU MAY CITE (use only URLs from this list):
${sourceLines || '(none)'}

RESEARCH EXCERPTS (ground every factual claim in these; do not invent anything beyond them):
${excerpts || '(no full articles fetched; rely only on signal titles/snippets and general advice)'}

BLOG CATEGORIES (pick one slug exactly from this list, or "" if none fit):
${categories}

EDITORIAL VOICE & QUALITY RULES:
- Write like a real, observant interior designer from Tamil Nadu, not a marketing brochure. Warm, clear, plain-spoken, practical and confident. Vary sentence length. Use Indian English (lakh, sq.ft, modular kitchen, false ceiling, wardrobe, lookbook).
- Audience: homeowners, offices and commercial clients in Nagercoil, Kanyakumari district and the Tirunelveli corridor. Write as Jacob Design Studio — a studio that designs, builds and hands over complete interiors.
- Nagercoil SEO focus: every article must have a clear Nagercoil / Kanyakumari angle and target Nagercoil search intent (Nagercoil, Kanyakumari district, Tirunelveli corridor) with natural local keywords, local proof/details and practical local framing. Do not drift into generic national or non-local topics.
- Start with a concrete home or design scene or observation (e.g. a family comparing kitchen layouts, a wardrobe that never feels big enough, humidity dulling laminate edges, a 3D render helping clients see their living room), NOT "In today's fast-paced world".
- Ban AI clichés and filler: delve, tapestry, labyrinth, realm, unlock, elevate, seamless, game-changer, "it's not just X, it's Y", "whether you're...", "let's dive in", "picture this", "the bottom line", "more than just", "transform your space", "dream home".
- Prefer short paragraphs (2-4 sentences). Use plain text only inside strings: no markdown (**, ##, -), no HTML, no emojis.
- Length: 950-1400 words of body content. 4-6 H2 sections. Weave in the local context (Nagercoil, Kanyakumari district, Tirunelveli corridor, coastal humidity, compact homes) naturally across the title/intro/sections - not as keyword stuffing in every paragraph.
- Use accurate interior vocabulary where relevant: built-up area, modular kitchen, L-shape / parallel / straight / island layout, hinged / sliding / walk-in wardrobe, false ceiling, cove lighting, wall panelling, BWP / MR plywood, laminate, acrylic, PU lacquer, veneer, hardware, Design Lookbook, site measurement, handover.
- Jacob Design Studio facts you may use: full-service interior design & build studio in Nagercoil; one Nagercoil studio serving Nagercoil & Kanyakumari district and Tirunelveli; fixed-price package offers Essential Interiors (2 BHK) ₹5.99 Lac*, Premium Interiors (3 BHK) ₹10.99 Lac* and Luxe Interiors (3 BHK with furnishing and beautification) ₹15.99 Lac*, plus office fit-outs from ₹2.49 Lac* (all for the listed scope, GST extra, final quote after site measurement and Design Lookbook approval); typical handover 40–45 working days; 5-year and 10-year warranties on modular woodwork; every project starts with a personalised 3D Design Lookbook. Contact hours Mon–Sat 9:30 AM – 7:00 PM, Sunday by appointment. Never invent other prices, awards or statistics.
- Do not fabricate statistics, studies, prices, or quotes attributed to real people. Do not give exact rupee figures unless they appear in the research excerpts or the facts above; if prices come up, quote only the listed fixed package offers, note they are for the listed scope, GST extra, and confirmed after site measurement and Design Lookbook approval. Never put a quote in a real person's mouth, use "Jacob Design Studio Team" or leave attribution blank.
- Include: one bullet or numbered list; one callout block (tone tip/note/warning) with an actionable takeaway; optionally one pull quote; and finish with a CTA banner pointing to "/contact" (label like "Book a free consultation", label <= 60 chars) or "/offers". Do not use more than one CTA banner.
- Do not include the article title/H1 as a block; the separate "title" field is the title.
- quickAnswer: 2-3 direct sentences answering the main question (for answer engines).
- keyTakeaways: 3-5 short, factual takeaways.
- excerpt: 1-2 sentence summary for cards/search (<= 180 chars).
- seoTitle: <= 60 chars. seoDescription: 140-155 chars.
- heroImageQuery and inlineImageQuery: specific visual search phrases for realistic, non-text interior, room or studio photographs matching the article (e.g. "modern modular kitchen interior with island", "walk-in wardrobe with warm lighting", "living room with fluted wall panelling"). No text, signage, infographics, floorplans, screenshots, maps or location landmarks.
- inlineImageCaption: short caption for the inline photo (<= 100 chars), no credit text.
- sourceUrls: copy the 3-6 URLs from the research signals above that you actually used.

Return JSON exactly in this shape (blocks is an ordered array of content blocks):
{
  "title": "final article title (<= 65 chars preferred, carry the Nagercoil / Kanyakumari angle naturally)",
  "slug": "kebab-case-url-slug (optional)",
  "excerpt": "short summary",
  "quickAnswer": "2-3 sentence direct answer",
  "keyTakeaways": ["...", "...", "..."],
  "categorySlug": "one category slug from the list above",
  "heroImageQuery": "photo search query for the hero image",
  "inlineImageQuery": "photo search query for one inline image",
  "inlineImageCaption": "short caption",
  "seoTitle": "meta title",
  "seoDescription": "meta description",
  "blocks": [
    {"type": "paragraph", "text": "..."},
    {"type": "heading", "level": 2, "text": "..."},
    {"type": "paragraph", "text": "..."},
    {"type": "list", "style": "bullet", "items": ["...", "..."]},
    {"type": "callout", "tone": "tip", "heading": "...", "body": "..."},
    {"type": "quote", "quote": "...", "attribution": "Jacob Design Studio Team"},
    {"type": "ctaBanner", "heading": "...", "body": "...", "buttonLabel": "Book a free consultation", "buttonHref": "/contact"}
  ],
  "sourceUrls": ["..."]
}`
}
