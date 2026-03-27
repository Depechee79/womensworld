import { test, expect } from './fixtures'
import { ROUTES_ES } from './helpers/routes'

test.describe('Cookie Banner RGPD', () => {
  // fixtures.ts elimina ww-cookie-consent en beforeEach — no hace falta addInitScript aqui

  test('aparece sin consent previo', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    // CookieBanner tiene delay de 100ms antes de setVisible(true)
    const banner = page.locator('[role="dialog"]')
    await expect(banner).toBeVisible({ timeout: 3000 })
  })

  test('aceptar todas: banner desaparece y persiste en localStorage', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    const banner = page.locator('[role="dialog"]')
    await expect(banner).toBeVisible({ timeout: 3000 })

    // Boton "Aceptar todas" — traducciones cookie.acceptAll
    await page.getByRole('button', { name: /aceptar/i }).click()
    // animatingOut dura 200ms antes de desmontar
    await expect(banner).not.toBeVisible({ timeout: 1000 })

    // Verificar que el consent quedó guardado con analytics: true
    const stored = await page.evaluate(() => localStorage.getItem('ww-cookie-consent'))
    expect(stored).toBeTruthy()
    const consent = JSON.parse(stored!)
    expect(consent.analytics).toBe(true)
    expect(consent.necessary).toBe(true)

    // Recargar: banner no debe reaparecer
    await page.reload({ waitUntil: 'networkidle' })
    await page.waitForTimeout(500)
    await expect(banner).not.toBeVisible()
  })

  test('solo necesarias: analytics false en localStorage', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    const banner = page.locator('[role="dialog"]')
    await expect(banner).toBeVisible({ timeout: 3000 })

    // Boton "Solo necesarias" — traducciones cookie.onlyNecessary
    await page.getByRole('button', { name: /necesarias/i }).click()
    await expect(banner).not.toBeVisible({ timeout: 1000 })

    const stored = await page.evaluate(() => localStorage.getItem('ww-cookie-consent'))
    expect(stored).toBeTruthy()
    const consent = JSON.parse(stored!)
    expect(consent.necessary).toBe(true)
    expect(consent.analytics).toBe(false)
  })

  test('solo necesarias: banner no reaparece al recargar', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    const banner = page.locator('[role="dialog"]')
    await expect(banner).toBeVisible({ timeout: 3000 })
    await page.getByRole('button', { name: /necesarias/i }).click()
    await expect(banner).not.toBeVisible({ timeout: 1000 })

    await page.reload({ waitUntil: 'networkidle' })
    await page.waitForTimeout(500)
    await expect(banner).not.toBeVisible()
  })
})

test.describe('Reservas page', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('ww-cookie-consent', JSON.stringify({ necessary: true, analytics: true }))
    })
  })

  test('pagina carga y h1 es visible', async ({ page }) => {
    await page.goto(ROUTES_ES.booking)
    const h1 = page.locator('h1')
    await expect(h1).toBeVisible()
  })

  test('WhatsApp link tiene numero correcto', async ({ page }) => {
    await page.goto(ROUTES_ES.booking)
    const whatsappLink = page.locator('a[href*="wa.me"]')
    await expect(whatsappLink.first()).toBeVisible()
    const href = await whatsappLink.first().getAttribute('href')
    expect(href).toContain('wa.me')
    // SITE.phone = '+34644147783' — getWhatsAppUrl lo usa internamente
    expect(href).toContain('34644147783')
  })
})

test.describe('WhatsApp CTA flotante', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('ww-cookie-consent', JSON.stringify({ necessary: true, analytics: true }))
    })
  })

  test('CTA es invisible antes del delay', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    // WhatsAppCTA tiene delay de 2000ms — antes de ese tiempo opacity-0 + pointer-events-none
    const cta = page.locator('a[href*="wa.me"]').last()
    await expect(cta).toHaveClass(/opacity-0/, { timeout: 500 })
  })

  test('CTA aparece despues de 2 segundos', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    // Esperar al delay de 2000ms + margen
    await page.waitForTimeout(2500)
    const cta = page.locator('a[href*="wa.me"]').last()
    await expect(cta).toBeVisible()
    await expect(cta).not.toHaveClass(/opacity-0/)
  })

  test('CTA enlaza a WhatsApp con numero correcto', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    await page.waitForTimeout(2500)
    const cta = page.locator('a[href*="wa.me"]').last()
    const href = await cta.getAttribute('href')
    expect(href).toContain('wa.me')
    expect(href).toContain('34644147783')
  })
})
