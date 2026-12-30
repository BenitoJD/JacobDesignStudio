import { expect, test } from '@playwright/test'

const PUBLIC_ROUTES = [
  '/',
  '/offers',
  '/products',
  '/products/kitchen',
  '/products/kitchen/l-shape-kitchen',
  '/products/kitchen/l-shape-kitchen/l-shape-modular-kitchen',
  '/projects',
  '/projects/three-bhk-nagercoil',
  '/gallery',
  '/testimonials',
  '/testimonials/arun-three-bhk-nagercoil',
  '/blog',
  '/blog/interior-design-cost-nagercoil-2026',
  '/blog/category/cost-finance',
  '/locations',
  '/showrooms/nagercoil',
  '/services',
  '/services/home-interiors',
  '/services/modular-kitchens',
  '/services/wardrobes-storage',
  '/services/office-commercial',
  '/services/architecture-exteriors',
  '/services/design-visualisation',
  '/design-and-build',
  '/videos',
  '/referrals',
  '/about',
  '/factory',
  '/contact',
  '/faq',
  '/careers',
  '/careers/interior-designer',
  '/careers/interior-site-supervisor',
  '/careers/3d-visualiser',
  '/estimate',
  '/style-quiz',
  '/search?q=kitchen',
  '/search',
  '/sitemap',
  '/privacy-policy',
  '/terms',
  '/thank-you',
]

test.describe('Public site smoke tests', () => {
  test('all public routes return HTTP 200', async ({ request }) => {
    test.setTimeout(120000)
    for (const route of PUBLIC_ROUTES) {
      const res = await request.get(route)
      expect(res.status(), route).toBe(200)
    }
  })

  test('homepage renders brand title, hero, navigation and interior structured sections', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await expect(page).toHaveTitle(/Jacob Design Studio/)
    await expect(page.locator('header a[aria-label="Jacob Design Studio: Home"]').first()).toContainText(/Jacob/i)
    await expect(page.locator('h1').first()).toContainText(
      /Spaces that feel like you|See your rooms before we build them|Kitchens, wardrobes & living spaces made to fit|Transparent packages\. No surprises\./,
    )
    for (const heading of [
      /Interior Design & Build in Nagercoil/i,
      /Our Packages/i,
      /Explore Our Rooms/i,
      /From Brief to Beautiful Handover/i,
      /Spaces Designed & Delivered/i,
      /Inside our Nagercoil studio & workshop/i,
      /Design Ideas & Studio Notes/i,
    ]) {
      await expect(page.getByRole('heading', { name: heading }).first(), `home heading ${heading}`).toBeVisible()
    }
    for (const label of ['Essential Interiors', 'Premium Interiors', 'Luxe Interiors']) {
      await expect(page.getByText(label, { exact: true }).first(), `home package ${label}`).toBeVisible()
    }
    for (const amount of ['₹8.49 Lac', '₹5.99 Lac', '₹15.49 Lac', '₹10.99 Lac', '₹22.99 Lac', '₹15.99 Lac']) {
      await expect(page.locator('main'), `home amount ${amount}`).toContainText(amount)
    }
    await expect(page.locator('main')).not.toContainText('/ sq.ft')
  })

  test('offers page lists every package and rate separately with inclusions and office fit-outs', async ({ page }) => {
    await page.goto('/offers', { waitUntil: 'networkidle' })
    await expect(page.locator('h1')).toContainText('Interior Packages & Offers')
    for (const label of ['Essential Interiors', 'Premium Interiors', 'Luxe Interiors', 'Most popular']) {
      await expect(page.getByText(label, { exact: true }).first(), `offers ${label}`).toBeVisible()
    }
    for (const amount of ['₹5.99 Lac', '₹10.99 Lac', '₹15.99 Lac', '₹2.49 Lac', '₹5.49 Lac', '₹9.99 Lac']) {
      await expect(page.locator('main')).toContainText(amount)
    }
    await expect(page.locator('main')).not.toContainText('/ sq.ft')
    await expect(page.getByRole('heading', { name: 'What’s included in each package' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Office & Commercial Fit-out Packages' })).toBeVisible()
    for (const label of ['Starter Office', 'Corporate', 'Flagship']) {
      await expect(page.getByRole('heading', { name: label }).first(), `office package ${label}`).toBeVisible()
    }
    expect(await page.locator('#inclusions details summary img').count(), 'room images in package inclusions').toBeGreaterThanOrEqual(20)
    expect(await page.locator('#office-fitouts article img').count(), 'office package images').toBe(3)
    for (const label of ['Design & Lookbook', 'Modular Kitchen', 'Master Bedroom', 'Site Execution & Handover']) {
      await expect(page.locator('main').getByText(label, { exact: true }).first(), `inclusion ${label}`).toBeVisible()
    }
    await expect(page.getByRole('heading', { name: 'Not sure which package fits?' })).toBeVisible()
    await expect(page.locator('main')).toContainText(/Offer price is for the listed package scope; GST extra/i)
  })

  test('legacy package detail URLs redirect to the offers page', async ({ page, request }) => {
    const res = await request.get('/offers/premium-interiors', { maxRedirects: 0 })
    expect(res.status()).toBe(308)
    expect(res.headers()['location']).toBe('/offers')
    await page.goto('/offers/premium-interiors', { waitUntil: 'networkidle' })
    await expect(page).toHaveURL(/\/offers$/)
    await expect(page.locator('h1')).toContainText('Interior Packages & Offers')
  })

  test('product model page shows description, price and opens the enquiry modal', async ({ page }) => {
    await page.goto('/products/kitchen/l-shape-kitchen/l-shape-modular-kitchen', { waitUntil: 'networkidle' })
    await expect(page.locator('h1')).toContainText('L-Shape Modular Kitchen')
    await expect(page.locator('main')).toContainText('₹2,10,000')
    await page.getByRole('button', { name: /Get a Quote for This Design/i }).first().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.locator('form')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })

  test('estimate page renders the fixed package selector', async ({ page }) => {
    await page.goto('/estimate', { waitUntil: 'networkidle' })
    await expect(page.locator('body')).toContainText('Choose your package')
    await expect(page.locator('body')).toContainText('Fixed package price · GST extra')
    await expect(page.locator('body')).toContainText('Your package estimate')
  })

  test('GEO endpoints: llms.txt, llms-full.txt and robots.txt expose AI crawler policy', async ({ request }) => {
    const llms = await request.get('/llms.txt')
    expect(llms.ok()).toBeTruthy()
    expect(await llms.text()).toContain('# Jacob Design Studio')

    const full = await request.get('/llms-full.txt')
    expect(full.ok()).toBeTruthy()
    expect(await full.text()).toContain('## Fixed-price package offers')

    const robots = await request.get('/robots.txt')
    const robotsTxt = await robots.text()
    expect(robotsTxt).toContain('OAI-SearchBot')
    expect(robotsTxt).toContain('PerplexityBot')
    expect(robotsTxt).toContain('Sitemap:')
  })

  test('retired city pages redirect and blog quick answer renders', async ({ page, request }) => {
    const retiredCity = await request.get('/locations/kanyakumari', { maxRedirects: 0 })
    expect(retiredCity.status()).toBe(308)
    expect(retiredCity.headers()['location']).toContain('/locations')
    const retiredService = await request.get('/locations/tirunelveli/services/modular-kitchens', { maxRedirects: 0 })
    expect(retiredService.status()).toBe(308)
    expect(retiredService.headers()['location']).toBe('/services/modular-kitchens')
    const nagercoilAlias = await request.get('/locations/nagercoil', { maxRedirects: 0 })
    expect(nagercoilAlias.status()).toBe(308)
    expect(nagercoilAlias.headers()['location']).toBe('/showrooms/nagercoil')

    await page.goto('/blog/interior-design-cost-nagercoil-2026', { waitUntil: 'networkidle' })
    await expect(page.locator('body')).toContainText('Quick answer')
    await expect(page.locator('body')).toContainText('Key takeaways')
  })

  test('D’LIFE-parity pages: search, testimonial detail, design & build, videos & referrals', async ({ page }) => {
    await page.goto('/search?q=kitchen', { waitUntil: 'networkidle' })
    await expect(page.locator('body')).toContainText('results for')
    await expect(page.locator('body')).toContainText('Kitchen')

    await page.goto('/testimonials/arun-three-bhk-nagercoil', { waitUntil: 'networkidle' })
    await expect(page.locator('h1').first()).toContainText(/CLIENT\s+TESTIMONIALS/)
    await expect(page.locator('main')).toContainText('Arun K.')

    await page.goto('/design-and-build', { waitUntil: 'networkidle' })
    await expect(page.locator('h1').first()).toContainText('How Design & Build Works')
    await expect(page.locator('main')).toContainText('From First Visit to Handover, One Team')

    await page.goto('/videos', { waitUntil: 'networkidle' })
    await expect(page.locator('h1').first()).toContainText('VIDEO GALLERY')
    await expect(page.locator('main')).toContainText('Inside our Nagercoil studio: where your design begins')

    await page.goto('/referrals', { waitUntil: 'networkidle' })
    await expect(page.locator('h1').first()).toContainText(/Design Partner\s+Programme/i)
    await expect(page.locator('main')).toContainText('Refer')
  })

  test('unknown routes return the branded 404 page with helpful links', async ({ page }) => {
    const res = await page.goto('/this-page-does-not-exist', { waitUntil: 'networkidle' })
    expect(res?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('never designed')
    await page.getByRole('link', { name: 'Back to home' }).click()
    await expect(page).toHaveURL(/\/$/)
  })

  test('legacy URLs redirect permanently to their new pages', async ({ request }) => {
    const redirects: [string, string][] = [
      ['/packages', '/offers'],
      ['/jobs', '/careers'],
      ['/index.html', '/'],
    ]
    for (const [from, to] of redirects) {
      const res = await request.get(from, { maxRedirects: 0 })
      expect(res.status(), `${from} status`).toBe(301)
      expect(res.headers()['location'], from).toBe(to)
    }
  })
})
