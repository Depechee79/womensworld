export const LOCALES = ['es', 'en', 'ca'] as const
export type Locale = (typeof LOCALES)[number]

export const ROUTES_ES = {
  home: '/es',
  portfolio: '/es/portfolio',
  services: '/es/servicios',
  servicesBridal: '/es/servicios/novias',
  servicesPhotography: '/es/servicios/fotografia',
  servicesHotels: '/es/servicios/hoteles',
  servicesLed: '/es/servicios/led-facial',
  about: '/es/sobre-mi',
  luluNina: '/es/lulu-nina',
  press: '/es/prensa',
  professionals: '/es/para-profesionales',
  booking: '/es/reservas',
  contact: '/es/contacto',
  legalPrivacy: '/es/legal/privacidad',
  legalCookies: '/es/legal/cookies',
  legalNotice: '/es/legal/aviso-legal',
} as const

export const ROUTES_EN = {
  home: '/en',
  portfolio: '/en/portfolio',
  services: '/en/services',
  servicesBridal: '/en/services/bridal',
  servicesPhotography: '/en/services/photography',
  servicesHotels: '/en/services/hotels',
  servicesLed: '/en/services/led-facial',
  about: '/en/about',
  luluNina: '/en/lulu-nina',
  press: '/en/press',
  professionals: '/en/for-professionals',
  booking: '/en/booking',
  contact: '/en/contact',
  legalPrivacy: '/en/legal/privacy',
  legalCookies: '/en/legal/cookies',
  legalNotice: '/en/legal/legal-notice',
} as const

export const ROUTES_CA = {
  home: '/ca',
  portfolio: '/ca/portfolio',
  services: '/ca/serveis',
  servicesBridal: '/ca/serveis/nuvies',
  servicesPhotography: '/ca/serveis/fotografia',
  servicesHotels: '/ca/serveis/hotels',
  servicesLed: '/ca/serveis/led-facial',
  about: '/ca/sobre-mi',
  luluNina: '/ca/lulu-nina',
  press: '/ca/premsa',
  professionals: '/ca/per-a-professionals',
  booking: '/ca/reserves',
  contact: '/ca/contacte',
  legalPrivacy: '/ca/legal/privacitat',
  legalCookies: '/ca/legal/cookies',
  legalNotice: '/ca/legal/avis-legal',
} as const

export const ALL_ROUTES = [
  ...Object.values(ROUTES_ES),
  ...Object.values(ROUTES_EN),
  ...Object.values(ROUTES_CA),
] as const
