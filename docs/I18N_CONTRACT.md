# CONTRATO i18n — Womensworld

> Source of truth para internacionalizacion. 3 idiomas: ES, EN, CA.
> Libreria: next-intl. Routing por prefijo.

## 1. Configuracion next-intl

### Locales
```typescript
export const locales = ['es', 'en', 'ca'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'es'
```

### Routing
```typescript
// src/i18n/routing.ts
import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['es', 'en', 'ca'],
  defaultLocale: 'es',
  localePrefix: 'always', // /es/..., /en/..., /ca/...
  pathnames: {
    '/': '/',
    '/portfolio': '/portfolio',
    '/portfolio/[slug]': '/portfolio/[slug]',
    '/servicios': { es: '/servicios', en: '/services', ca: '/serveis' },
    '/servicios/novias': { es: '/servicios/novias', en: '/services/bridal', ca: '/serveis/nuvies' },
    '/servicios/fotografia': { es: '/servicios/fotografia', en: '/services/photography', ca: '/serveis/fotografia' },
    '/servicios/hoteles': { es: '/servicios/hoteles', en: '/services/hotels', ca: '/serveis/hotels' },
    '/servicios/led-facial': { es: '/servicios/led-facial', en: '/services/led-facial', ca: '/serveis/led-facial' },
    '/sobre-mi': { es: '/sobre-mi', en: '/about', ca: '/sobre-mi' },
    '/lulu-nina': '/lulu-nina',
    '/prensa': { es: '/prensa', en: '/press', ca: '/premsa' },
    '/para-profesionales': { es: '/para-profesionales', en: '/for-professionals', ca: '/per-a-professionals' },
    '/reservas': { es: '/reservas', en: '/booking', ca: '/reserves' },
    '/contacto': { es: '/contacto', en: '/contact', ca: '/contacte' },
    '/legal/privacidad': { es: '/legal/privacidad', en: '/legal/privacy', ca: '/legal/privacitat' },
    '/legal/cookies': '/legal/cookies',
    '/legal/aviso-legal': { es: '/legal/aviso-legal', en: '/legal/legal-notice', ca: '/legal/avis-legal' },
  }
})
```

### Deteccion de idioma
- Prioridad: URL prefix > cookie NEXT_LOCALE > Accept-Language header
- Si no se detecta: redirect a /es/ (default)

## 2. Archivos de traduccion

### Estructura
```
src/i18n/messages/
  es.json    — Espanol (idioma base, se escribe primero)
  en.json    — Ingles
  ca.json    — Catalan
```

### Organizacion de keys (namespaces)
```json
{
  "nav": { "portfolio": "...", "services": "...", "about": "...", ... },
  "home": { "hero": { "title": "...", "subtitle": "..." }, ... },
  "portfolio": { "title": "...", "filter": { "all": "...", ... } },
  "services": { "bridal": { "title": "...", ... }, ... },
  "about": { "title": "...", "story": "..." },
  "luluNina": { "title": "...", "bio": "..." },
  "press": { "title": "...", "subtitle": "..." },
  "professionals": { "title": "...", "downloadKit": "..." },
  "booking": { "title": "...", "subtitle": "..." },
  "contact": { "title": "...", "form": { "name": "...", ... } },
  "common": { "readMore": "...", "bookNow": "...", "whatsapp": "..." },
  "legal": { "privacy": "...", "cookies": "...", ... },
  "footer": { "copyright": "...", "madeWith": "..." },
  "meta": { "home": { "title": "...", "description": "..." }, ... },
  "errors": { "required": "...", "invalidEmail": "...", ... }
}
```

### Reglas de traduccion
- ES se escribe primero (es el idioma base y la referencia)
- EN: traduccion profesional, no literal. Adaptada al mercado internacional
- CA: catalan estandar, no dialectal. Respetar ortografia oficial (IEC)
- Todas las keys que existen en ES deben existir en EN y CA
- Interpolacion: `{name}`, `{count}`, `{price}`
- Plurales: usar ICU format `{count, plural, one {# imagen} other {# imagenes}}`

## 3. SEO por idioma

### hreflang
```html
<link rel="alternate" hreflang="es" href="https://domain.com/es/..." />
<link rel="alternate" hreflang="en" href="https://domain.com/en/..." />
<link rel="alternate" hreflang="ca" href="https://domain.com/ca/..." />
<link rel="alternate" hreflang="x-default" href="https://domain.com/es/..." />
```

### Metadata por idioma
```typescript
// Cada pagina tiene generateMetadata() que usa el locale
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.home' })
  return {
    title: t('title'),
    description: t('description'),
    alternates: { languages: { es: '/es', en: '/en', ca: '/ca' } },
  }
}
```

## 4. Formateo localizado

```typescript
// Fechas
const formatter = useFormatter()
formatter.dateTime(date, { year: 'numeric', month: 'long', day: 'numeric' })
// ES: "15 de junio de 2026"
// EN: "June 15, 2026"
// CA: "15 de juny de 2026"

// Precios
formatter.number(150, { style: 'currency', currency: 'EUR' })
// ES: "150,00 €"
// EN: "€150.00"
// CA: "150,00 €"
```

## 5. Contenido de Sanity vs i18n files

| Tipo de contenido | Fuente | Razon |
|-------------------|--------|-------|
| Textos UI (botones, labels, nav) | i18n files (next-intl) | Estaticos, no cambian |
| Portfolio (titulo, descripcion) | Sanity (campo language) | Johana los edita |
| Servicios (descripcion, includes) | Sanity | Johana los edita |
| Testimonios | Sanity | Johana los anade |
| Bio, historia | Sanity (block content) | Contenido largo editable |
| SEO metadata | i18n files + Sanity | Estaticas en files, dinamicas de Sanity |
| Legal | i18n files | Textos largos pero fijos |
