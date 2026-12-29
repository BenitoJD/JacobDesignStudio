import { expect, test } from '@playwright/test'
import { trackErrors } from '../helpers/e2e'

test.describe('Desktop navigation & footer', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('mega menu dropdowns (What We Do / Products) and primary links navigate correctly, then dismiss', async ({ page }) => {
    test.setTimeout(60_000)
    const errors = trackErrors(page)
    const nav = page.locator('header nav[aria-label="Primary"]')
    await page.goto('/', { waitUntil: 'networkidle' })

    const wwdBtn = nav.getByRole('button', { name: /^What We Do/i })
    await wwdBtn.hover()
    await expect(wwdBtn).toHaveAttribute('aria-expanded', 'true')
    await expect(page.locator('#desk-menu-wwd a')).toHaveCount(2)
    await page.locator('#desk-menu-wwd a[href="/design-and-build"]').click()
    await expect(page).toHaveURL(/\/design-and-build$/, { timeout: 15000 })
    await expect(page.getByRole('heading', { level: 1 })).toContainText('How Design & Build Works')
    await expect(page.locator('#desk-menu-wwd')).toBeHidden()

    await page.goto('/', { waitUntil: 'networkidle' })
    const productsBtn = nav.getByRole('button', { name: /^Products/i })
    await productsBtn.hover()
    await expect(productsBtn).toHaveAttribute('aria-expanded', 'true')
    const productLabels = (await page.locator('#desk-menu-products a').allTextContents()).map((t) => t.trim().toLowerCase())
    expect(productLabels).toEqual([
      'kitchen',
      'bedroom',
      'living room',
      'dining room',
      'decorative units',
      'kids room',
    ])
    await page.locator('#desk-menu-products a[href="/products/kitchen"]').click()
    await expect(page).toHaveURL(/\/products\/kitchen$/, { timeout: 15000 })
    await expect(page.locator('#desk-menu-products')).toBeHidden()

    await page.goto('/', { waitUntil: 'networkidle' })
    const visitLink = nav.getByRole('link', { name: /^locations$/i })
    await expect(visitLink).toHaveAttribute('href', '/locations')
    await visitLink.click()
    await expect(page).toHaveURL(/\/locations$/, { timeout: 15000 })

    await page.goto('/', { waitUntil: 'networkidle' })
    await nav.getByRole('link', { name: /^company$/i }).click()
    await expect(page).toHaveURL(/\/about$/, { timeout: 15000 })
    expect(errors).toEqual([])
  })

  test('primary nav links work and mark the active page', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const nav = page.locator('header nav[aria-label="Primary"]')
    await nav.getByRole('link', { name: /^offers$/i }).click()
    await expect(page).toHaveURL(/\/offers$/)
    await expect(nav.getByRole('link', { name: /^offers$/i })).toHaveAttribute('aria-current', 'page')

    await nav.getByRole('link', { name: /^gallery$/i }).click()
    await expect(page).toHaveURL(/\/gallery$/)
    await expect(nav.getByRole('link', { name: /^gallery$/i })).toHaveAttribute('aria-current', 'page')

    await nav.getByRole('link', { name: /^blogs$/i }).click()
    await expect(page).toHaveURL(/\/blog$/)

    // Products trigger exposes the current section state on inner product pages
    await page.goto('/products/kitchen', { waitUntil: 'networkidle' })
    const productsBtn = nav.getByRole('button', { name: /^Products/i })
    await expect(productsBtn).toHaveAttribute('aria-current', 'true')
    await expect(productsBtn.locator('span.dl-nav-underline')).toHaveCSS('opacity', '1')
  })

  test('footer links, contact details and legal pages resolve', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const footer = page.locator('footer')
    await expect(footer).toContainText('+91 93445 55508')
    await expect(footer).toContainText('Family Plaza')
    await expect(footer).toContainText('Colachel Main Road, Pambanvilai')
    await expect(footer).toContainText('Jacob Design Studio — Nagercoil')
    await expect(footer.locator('a[href^="tel:"]').first()).toHaveAttribute('href', 'tel:+919344555508')

    await footer.getByRole('link', { name: 'Privacy Policy' }).click()
    await expect(page).toHaveURL(/\/privacy-policy$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Privacy Policy')

    await page.goto('/', { waitUntil: 'networkidle' })
    await footer.locator('a[href="/videos"]').click()
    await expect(page).toHaveURL(/\/videos$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('VIDEO GALLERY')

    await page.goto('/', { waitUntil: 'networkidle' })
    await footer.getByRole('link', { name: 'Studio', exact: true }).click()
    await expect(page).toHaveURL(/\/showrooms\/nagercoil$/, { timeout: 15000 })
  })

  test('desktop hamburger opens the D’LIFE-style 225px utility dropdown with real Jacob links (not the mobile drawer)', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const nav = page.locator('header nav[aria-label="Primary"]')
    const burger = nav.locator('button[aria-controls="desk-utility-panel"]')
    await burger.click()
    const panel = page.locator('#desk-utility-panel')
    await expect(panel).toBeVisible()
    await expect(burger).toHaveAttribute('aria-expanded', 'true')

    const expected = [
      ['Instant Estimate', '/estimate'],
      ['Style Quiz', '/style-quiz'],
      ['FAQs', '/faq'],
      ['Careers', '/careers'],
      ['Design Partner Programme', '/referrals'],
      ['Studio & Craft', '/factory'],
    ] as const
    await expect(panel.locator('a')).toHaveCount(expected.length)
    for (const [label, href] of expected) {
      await expect(panel.locator(`a[href="${href}"]`)).toContainText(new RegExp(label, 'i'))
    }
    await expect(panel).not.toContainText(/Platinum Membership|Silver Envoy|CSR|Annual Returns|Trade Partners/i)
    const box = await panel.boundingBox()
    expect(Math.round(box!.width)).toBe(225)
    await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden()

    // Second click closes the pinned panel (no stale focus-within state)
    await burger.click()
    await expect(panel).toBeHidden()
    await expect(burger).toHaveAttribute('aria-expanded', 'false')

    // Escape closes it and clears the expanded state
    await burger.click()
    await expect(panel).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(panel).toBeHidden()
  })

  test('keyboard users can reach the skip link first', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.keyboard.press('Tab')
    const focusedText = await page.evaluate(() => document.activeElement?.textContent?.trim())
    expect(focusedText).toBe('Skip to content')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#main$/)
  })
})

test.describe('Mobile navigation drawer', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } as never)

  test('drawer opens, locks scroll, exposes pinned contact links and closes cleanly', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const menuBtn = page.getByRole('button', { name: 'Open menu' }).first()
    await menuBtn.click()
    const drawer = page.getByRole('dialog', { name: 'Menu' })
    await expect(drawer).toBeVisible()
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden')
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe('hidden')
    // Initial focus lands inside the dialog, not on the background
    await expect(drawer.getByRole('button', { name: 'Close menu' })).toBeFocused()
    // Panel width is calc(100vw - 60px): 330px at 390px
    const drawerBox = await drawer.boundingBox()
    expect(Math.round(drawerBox!.width)).toBe(330)

    await expect(drawer).toContainText('Home')
    await expect(drawer).toContainText('Company')
    await expect(drawer).toContainText('What We Do')
    await expect(drawer).toContainText('Products')
    await expect(drawer).toContainText('Offers')
    await expect(drawer).toContainText('Gallery')
    await expect(drawer).toContainText('Testimonials')
    await expect(drawer).toContainText('Locations')
    await expect(drawer).toContainText('Quick Links')
    await expect(drawer).toContainText('Blogs')
    await expect(drawer).toContainText('Contact')
    await expect(drawer.locator('a[href="/search"]').first()).toBeAttached()

    // Wheel while open must not scroll the page behind the drawer
    await page.mouse.wheel(0, 500)
    await page.waitForTimeout(150)
    expect(await page.evaluate(() => window.scrollY)).toBe(0)

    await drawer.getByRole('button', { name: 'Close menu' }).click()
    await expect(drawer).toBeHidden()
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).not.toBe('hidden')
    await expect(page.getByRole('button', { name: 'Open menu' }).first()).toBeFocused()
  })

  test('drawer offers primary links, accordion groups and links navigate and auto-close', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Open menu' }).first().click()
    let drawer = page.getByRole('dialog', { name: 'Menu' })
    await drawer.getByRole('link', { name: /^offers$/i }).click()
    await expect(page).toHaveURL(/\/offers$/)
    await expect(drawer).toBeHidden()

    await page.goto('/', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Open menu' }).first().click()
    drawer = page.getByRole('dialog', { name: 'Menu' })
    await drawer.locator('summary', { hasText: 'What We Do' }).click()
    await drawer.locator('a[href="/design-and-build"]').click()
    await expect(page).toHaveURL(/\/design-and-build$/, { timeout: 15000 })
    await expect(drawer).toBeHidden()

    await page.goto('/', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Open menu' }).first().click()
    drawer = page.getByRole('dialog', { name: 'Menu' })
    await drawer.locator('summary', { hasText: 'Quick Links' }).click()
    await drawer.locator('a[href="/style-quiz"]').click()
    await expect(page).toHaveURL(/\/style-quiz$/, { timeout: 15000 })
    await expect(drawer).toBeHidden()
  })
})
