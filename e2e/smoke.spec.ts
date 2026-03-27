import { test, expect } from './fixtures'
import { ALL_ROUTES } from './helpers/routes'

test.describe('Smoke tests', () => {
  for (const route of ALL_ROUTES) {
    test(`${route} carga sin errores`, async ({ page }) => {
      const errors: string[] = []

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          const text = msg.text()
          if (
            !text.includes('chrome-extension') &&
            !text.includes('gtag') &&
            !text.includes('favicon')
          ) {
            errors.push(text)
          }
        }
      })

      const response = await page.goto(route, { waitUntil: 'networkidle' })
      expect(response?.status()).toBeLessThan(400)
      expect(errors).toHaveLength(0)
    })
  }
})
