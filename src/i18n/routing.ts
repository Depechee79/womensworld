import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['es', 'en', 'ca'],
  defaultLocale: 'es',
  localePrefix: 'always',
  pathnames: {
    '/': '/',
    '/portfolio': '/portfolio',
    '/portfolio/[slug]': '/portfolio/[slug]',
    '/servicios': {
      es: '/servicios',
      en: '/services',
      ca: '/serveis',
    },
    '/servicios/novias': {
      es: '/servicios/novias',
      en: '/services/bridal',
      ca: '/serveis/nuvies',
    },
    '/servicios/fotografia': {
      es: '/servicios/fotografia',
      en: '/services/photography',
      ca: '/serveis/fotografia',
    },
    '/servicios/hoteles': {
      es: '/servicios/hoteles',
      en: '/services/hotels',
      ca: '/serveis/hotels',
    },
    '/servicios/led-facial': {
      es: '/servicios/led-facial',
      en: '/services/led-facial',
      ca: '/serveis/led-facial',
    },
    '/sobre-mi': {
      es: '/sobre-mi',
      en: '/about',
      ca: '/sobre-mi',
    },
    '/lulu-nina': '/lulu-nina',
    '/prensa': {
      es: '/prensa',
      en: '/press',
      ca: '/premsa',
    },
    '/para-profesionales': {
      es: '/para-profesionales',
      en: '/for-professionals',
      ca: '/per-a-professionals',
    },
    '/reservas': {
      es: '/reservas',
      en: '/booking',
      ca: '/reserves',
    },
    '/contacto': {
      es: '/contacto',
      en: '/contact',
      ca: '/contacte',
    },
    '/legal/privacidad': {
      es: '/legal/privacidad',
      en: '/legal/privacy',
      ca: '/legal/privacitat',
    },
    '/legal/cookies': '/legal/cookies',
    '/legal/aviso-legal': {
      es: '/legal/aviso-legal',
      en: '/legal/legal-notice',
      ca: '/legal/avis-legal',
    },
  },
})
