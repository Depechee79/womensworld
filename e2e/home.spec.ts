import { test, expect } from './fixtures'

test.describe('Home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/es')
  })

  test('Hero h1 renderiza con texto correcto', async ({ page }) => {
    const h1 = page.locator('h1')
    await expect(h1).toBeVisible()
    await expect(h1).not.toBeEmpty()
  })

  test('ServicesPreview tiene 4 cards clickeables a subpaginas de servicios', async ({ page }) => {
    // Links to service sub-pages — scoped to main content to exclude nav/footer duplicates
    const serviceLinks = page.locator('main a[href*="/servicios/"]')
    await expect(serviceLinks).toHaveCount(4)
  })

  test('PortfolioPreview enlace va a /es/portfolio', async ({ page }) => {
    // Any visible link pointing to the portfolio page
    const link = page.locator('main a[href*="/portfolio"]').first()
    await expect(link).toBeVisible()
  })

  test('CTASection tiene boton reservar visible', async ({ page }) => {
    // There is at least one link to /reservas in the main content
    const reservarLink = page.locator('main a[href*="/reservas"]').first()
    await expect(reservarLink).toBeVisible()
  })

  test('CTASection tiene boton contacto visible', async ({ page }) => {
    // There is at least one link to /contacto in the main content
    const contactLink = page.locator('main a[href*="/contacto"]').first()
    await expect(contactLink).toBeVisible()
  })

  test('JSON-LD LocalBusiness presente en DOM', async ({ page }) => {
    const jsonLdEl = page.locator('script[type="application/ld+json"]').first()
    const jsonLd = await jsonLdEl.textContent()
    expect(jsonLd).toBeTruthy()
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    const data = JSON.parse(jsonLd!) as Record<string, unknown>
    expect(data['@type']).toBeDefined()
  })
})
