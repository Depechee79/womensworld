import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/constants'
import { routing } from '@/i18n/routing'

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = routing.locales
  const pages = [
    '',
    '/portfolio',
    '/servicios',
    '/sobre-mi',
    '/contacto',
    '/reservas',
    '/lulu-nina',
    '/prensa',
    '/para-profesionales',
  ]

  return pages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${SITE.url}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: page === '' ? ('weekly' as const) : ('monthly' as const),
      priority: page === '' ? 1.0 : 0.7,
    }))
  )
}
