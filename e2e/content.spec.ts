import { test, expect } from './fixtures'
import { ROUTES_ES } from './helpers/routes'

test.describe('Footer', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('ww-cookie-consent', JSON.stringify({ necessary: true, analytics: true }))
    })
    await page.goto(ROUTES_ES.home)
    // Asegurar que el footer ha renderizado (scroll para activar lazy si aplica)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  })

  test('links legales presentes en footer (privacidad, cookies, aviso-legal)', async ({ page }) => {
    const footer = page.locator('footer')
    // Footer.tsx define LEGAL_LINKS con esos 3 hrefs — next-intl los prefixa con /es/
    await expect(footer.locator('a[href*="/legal/privacidad"]')).toHaveCount(1)
    await expect(footer.locator('a[href*="/legal/cookies"]')).toHaveCount(1)
    await expect(footer.locator('a[href*="/legal/aviso-legal"]')).toHaveCount(1)
  })

  test('link de telefono presente y tiene href tel:', async ({ page }) => {
    const footer = page.locator('footer')
    // SITE.phone = '+34644147783' → href="tel:+34644147783"
    const telLink = footer.locator('a[href^="tel:"]')
    await expect(telLink.first()).toBeVisible()
    const href = await telLink.first().getAttribute('href')
    expect(href).toContain('34644147783')
  })

  test('link de email presente y tiene href mailto:', async ({ page }) => {
    const footer = page.locator('footer')
    // SITE.email = 'Elpoderfemenino29@gmail.com'
    const emailLink = footer.locator('a[href^="mailto:"]')
    await expect(emailLink.first()).toBeVisible()
    const href = await emailLink.first().getAttribute('href')
    expect(href).toContain('Elpoderfemenino29@gmail.com')
  })

  test('link Instagram abre en nueva pestana (target=_blank)', async ({ page }) => {
    const footer = page.locator('footer')
    // LinkUnderline con external=true añade target="_blank" — SITE.instagram es instagram.com/*
    const igLink = footer.locator('a[href*="instagram"]')
    await expect(igLink.first()).toBeVisible()
    await expect(igLink.first()).toHaveAttribute('target', '_blank')
  })

  test('footer contiene copyright con año actual', async ({ page }) => {
    const footer = page.locator('footer')
    const currentYear = new Date().getFullYear().toString()
    await expect(footer).toContainText(currentYear)
  })
})

test.describe('Content pages', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('ww-cookie-consent', JSON.stringify({ necessary: true, analytics: true }))
    })
  })

  test('Sobre mi: h1 visible y CTA a contacto presente', async ({ page }) => {
    await page.goto(ROUTES_ES.about)
    await expect(page.locator('h1')).toBeVisible()
    // CTA que apunta a /contacto (next-intl lo prefixa con /es/)
    const ctaLink = page.locator('a[href*="/contacto"]')
    await expect(ctaLink.first()).toBeVisible()
  })

  test('Prensa: h1 visible', async ({ page }) => {
    await page.goto(ROUTES_ES.press)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('Lulu Nina: h1 visible', async ({ page }) => {
    await page.goto(ROUTES_ES.luluNina)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('Legal — privacidad: pagina carga sin error HTTP', async ({ page }) => {
    const response = await page.goto(ROUTES_ES.legalPrivacy)
    expect(response?.status()).toBeLessThan(400)
  })

  test('Legal — cookies: pagina carga sin error HTTP', async ({ page }) => {
    const response = await page.goto(ROUTES_ES.legalCookies)
    expect(response?.status()).toBeLessThan(400)
  })

  test('Legal — aviso legal: pagina carga sin error HTTP', async ({ page }) => {
    const response = await page.goto(ROUTES_ES.legalNotice)
    expect(response?.status()).toBeLessThan(400)
  })
})
