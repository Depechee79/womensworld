import { test, expect } from './fixtures'
import { ROUTES_ES } from './helpers/routes'

test.describe('Contact form', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('ww-cookie-consent', JSON.stringify({ necessary: true, analytics: true }))
    })
    await page.goto(ROUTES_ES.contact)
  })

  test('validacion: nombre vacio muestra error al blur', async ({ page }) => {
    const nameInput = page.locator('#contact-name')
    await nameInput.focus()
    await nameInput.blur()
    // react-hook-form mode:onBlur — error aparece tras blur con campo vacio
    const error = page.locator('#contact-name ~ p')
    await expect(error).toBeVisible({ timeout: 3000 })
  })

  test('validacion: email invalido muestra error', async ({ page }) => {
    const emailInput = page.locator('#contact-email')
    await emailInput.fill('not-an-email')
    await emailInput.blur()
    await page.waitForTimeout(300)
    const error = page.locator('#contact-email ~ p')
    await expect(error).toBeVisible({ timeout: 3000 })
  })

  test('validacion: mensaje demasiado corto muestra error', async ({ page }) => {
    // MIN_MESSAGE_LENGTH = 10 en ContactForm
    const msgInput = page.locator('#contact-message')
    await msgInput.fill('Hola')
    await msgInput.blur()
    await page.waitForTimeout(300)
    const error = page.locator('#contact-message ~ p')
    await expect(error).toBeVisible({ timeout: 3000 })
  })

  test('submit happy path: formulario valido envia y muestra toast', async ({ page }) => {
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      })
    })

    await page.locator('#contact-name').fill('Test User')
    await page.locator('#contact-email').fill('test@example.com')
    await page.locator('#contact-message').fill('Este es un mensaje de prueba para el formulario de contacto')
    await page.locator('input[type="checkbox"]').check()

    const submitBtn = page.locator('button[type="submit"]')
    await expect(submitBtn).toBeEnabled({ timeout: 3000 })
    await submitBtn.click()

    // sonner renderiza toasts con data-sonner-toast
    await expect(page.locator('[data-sonner-toast]')).toBeVisible({ timeout: 5000 })
  })

  test('submit error: API falla muestra toast error', async ({ page }) => {
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Server error' }),
      })
    })

    await page.locator('#contact-name').fill('Test User')
    await page.locator('#contact-email').fill('test@example.com')
    await page.locator('#contact-message').fill('Este es un mensaje de prueba suficientemente largo')
    await page.locator('input[type="checkbox"]').check()

    const submitBtn = page.locator('button[type="submit"]')
    await expect(submitBtn).toBeEnabled({ timeout: 3000 })
    await submitBtn.click()

    await expect(page.locator('[data-sonner-toast]')).toBeVisible({ timeout: 5000 })
  })

  test('campos opcionales: submit valido sin telefono ni servicio', async ({ page }) => {
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      })
    })

    await page.locator('#contact-name').fill('Test')
    await page.locator('#contact-email').fill('test@example.com')
    // phone (#contact-phone) y service (#contact-service) se omiten — son opcionales
    await page.locator('#contact-message').fill('Mensaje de prueba sin telefono ni servicio seleccionado')
    await page.locator('input[type="checkbox"]').check()

    const submitBtn = page.locator('button[type="submit"]')
    await expect(submitBtn).toBeEnabled({ timeout: 3000 })
    await submitBtn.click()

    await expect(page.locator('[data-sonner-toast]')).toBeVisible({ timeout: 5000 })
  })

  test('consent requerido: submit deshabilitado sin checkbox', async ({ page }) => {
    await page.locator('#contact-name').fill('Test User')
    await page.locator('#contact-email').fill('test@example.com')
    await page.locator('#contact-message').fill('Mensaje de prueba suficientemente largo')
    // NO marcar checkbox de consentimiento

    // El boton permanece deshabilitado porque isValid=false (consent requerido)
    const submitBtn = page.locator('button[type="submit"]')
    await expect(submitBtn).toBeDisabled()
  })

  test('link politica de privacidad existe y tiene href correcto', async ({ page }) => {
    // ContactForm usa Link href="/legal/privacidad" (next-intl lo prefixa con locale)
    const privacyLink = page.locator('a[href*="/legal/privacidad"]')
    await expect(privacyLink.first()).toBeVisible()
  })
})
