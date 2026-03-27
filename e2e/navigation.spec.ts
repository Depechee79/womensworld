import { test, expect } from './fixtures'
import { ROUTES_ES } from './helpers/routes'

// Nav links defined in Nav.tsx — localized by next-intl
// Desktop: hidden lg:flex container with nav links + CTA + language switcher
// Mobile: hamburger button with aria-expanded + fullscreen overlay #mobile-menu

test.describe('Navigation desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('logo navega a home', async ({ page }) => {
    await page.goto(ROUTES_ES.portfolio)
    // Logo is an <a> wrapping "Womensworld" text, href="/" localized to /es
    await page.click('header a, nav a:first-child')
    await expect(page).toHaveURL(/\/es$/)
  })

  test('link Portfolio navega a /es/portfolio', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    // Desktop nav links are inside the hidden lg:flex container
    const navLinks = page.locator('nav .lg\\:flex a[href*="/portfolio"]')
    await navLinks.first().click()
    await expect(page).toHaveURL(/\/es\/portfolio$/)
  })

  test('link Servicios navega a /es/servicios', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    const navLinks = page.locator('nav .lg\\:flex a[href*="/servicios"]')
    await navLinks.first().click()
    await expect(page).toHaveURL(/\/es\/servicios$/)
  })

  test('link Sobre mi navega a /es/sobre-mi', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    const navLinks = page.locator('nav .lg\\:flex a[href*="/sobre-mi"]')
    await navLinks.first().click()
    await expect(page).toHaveURL(/\/es\/sobre-mi$/)
  })

  test('link Contacto navega a /es/contacto', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    const navLinks = page.locator('nav .lg\\:flex a[href*="/contacto"]')
    await navLinks.first().click()
    await expect(page).toHaveURL(/\/es\/contacto$/)
  })

  test('CTA Reservar va a /es/reservas', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    // CTA is an <a href="/reservas"> inside the desktop nav container
    const ctaLink = page.locator('nav .lg\\:flex a[href*="/reservas"]')
    await ctaLink.click()
    await expect(page).toHaveURL(/\/es\/reservas$/)
  })

  test('language switcher EN cambia URL a /en', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    // Language switcher buttons have aria-label="Switch to EN"
    await page.click('button[aria-label="Switch to EN"]')
    await expect(page).toHaveURL(/\/en$/)
  })

  test('language switcher CA cambia URL a /ca', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    await page.click('button[aria-label="Switch to CA"]')
    await expect(page).toHaveURL(/\/ca$/)
  })

  test('desde /es/servicios, cambiar a EN navega a /en/services', async ({ page }) => {
    await page.goto(ROUTES_ES.services)
    await page.click('button[aria-label="Switch to EN"]')
    await expect(page).toHaveURL(/\/en\/services$/)
  })
})

test.describe('Navigation mobile', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test('hamburger button es visible con aria-expanded false', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    // Hamburger: <button aria-expanded={isMenuOpen} aria-controls="mobile-menu">
    const hamburger = page.locator('button[aria-controls="mobile-menu"]')
    await expect(hamburger).toBeVisible()
    await expect(hamburger).toHaveAttribute('aria-expanded', 'false')
  })

  test('click hamburger abre menu con aria-expanded true', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    const hamburger = page.locator('button[aria-controls="mobile-menu"]')
    await hamburger.click()
    await expect(hamburger).toHaveAttribute('aria-expanded', 'true')
    // Mobile menu overlay should become visible
    const mobileMenu = page.locator('#mobile-menu')
    await expect(mobileMenu).toHaveCSS('opacity', '1')
  })

  test('click link en menu abierto navega y cierra menu', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    const hamburger = page.locator('button[aria-controls="mobile-menu"]')
    await hamburger.click()
    await expect(hamburger).toHaveAttribute('aria-expanded', 'true')

    // Click a link inside the mobile menu overlay
    const mobileMenu = page.locator('#mobile-menu')
    const firstLink = mobileMenu.locator('a').first()
    await firstLink.click()

    // After navigation menu should close
    await expect(hamburger).toHaveAttribute('aria-expanded', 'false')
  })

  test('tecla Escape cierra menu abierto', async ({ page }) => {
    await page.goto(ROUTES_ES.home)
    const hamburger = page.locator('button[aria-controls="mobile-menu"]')
    await hamburger.click()
    await expect(hamburger).toHaveAttribute('aria-expanded', 'true')

    await page.keyboard.press('Escape')
    await expect(hamburger).toHaveAttribute('aria-expanded', 'false')
  })
})
