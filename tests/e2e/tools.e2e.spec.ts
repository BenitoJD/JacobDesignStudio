import { expect, test } from '@playwright/test'
import { cleanupE2EData, trackErrors } from '../helpers/e2e'
import { TEST_PREFIX, testPayload, uniqueIp, uniquePhone } from '../helpers/test-payload'

test.use({ extraHTTPHeaders: { 'x-forwarded-for': uniqueIp('173') } })

test.describe('Conversion tools: estimator, style quiz, gallery, filters, search & guides', () => {
  test.afterAll(async () => {
    await cleanupE2EData()
  })

  test('package selector: choosing an offer updates the total, WhatsApp text and reset', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/estimate', { waitUntil: 'networkidle' })
    const aside = page.locator('main aside')
    await expect(aside).toContainText('₹0')

    await page.getByRole('button', { name: /Essential Interiors/ }).click()
    await expect(aside).toContainText('₹5.99 Lac')
    await expect(aside).toContainText('₹8.49 Lac')
    await expect(aside).toContainText('You save ₹2.5 Lac')

    const waHref = await aside.getByRole('link', { name: /Send package enquiry on WhatsApp/ }).getAttribute('href')
    expect(decodeURIComponent(waHref || '')).toContain('Essential Interiors package (₹5.99 Lac for 2 BHK)')

    await page.getByRole('button', { name: /Premium Interiors/ }).click()
    await expect(aside).toContainText('₹10.99 Lac')
    await expect(aside).toContainText('₹15.49 Lac')

    await aside.getByRole('button', { name: /Clear selection/ }).click()
    await expect(aside).toContainText('₹0')
    expect(errors).toEqual([])
  })

  test('package selector: Luxe shows its offer, savings and fixed-scope copy; no per-sq.ft rates anywhere', async ({ page }) => {
    await page.goto('/estimate', { waitUntil: 'networkidle' })
    const aside = page.locator('main aside')
    await page.getByRole('button', { name: /Luxe Interiors/ }).click()
    await expect(aside).toContainText('₹15.99 Lac')
    await expect(aside).toContainText('₹22.99 Lac')
    await expect(aside).toContainText('You save ₹7 Lac')
    await expect(page.locator('main')).not.toContainText('/ sq.ft')
    await expect(page.locator('main')).not.toContainText('₹1,499')
  })

  test('style quiz: coastal answers produce Coastal, result CTA creates a quiz lead, retake resets', async ({ page }) => {
    test.setTimeout(90000)
    await page.goto('/style-quiz', { waitUntil: 'networkidle' })
    const answers = [
      'On a breezy sofa with sea-coloured cushions and open windows',
      'Sea-breeze whites, aqua and sand',
      'Moisture-resistant boards with easy-clean laminates',
      'Breezy whites and aqua kitchen with easy-clean counters and moisture-proof wardrobes',
      'Airy daylight with sheer curtains and a cool sea breeze',
      'We live near the coast and want cool, breezy, easy-care rooms',
    ]
    for (const [i, label] of answers.entries()) {
      await expect(page.getByText(`Question ${i + 1} of 6`)).toBeVisible()
      await page.getByRole('button', { name: new RegExp(label) }).click()
    }
    await expect(page.getByText('Your interior style', { exact: true })).toBeVisible()
    await expect(page.locator('h2', { hasText: 'Coastal' }).first()).toBeVisible()
    await expect(page.locator('main')).toContainText('Retake style quiz')

    // Result CTA reveals the compact lookbook quote form
    await page.getByRole('button', { name: /Get my personalised lookbook/ }).first().click()
    const form = page.locator('#quiz-lead-form form')
    await expect(form).toBeVisible()
    await page.waitForTimeout(1300) // respect the 1.2s anti-bot timing window
    const phone = uniquePhone()
    await form.locator('input[name="name"]').fill(`${TEST_PREFIX} Quiz`)
    await form.locator('input[name="phone"]').fill(phone)
    await form.locator('input[name="consent"]').check()
    await form.locator('button[type="submit"]').click()
    await expect(page.locator('#quiz-lead-form').getByText('Thank you, TST-QA!')).toBeVisible({ timeout: 15000 })

    const payload = await testPayload()
    const leads = await payload.find({ collection: 'leads', where: { phone: { equals: `+91${phone}` } }, limit: 1, depth: 0 })
    expect(leads.docs[0]?.source).toBe('style_quiz')
    expect(leads.docs[0]?.interestLabel).toBe('Style quiz: Coastal')
    expect((leads.docs[0]?.estimateSnapshot as { style?: string })?.style).toBe('Coastal')

    // Retake resets to question 1
    await page.getByRole('button', { name: /Retake style quiz/ }).click()
    await expect(page.getByText('Question 1 of 6')).toBeVisible()
  })

  test('gallery: filters narrow results, stay URL-synced, lightbox supports keyboard navigation', async ({ page }) => {
    await page.goto('/gallery', { waitUntil: 'networkidle' })
    const count = page.locator('main p[aria-live="polite"]')
    await expect(count).toContainText('Showing 16 of 30 photos')

    // Room filter: Kitchen
    await page.getByRole('button', { name: 'Kitchen', exact: true }).click()
    await expect(count).toContainText('Showing 5 of 5 photos (filtered)')
    await expect(page).toHaveURL(/room=Kitchen/)

    // Lightbox arrows
    await page.locator('main ul li button').first().click()
    const dialog = page.getByRole('dialog', { name: 'Photo viewer' })
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText('1 / 5')
    await dialog.getByRole('button', { name: 'Next photo' }).click()
    await expect(dialog).toContainText('2 / 5')
    await dialog.getByRole('button', { name: 'Previous photo' }).click()
    await expect(dialog).toContainText('1 / 5')
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()

    // Combine with style filter
    await page.getByRole('button', { name: 'Warm Minimal', exact: true }).click()
    await expect(count).toContainText('Showing 1 of 1 photos (filtered)')
    await expect(page).toHaveURL(/style=Warm\+Minimal/)

    // Reset room via "All" chip, then toggle style off to clear all filters
    await page.getByRole('button', { name: 'All', exact: true }).first().click()
    await expect(page).toHaveURL(/style=Warm\+Minimal/)
    await page.getByRole('button', { name: 'Warm Minimal', exact: true }).click()
    await expect(count).toContainText('Showing 16 of 30 photos')
    await expect(page).not.toHaveURL(/room=|style=/)

    // Keyboard navigation inside the lightbox
    await page.locator('main ul li button').first().click()
    await expect(dialog).toContainText('1 / 30')
    await page.keyboard.press('ArrowRight')
    await expect(dialog).toContainText('2 / 30')
    await page.keyboard.press('ArrowLeft')
    await expect(dialog).toContainText('1 / 30')
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })

  test('projects: style & city filters combine, empty state offers a reset', async ({ page }) => {
    await page.goto('/projects', { waitUntil: 'networkidle' })
    await expect(page.locator('main')).toContainText('Warm Minimal 3 BHK Family Home in Nagercoil')
    await expect(page.locator('main')).toContainText('Compact Kitchen Makeover in Kanyakumari')
    await page.locator('main').getByRole('link', { name: 'Warm Minimal', exact: true }).click()
    await expect(page).toHaveURL(/style=Warm\+Minimal/)
    await expect(page.locator('main')).toContainText('Warm Minimal 3 BHK Family Home in Nagercoil')
    await expect(page.locator('main')).not.toContainText('Compact Kitchen Makeover in Kanyakumari')
    await page.locator('main').getByRole('link', { name: 'Trivandrum', exact: true }).click()
    await expect(page).toHaveURL(/city=Trivandrum/)
    await expect(page.getByText('No projects match those filters yet.')).toBeVisible()
    await page.getByRole('link', { name: 'Clear filters' }).click()
    await expect(page).toHaveURL(/\/projects$/)
    await expect(page.locator('main')).toContainText('Warm Minimal 3 BHK Family Home in Nagercoil')
  })

  test('search: results → destination, empty state, suggestions & browse cards', async ({ page }) => {
    await page.goto('/search', { waitUntil: 'networkidle' })
    await expect(page).toHaveURL(/\/search/)
    await expect(page.getByRole('heading', { name: 'What does your space need?' })).toBeVisible()

    await page.locator('#site-search').fill('kitchen')
    await page.getByRole('button', { name: 'Search', exact: true }).click()
    await expect(page).toHaveURL(/\/search\?q=kitchen/)
    await expect(page.locator('main')).toContainText(/results? for/i)
    await expect(page.getByRole('heading', { name: 'Package offers' })).toBeVisible()
    await expect(page.getByText('Essential Interiors', { exact: true }).first()).toBeVisible()
    await page.locator('main a[href="/offers#package-essential-interiors"]').first().click()
    await expect(page).toHaveURL(/\/offers#package-essential-interiors$/)

    // No-result state with recovery suggestions
    await page.goto('/search?q=zzqqxx', { waitUntil: 'networkidle' })
    await expect(page.getByRole('heading', { name: 'No matches for “zzqqxx”' })).toBeVisible()
    await page.getByRole('link', { name: 'Modular kitchen', exact: true }).first().click()
    await expect(page).toHaveURL(/\/search\?q=Modular/)
    await expect(page.locator('main')).toContainText(/results? for “Modular kitchen”/i)
  })

  test('blog: category filtering, quick-answer GEO blocks and FAQ accordion', async ({ page }) => {
    await page.goto('/blog', { waitUntil: 'networkidle' })
    await page.getByRole('link', { name: 'Cost & Finance', exact: true }).first().click()
    await expect(page).toHaveURL(/\/blog\/category\/cost-finance$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Cost & Finance')
    await page.getByRole('link', { name: /Interior Design Cost in Nagercoil/ }).first().click()
    await expect(page).toHaveURL(/\/blog\/interior-design-cost-nagercoil-2026$/)
    await expect(page.getByText('Quick answer', { exact: true })).toBeVisible()
    await expect(page.getByText('Key takeaways', { exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Frequently asked questions' })).toBeVisible()

    // FAQ accordion expands
    const faq = page.locator('details', { hasText: 'How much does interior design cost in Nagercoil?' }).first()
    await faq.locator('summary').click()
    await expect(faq.locator('p')).toBeVisible()
    await expect(faq.locator('p')).toContainText('₹5.99 Lac')
  })
})
