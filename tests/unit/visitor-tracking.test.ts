import { describe, expect, it } from 'vitest'
import {
  buildEstimateDraft,
  buildQuizDraft,
  detectClient,
  extractAttribution,
  isBotUserAgent,
  sanitizeQuantities,
  sanitizeQuizAnswers,
} from '@/lib/visitor-tracking'
import { QUIZ_QUESTIONS } from '@/lib/quiz'

describe('visitor tracking helpers', () => {
  it('sanitizes price-calculator quantities against the published rate list', () => {
    const quantities = sanitizeQuantities({
      'l-shape-kitchen': '2',
      'tall-unit': ' 1.5 ',
      'parallel-kitchen': 'abc',
      'island-kitchen': '-3',
      'unknown-item': '5',
      'straight-kitchen': '0',
      '__proto__': '4',
    })
    expect(quantities).toEqual({ 'l-shape-kitchen': '2', 'tall-unit': '1.5' })
  })

  it('computes the estimate draft total and summary server-side', () => {
    const draft = buildEstimateDraft({ 'l-shape-kitchen': '2', 'tall-unit': '1.5' })
    expect(draft).not.toBeNull()
    // L-Shape Kitchen ₹2,100 × 2 + Tall Unit ₹1,750 × 1.5 = ₹6,825
    expect(draft?.total).toBe(6825)
    expect(draft?.itemCount).toBe(2)
    expect(draft?.summary).toContain('₹6,825')
    expect(buildEstimateDraft({})).toBeNull()
    expect(buildEstimateDraft({ 'unknown-item': '9' })).toBeNull()
  })

  it('validates finish-finder answers as a sequential prefix', () => {
    expect(sanitizeQuizAnswers([0, 1, 99, 0])).toEqual([0, 1])
    expect(sanitizeQuizAnswers(['0', 1] as unknown as number[])).toEqual([])
    expect(buildQuizDraft([])).toBeNull()

    const partial = buildQuizDraft([0, 0])
    expect(partial?.completed).toBe(false)
    expect(partial?.style).toBeNull()
    expect(partial?.step).toBe(2)

    // Choose the option each question scores highest for Contemporary (every question has one).
    const completeAnswers = QUIZ_QUESTIONS.map((q) => {
      const idx = q.options.findIndex((o) => o.scores.Contemporary === 3)
      return idx >= 0 ? idx : 0
    })
    const complete = buildQuizDraft(completeAnswers)
    expect(complete?.completed).toBe(true)
    expect(complete?.style).toBe('Contemporary')
    expect(complete?.summary).toContain('Contemporary')
  })

  it('extracts first-touch attribution and ignores internal referrers', () => {
    const attr = extractAttribution({
      url: 'https://jacobdesignstudio.com/estimate?utm_source=google&utm_medium=cpc&utm_campaign=interiors&utm_term=interiors+nagercoil&utm_content=ad1&gclid=abc123&fbclid=fb456',
      referrer: 'https://www.google.com/search?q=interiors',
      host: 'jacobdesignstudio.com',
    })
    expect(attr).toMatchObject({
      utmSource: 'google',
      utmMedium: 'cpc',
      utmCampaign: 'interiors',
      utmTerm: 'interiors nagercoil',
      utmContent: 'ad1',
      gclid: 'abc123',
      fbclid: 'fb456',
      referrer: 'https://www.google.com/search?q=interiors',
    })

    const internal = extractAttribution({
      url: 'https://jacobdesignstudio.com/products',
      referrer: 'https://jacobdesignstudio.com/',
      host: 'jacobdesignstudio.com',
    })
    expect(internal.referrer).toBeUndefined()
  })

  it('classifies devices, browsers and bots from user agents', () => {
    const android = detectClient(
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
    )
    expect(android).toEqual({ device: 'mobile', browser: 'Chrome', os: 'Android' })

    const mac = detectClient(
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15',
    )
    expect(mac).toEqual({ device: 'desktop', browser: 'Safari', os: 'macOS' })

    expect(isBotUserAgent('Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)')).toBe(true)
    expect(isBotUserAgent('Mozilla/5.0 (compatible; WhatsApp/2.23.20)')).toBe(true)
    expect(isBotUserAgent(android ? 'Mozilla/5.0 Chrome/126.0.0.0 Mobile Safari/537.36' : '')).toBe(false)
    expect(isBotUserAgent('')).toBe(true)
  })
})
