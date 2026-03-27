import { test, expect } from './fixtures'

// ─── SEO meta tags ────────────────────────────────────────────────────────────

test.describe('SEO meta tags', () => {
  const pages = [
    { url: '/es', titleContains: 'Womensworld' },
    { url: '/es/servicios', titleContains: 'Servicios' },
    { url: '/es/contacto', titleContains: 'Contacto' },
    { url: '/es/portfolio', titleContains: 'Portfolio' },
  ] as const

  for (const { url, titleContains } of pages) {
    test(`${url} tiene title con "${titleContains}"`, async ({ page }) => {
      await page.goto(url)
      await expect(page).toHaveTitle(new RegExp(titleContains, 'i'))
    })
  }

  test('home tiene hreflang es, en, ca', async ({ page }) => {
    await page.goto('/es')
    for (const lang of ['es', 'en', 'ca'] as const) {
      const hreflang = page.locator(`link[rel="alternate"][hreflang="${lang}"]`)
      await expect(hreflang).toHaveCount(1)
    }
  })

  test('home tiene meta description con contenido suficiente', async ({ page }) => {
    await page.goto('/es')
    const desc = page.locator('meta[name="description"]')
    const content = await desc.getAttribute('content')
    expect(content).toBeTruthy()
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    expect(content!.length).toBeGreaterThan(50)
  })
})

// ─── Accessibility ────────────────────────────────────────────────────────────

test.describe('Accessibility', () => {
  test('skip link existe apuntando a #main', async ({ page }) => {
    await page.goto('/es')
    const skipLink = page.locator('a[href="#main"]')
    await expect(skipLink).toHaveCount(1)
  })

  test('formulario contacto tiene labels asociados a inputs', async ({ page }) => {
    await page.goto('/es/contacto')
    // Expect labels for at least: name, email, phone, message
    const labels = page.locator('label[for]')
    const count = await labels.count()
    expect(count).toBeGreaterThanOrEqual(4)
  })
})
