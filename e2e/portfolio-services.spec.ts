import { test, expect } from './fixtures'
import { ROUTES_ES } from './helpers/routes'

test.describe('Portfolio page', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('ww-cookie-consent', JSON.stringify({ necessary: true, analytics: true }))
    })
    await page.goto(ROUTES_ES.portfolio)
  })

  test('h1 Portfolio visible', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Portfolio')
  })

  test('filter pills visibles (5 categorias)', async ({ page }) => {
    // Pills: Todos, Novias, Editorial, Moda, Hoteles
    const pills = page.locator('section[aria-label] span.rounded-full')
    await expect(pills).toHaveCount(5, { timeout: 5000 })
  })

  test('grid de items renderiza al menos un article', async ({ page }) => {
    const articles = page.locator('article')
    const count = await articles.count()
    expect(count).toBeGreaterThan(0)
  })

  test('pagina no retorna 404', async ({ page }) => {
    // Si hubiera redireccion o 404, locator h1 no existiria — verificacion adicional
    const response = await page.goto(ROUTES_ES.portfolio)
    expect(response?.status()).toBeLessThan(400)
  })
})

test.describe('Services listing', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('ww-cookie-consent', JSON.stringify({ necessary: true, analytics: true }))
    })
    await page.goto(ROUTES_ES.services)
  })

  test('h1 Servicios visible', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Servicios')
  })

  test('4 cards de servicio visibles', async ({ page }) => {
    // Novias, Fotografia, Hoteles, LED — 4 servicios definidos
    const articles = page.locator('article')
    await expect(articles).toHaveCount(4, { timeout: 5000 })
  })

  test('links a subpaginas de servicio presentes', async ({ page }) => {
    // Cada card tiene un link /servicios/* (next-intl lo prefixa con /es/)
    const serviceLinks = page.locator('a[href*="/servicios/"]')
    const count = await serviceLinks.count()
    expect(count).toBeGreaterThan(0)
  })
})

test.describe('Service subpages', () => {
  const subpages = [
    { url: ROUTES_ES.servicesBridal, label: 'novias' },
    { url: ROUTES_ES.servicesPhotography, label: 'fotografia' },
    { url: ROUTES_ES.servicesHotels, label: 'hoteles' },
    { url: ROUTES_ES.servicesLed, label: 'led-facial' },
  ]

  for (const { url, label } of subpages) {
    test(`${label}: h1 visible y CTA reservar presente`, async ({ page }) => {
      await page.addInitScript(() => {
        localStorage.setItem('ww-cookie-consent', JSON.stringify({ necessary: true, analytics: true }))
      })
      await page.goto(url)

      const h1 = page.locator('h1')
      await expect(h1).toBeVisible()

      // CTA que apunta a la pagina de reservas (next-intl prefixa /es/reservas)
      const reservaLink = page.locator('a[href*="/reservas"]')
      await expect(reservaLink.first()).toBeVisible()
    })

    test(`${label}: pagina carga sin error HTTP`, async ({ page }) => {
      await page.addInitScript(() => {
        localStorage.setItem('ww-cookie-consent', JSON.stringify({ necessary: true, analytics: true }))
      })
      const response = await page.goto(url)
      expect(response?.status()).toBeLessThan(400)
    })
  }
})
