# Fase 1: Infraestructura Next.js — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Proyecto Next.js 15 funcional con Tailwind v4 (design tokens), next-intl (3 idiomas), Lenis (smooth scroll), GSAP (ScrollTrigger), fonts, providers y layout base — listo para construir paginas.

**Architecture:** App Router con Server Components por defecto. Layout raiz `[locale]` provee i18n + providers. Tailwind v4 CSS-first con `@theme` para design tokens en cascada. Providers client-side para Lenis y analytics.

**Tech Stack:** Next.js 15, TypeScript 5 strict, Tailwind CSS v4, next-intl, GSAP + ScrollTrigger, Lenis, Splitting, Google Fonts (Cormorant Garamond + Outfit), Lucide React, react-hook-form + zod, embla-carousel, sonner, nuqs, @radix-ui, vaul

---

## File Map

```
src/
├── app/
│   ├── layout.tsx                    # Root layout (html, body, fonts)
│   ├── [locale]/
│   │   ├── layout.tsx                # Locale layout (providers, nav, footer)
│   │   ├── page.tsx                  # Home placeholder
│   │   └── not-found.tsx             # 404
│   ├── sitemap.ts                    # Sitemap placeholder
│   ├── robots.ts                     # Robots.txt
│   └── not-found.tsx                 # Root 404
├── components/
│   ├── atoms/                        # (empty, ready for Fase 2)
│   ├── molecules/                    # (empty)
│   ├── organisms/                    # (empty)
│   └── providers/
│       ├── LenisProvider.tsx         # Smooth scroll
│       ├── GSAPProvider.tsx          # ScrollTrigger registration
│       ├── AnalyticsProvider.tsx     # GA4 + Clarity (conditional on consent)
│       └── CookieConsentProvider.tsx # Cookie consent state
├── hooks/
│   ├── useReducedMotion.ts           # prefers-reduced-motion
│   ├── useMediaQuery.ts              # Responsive breakpoint detection
│   └── useInView.ts                  # Intersection Observer wrapper
├── lib/
│   ├── utils.ts                      # cn() + common utilities
│   ├── constants.ts                  # Z_INDEX, BREAKPOINTS, EASINGS
│   └── sanity/
│       └── client.ts                 # Sanity client placeholder
├── styles/
│   ├── globals.css                   # Tailwind + @theme tokens + base styles
│   └── animations.module.css         # CSS animations (shimmer, etc.)
├── i18n/
│   ├── routing.ts                    # defineRouting + pathnames
│   ├── request.ts                    # getRequestConfig
│   ├── navigation.ts                 # createNavigation exports
│   └── messages/
│       ├── es.json                   # Espanol (base)
│       ├── en.json                   # Ingles
│       └── ca.json                   # Catalan
├── types/
│   └── index.ts                      # Tipos globales
├── middleware.ts                      # next-intl middleware
next.config.ts                         # Next.js config + next-intl plugin
tsconfig.json                          # TypeScript strict
vercel.json                            # Vercel headers + region
```

---

### Task 1: Inicializar Next.js 15 + instalar dependencias

**Files:**
- Create: `package.json` (via create-next-app)
- Modify: `package.json` (add deps)
- Create: `vercel.json`

- [ ] **Step 1: Crear proyecto Next.js 15**

```bash
cd "C:/Users/AITOR/Desktop/YOHANA"
pnpm create next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --turbopack
```

Responder "Yes" si pregunta por sobreescribir (ya tenemos git init).

- [ ] **Step 2: Instalar dependencias de produccion**

```bash
pnpm add next-intl gsap lenis splitting lucide-react embla-carousel-react react-hook-form @hookform/resolvers zod sonner nuqs @radix-ui/react-dialog @radix-ui/react-accordion vaul clsx tailwind-merge
```

- [ ] **Step 3: Instalar dependencias de desarrollo**

```bash
pnpm add -D @types/css-modules vitest @vitejs/plugin-react playwright @playwright/test
```

- [ ] **Step 4: Crear vercel.json**

```json
{
  "framework": "nextjs",
  "regions": ["cdg1"],
  "headers": [
    {
      "source": "/fonts/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    }
  ]
}
```

- [ ] **Step 5: Verificar build inicial**

```bash
pnpm build
```

Expected: Build succeeds.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: inicializar Next.js 15 con dependencias del proyecto"
```

---

### Task 2: Tailwind v4 — Design tokens en cascada

**Files:**
- Create: `src/styles/globals.css` (rewrite)
- Create: `src/lib/constants.ts`
- Create: `src/lib/utils.ts`

**Refs:** `docs/VISUAL_CONTRACT.md`

- [ ] **Step 1: Reescribir globals.css con @theme tokens**

El archivo `src/app/globals.css` generado por create-next-app se reemplaza completamente.
Tailwind v4 usa `@import "tailwindcss"` y `@theme { }` para tokens.

Los tokens siguen la cascada del VISUAL_CONTRACT:
Brand Tokens → Semantic Tokens → Tailwind utilities.

```css
@import "tailwindcss";

/* ============================================
   DESIGN TOKENS — Womensworld
   Cascada: Brand → Semantic → Component
   Ref: docs/VISUAL_CONTRACT.md
   ============================================ */

@theme {
  /* ── Brand Tokens (invariables) ── */
  --color-brand-rose: #C4918A;
  --color-brand-rose-light: #D4A9A3;
  --color-brand-rose-dark: #A67570;
  --color-brand-gold: #B8965A;
  --color-brand-gold-light: #D4B97A;
  --color-brand-cream: #FAF7F2;
  --color-brand-ivory: #F5F0EA;
  --color-brand-charcoal: #2A2523;
  --color-brand-stone: #8C8279;
  --color-brand-sand: #D4CBC2;

  /* ── Semantic Tokens (contextuales) ── */
  --color-primary: #C4918A;
  --color-primary-hover: #A67570;
  --color-secondary: #B8965A;
  --color-background: #FAF7F2;
  --color-surface: #F5F0EA;
  --color-inverse: #2A2523;
  --color-heading: #2A2523;
  --color-body: #2A2523;
  --color-muted: #8C8279;
  --color-subtle: #D4CBC2;
  --color-accent: #C4918A;
  --color-focus: #C4918A;

  /* ── Typography ── */
  --font-display: "Cormorant Garamond", "Georgia", serif;
  --font-body: "Outfit", "Helvetica Neue", sans-serif;

  --text-hero: clamp(2.75rem, 7vw, 6rem);
  --text-display: clamp(2rem, 5vw, 4rem);
  --text-heading: clamp(1.5rem, 3vw, 2.25rem);
  --text-subheading: clamp(1.125rem, 1.8vw, 1.375rem);
  --text-body: clamp(0.938rem, 1.1vw, 1.063rem);
  --text-small: clamp(0.813rem, 0.9vw, 0.875rem);
  --text-micro: clamp(0.688rem, 0.8vw, 0.75rem);

  /* ── Spacing (8px grid) ── */
  --spacing-section-mobile: 10rem;
  --spacing-section-desktop: 12rem;

  /* ── Shadows ── */
  --shadow-sm: 0 1px 2px rgba(42, 37, 35, 0.05);
  --shadow-md: 0 4px 12px rgba(42, 37, 35, 0.08);
  --shadow-lg: 0 8px 24px rgba(42, 37, 35, 0.12);
  --shadow-xl: 0 16px 48px rgba(42, 37, 35, 0.16);

  /* ── Border Radius ── */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 1rem;
  --radius-full: 9999px;

  /* ── Transitions ── */
  --ease-out: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-in-out: cubic-bezier(0.76, 0, 0.24, 1);
  --ease-smooth: cubic-bezier(0.5, 0.5, 0.1, 1);
  --duration-fast: 150ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
}

/* ── Base styles ── */
@layer base {
  html {
    scroll-behavior: auto; /* Lenis handles smooth scroll */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-size-adjust: 100%;
    -webkit-tap-highlight-color: transparent;
  }

  body {
    font-family: var(--font-body);
    color: var(--color-body);
    background-color: var(--color-background);
    line-height: 1.6;
  }

  ::selection {
    background-color: var(--color-brand-rose-light);
    color: var(--color-brand-charcoal);
  }

  /* Focus visible global */
  :focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }

  :focus:not(:focus-visible) {
    outline: none;
  }

  /* Fluid typography utility classes */
  .text-hero { font-size: var(--text-hero); }
  .text-display { font-size: var(--text-display); }
  .text-heading { font-size: var(--text-heading); }
  .text-subheading { font-size: var(--text-subheading); }
  .text-body-fluid { font-size: var(--text-body); }
  .text-small { font-size: var(--text-small); }
  .text-micro { font-size: var(--text-micro); }
}

/* ── Reduced motion ── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 2: Crear constants.ts**

```typescript
// src/lib/constants.ts

export const Z_INDEX = {
  base: 0,
  content: 1,
  sticky: 10,
  overlay: 20,
  modal: 30,
  toast: 40,
  nav: 50,
  whatsapp: 60,
} as const

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

export const EASINGS = {
  outExpo: 'power3.out',
  outQuart: 'power2.out',
  inOutQuint: 'power3.inOut',
  smooth: 'power1.out',
  linear: 'none',
} as const

export const SITE = {
  name: 'Womensworld',
  owner: 'Johana Osorio',
  phone: '+34644147783',
  email: 'Elpoderfemenino29@gmail.com',
  instagram: 'https://instagram.com/Womensworld.bcn',
  instagramHandle: '@Womensworld.bcn',
  city: 'Barcelona',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://womensworld.vercel.app',
} as const
```

- [ ] **Step 3: Crear utils.ts**

```typescript
// src/lib/utils.ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export function getWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '')
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
}
```

- [ ] **Step 4: Commit**

```bash
git add src/styles/globals.css src/app/globals.css src/lib/constants.ts src/lib/utils.ts
git commit -m "feat: design tokens Tailwind v4 + constantes + utilidades"
```

---

### Task 3: Google Fonts + TypeScript config

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `tsconfig.json`
- Create: `src/types/index.ts`

- [ ] **Step 1: Configurar fonts en layout raiz**

```typescript
// src/app/layout.tsx
import type { ReactNode } from 'react'
import { Cormorant_Garamond, Outfit } from 'next/font/google'
import '@/styles/globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      className={`${cormorant.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 2: TypeScript strict en tsconfig.json**

Verify/add these compiler options:
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

- [ ] **Step 3: Crear tipos globales**

```typescript
// src/types/index.ts
export type Locale = 'es' | 'en' | 'ca'

export interface SanityImage {
  url: string
  alt: string
  lqip?: string
  hotspot?: { x: number; y: number }
  crop?: { top: number; bottom: number; left: number; right: number }
}

export type ServiceType = 'bridal' | 'photography' | 'hotel' | 'led'
export type PortfolioCategory = 'bridal' | 'editorial' | 'fashion' | 'hotel'
```

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx tsconfig.json src/types/index.ts
git commit -m "feat: Google Fonts (Cormorant Garamond + Outfit) + TypeScript strict + tipos globales"
```

---

### Task 4: next-intl — i18n completo

**Files:**
- Create: `src/i18n/routing.ts`
- Create: `src/i18n/request.ts`
- Create: `src/i18n/navigation.ts`
- Create: `src/middleware.ts`
- Create: `src/i18n/messages/es.json`
- Create: `src/i18n/messages/en.json`
- Create: `src/i18n/messages/ca.json`
- Modify: `next.config.ts`

**Refs:** `docs/I18N_CONTRACT.md`

- [ ] **Step 1: Crear routing.ts con pathnames traducidos**

```typescript
// src/i18n/routing.ts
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
```

- [ ] **Step 2: Crear request.ts**

```typescript
// src/i18n/request.ts
import { getRequestConfig } from 'next-intl/server'
import { routing } from './routing'

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale

  if (!locale || !routing.locales.includes(locale as 'es' | 'en' | 'ca')) {
    locale = routing.defaultLocale
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  }
})
```

- [ ] **Step 3: Crear navigation.ts**

```typescript
// src/i18n/navigation.ts
import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing'

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing)
```

- [ ] **Step 4: Crear middleware.ts**

```typescript
// src/middleware.ts
import createMiddleware from 'next-intl/middleware'
import { routing } from '@/i18n/routing'

export default createMiddleware(routing)

export const config = {
  matcher: [
    '/((?!api|_next|_vercel|.*\\..*).*)',
  ],
}
```

- [ ] **Step 5: Crear mensajes ES (base)**

```json
// src/i18n/messages/es.json
{
  "nav": {
    "portfolio": "Portfolio",
    "services": "Servicios",
    "about": "Sobre mí",
    "luluNina": "Lulú Nina",
    "press": "Prensa",
    "professionals": "Para profesionales",
    "contact": "Contacto",
    "booking": "Reservar"
  },
  "home": {
    "hero": {
      "title": "Maquillaje que cuenta historias",
      "subtitle": "Maquillaje profesional a domicilio en Barcelona",
      "cta": "Reserva tu cita"
    },
    "services": {
      "title": "Servicios",
      "subtitle": "Cada rostro es un lienzo único"
    },
    "portfolio": {
      "title": "Portfolio",
      "viewAll": "Ver todo el portfolio"
    },
    "testimonials": {
      "title": "Lo que dicen mis clientas"
    }
  },
  "portfolio": {
    "title": "Portfolio",
    "subtitle": "Una selección de mis trabajos más recientes",
    "filter": {
      "all": "Todos",
      "bridal": "Novias",
      "editorial": "Editorial",
      "fashion": "Moda",
      "hotel": "Hoteles"
    },
    "images": "{count, plural, one {# imagen} other {# imágenes}}",
    "client": "Cliente",
    "photographer": "Fotógrafo"
  },
  "services": {
    "title": "Servicios",
    "subtitle": "Maquillaje profesional para cada ocasión",
    "bridal": {
      "title": "Novias",
      "subtitle": "Tu día perfecto merece un maquillaje perfecto"
    },
    "photography": {
      "title": "Fotografía y Moda",
      "subtitle": "Maquillaje profesional para sesiones y editoriales"
    },
    "hotel": {
      "title": "Hoteles a Domicilio",
      "subtitle": "Servicios de belleza donde tú estés"
    },
    "led": {
      "title": "Máscara LED Facial",
      "subtitle": "Tratamiento de cortesía para tu piel"
    },
    "includes": "Incluye",
    "priceFrom": "Desde {price}"
  },
  "about": {
    "title": "Sobre mí",
    "subtitle": "La historia detrás de Womensworld"
  },
  "luluNina": {
    "title": "Lulú Nina",
    "subtitle": "Mi compañera de aventuras y co-modelo"
  },
  "press": {
    "title": "Prensa y Medios",
    "subtitle": "Apariciones y colaboraciones destacadas"
  },
  "professionals": {
    "title": "Para Profesionales",
    "subtitle": "Colabora conmigo en tu próximo proyecto",
    "downloadKit": "Descargar kit de prensa"
  },
  "booking": {
    "title": "Reservar Cita",
    "subtitle": "Selecciona el servicio y la fecha que prefieras"
  },
  "contact": {
    "title": "Contacto",
    "subtitle": "Estoy encantada de ayudarte",
    "form": {
      "name": "Nombre",
      "email": "Email",
      "phone": "Teléfono (opcional)",
      "service": "Servicio que te interesa",
      "serviceOptions": {
        "bridal": "Maquillaje de novia",
        "photography": "Sesión fotográfica",
        "hotel": "Servicio a domicilio",
        "led": "Máscara LED facial",
        "other": "Otro"
      },
      "message": "Mensaje",
      "consent": "He leído y acepto la",
      "privacyPolicy": "Política de Privacidad",
      "submit": "Enviar mensaje",
      "sending": "Enviando...",
      "success": "¡Mensaje enviado! Te responderé lo antes posible.",
      "error": "Ha ocurrido un error. Inténtalo de nuevo o escríbeme por WhatsApp."
    },
    "whatsapp": "Escríbeme por WhatsApp",
    "whatsappMessage": "Hola Johana, me gustaría información sobre tus servicios de maquillaje."
  },
  "common": {
    "readMore": "Leer más",
    "bookNow": "Reservar ahora",
    "viewMore": "Ver más",
    "backToHome": "Volver al inicio",
    "loading": "Cargando...",
    "close": "Cerrar"
  },
  "footer": {
    "copyright": "© {year} Womensworld by Johana Osorio",
    "privacy": "Privacidad",
    "cookies": "Cookies",
    "legal": "Aviso Legal"
  },
  "errors": {
    "required": "Este campo es obligatorio",
    "invalidEmail": "Introduce un email válido",
    "notFound": "Página no encontrada",
    "notFoundDescription": "La página que buscas no existe o ha sido movida.",
    "generic": "Ha ocurrido un error inesperado"
  },
  "meta": {
    "home": {
      "title": "Womensworld — Maquillaje Profesional en Barcelona | Johana Osorio",
      "description": "Maquilladora profesional a domicilio en Barcelona. Especialista en novias, moda y editorial. Maquilladora de Miss Global España."
    },
    "portfolio": {
      "title": "Portfolio — Womensworld | Trabajos de Maquillaje Profesional",
      "description": "Descubre los trabajos de Johana Osorio: maquillaje de novias, editorial, moda y hoteles en Barcelona."
    },
    "services": {
      "title": "Servicios — Womensworld | Maquillaje Profesional a Domicilio",
      "description": "Servicios de maquillaje profesional en Barcelona: novias, sesiones fotográficas, hoteles y máscara LED facial."
    },
    "about": {
      "title": "Sobre Mí — Johana Osorio | Maquilladora Profesional Barcelona",
      "description": "Conozca a Johana Osorio, estilista colombiana afincada en Barcelona. Maquilladora de Miss Global España y publicada en GEZNO Magazine."
    },
    "contact": {
      "title": "Contacto — Womensworld | Reserva tu Cita de Maquillaje",
      "description": "Contacta con Johana Osorio para reservar tu cita de maquillaje en Barcelona. WhatsApp, email o formulario de contacto."
    },
    "booking": {
      "title": "Reservar Cita — Womensworld | Maquillaje Profesional Barcelona",
      "description": "Reserva tu cita de maquillaje profesional con Johana Osorio. Consulta disponibilidad y elige la fecha perfecta."
    }
  },
  "cookie": {
    "title": "Cookies",
    "description": "Usamos cookies para mejorar tu experiencia.",
    "acceptAll": "Aceptar todas",
    "onlyNecessary": "Solo necesarias",
    "configure": "Configurar"
  }
}
```

- [ ] **Step 6: Crear mensajes EN**

```json
// src/i18n/messages/en.json — mismo structure, traducido al ingles
```
(Contenido completo en el paso de implementacion)

- [ ] **Step 7: Crear mensajes CA**

```json
// src/i18n/messages/ca.json — mismo structure, traducido al catalan
```
(Contenido completo en el paso de implementacion)

- [ ] **Step 8: Configurar next.config.ts con plugin next-intl**

```typescript
// next.config.ts
import createNextIntlPlugin from 'next-intl/plugin'
import type { NextConfig } from 'next'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
}

export default withNextIntl(nextConfig)
```

- [ ] **Step 9: Commit**

```bash
git add src/i18n/ src/middleware.ts next.config.ts
git commit -m "feat: next-intl con routing traducido ES/EN/CA + mensajes base"
```

---

### Task 5: Providers (Lenis + GSAP + Analytics + Cookies)

**Files:**
- Create: `src/components/providers/LenisProvider.tsx`
- Create: `src/components/providers/GSAPProvider.tsx`
- Create: `src/components/providers/AnalyticsProvider.tsx`
- Create: `src/components/providers/CookieConsentProvider.tsx`

**Refs:** `docs/ANIMATION_CONTRACT.md`, `docs/LEGAL_CONTRACT.md`

- [ ] **Step 1: LenisProvider**

```typescript
// src/components/providers/LenisProvider.tsx
'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReduced])

  return <>{children}</>
}
```

- [ ] **Step 2: GSAPProvider**

```typescript
// src/components/providers/GSAPProvider.tsx
'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    ScrollTrigger.defaults({
      markers: false,
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return <>{children}</>
}
```

- [ ] **Step 3: CookieConsentProvider**

```typescript
// src/components/providers/CookieConsentProvider.tsx
'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'

interface CookieConsent {
  necessary: true
  analytics: boolean
}

interface CookieConsentContextValue {
  consent: CookieConsent | null
  acceptAll: () => void
  acceptNecessary: () => void
  updateConsent: (consent: CookieConsent) => void
  hasResponded: boolean
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null)

const STORAGE_KEY = 'ww-cookie-consent'

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<CookieConsent | null>(null)
  const [hasResponded, setHasResponded] = useState(true) // true initially to avoid flash

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setConsent(JSON.parse(stored) as CookieConsent)
        setHasResponded(true)
      } else {
        setHasResponded(false)
      }
    } catch {
      setHasResponded(false)
    }
  }, [])

  const saveConsent = useCallback((newConsent: CookieConsent) => {
    setConsent(newConsent)
    setHasResponded(true)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newConsent))
    } catch {
      // localStorage unavailable
    }
  }, [])

  const acceptAll = useCallback(() => {
    saveConsent({ necessary: true, analytics: true })
  }, [saveConsent])

  const acceptNecessary = useCallback(() => {
    saveConsent({ necessary: true, analytics: false })
  }, [saveConsent])

  return (
    <CookieConsentContext.Provider
      value={{ consent, acceptAll, acceptNecessary, updateConsent: saveConsent, hasResponded }}
    >
      {children}
    </CookieConsentContext.Provider>
  )
}

export function useCookieConsent(): CookieConsentContextValue {
  const context = useContext(CookieConsentContext)
  if (!context) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider')
  }
  return context
}
```

- [ ] **Step 4: AnalyticsProvider**

```typescript
// src/components/providers/AnalyticsProvider.tsx
'use client'

import Script from 'next/script'
import { useCookieConsent } from './CookieConsentProvider'

export function AnalyticsProvider() {
  const { consent } = useCookieConsent()
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID

  if (!consent?.analytics) return null

  return (
    <>
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}
      {clarityId && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window,document,"clarity","script","${clarityId}");
          `}
        </Script>
      )}
    </>
  )
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/providers/
git commit -m "feat: providers (Lenis smooth scroll, GSAP ScrollTrigger, cookie consent, analytics)"
```

---

### Task 6: Hooks base reutilizables

**Files:**
- Create: `src/hooks/useReducedMotion.ts`
- Create: `src/hooks/useMediaQuery.ts`
- Create: `src/hooks/useInView.ts`

- [ ] **Step 1: useReducedMotion**

```typescript
// src/hooks/useReducedMotion.ts
'use client'

import { useState, useEffect } from 'react'

export function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReduced(mq.matches)

    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return prefersReduced
}
```

- [ ] **Step 2: useMediaQuery**

```typescript
// src/hooks/useMediaQuery.ts
'use client'

import { useState, useEffect } from 'react'

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(query)
    setMatches(mq.matches)

    const handler = (e: MediaQueryListEvent) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])

  return matches
}
```

- [ ] **Step 3: useInView**

```typescript
// src/hooks/useInView.ts
'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'

interface UseInViewOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
): [RefObject<T | null>, boolean] {
  const { threshold = 0.1, rootMargin = '0px', once = true } = options
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
          if (once) observer.unobserve(element)
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, inView]
}
```

- [ ] **Step 4: Commit**

```bash
git add src/hooks/
git commit -m "feat: hooks base (useReducedMotion, useMediaQuery, useInView)"
```

---

### Task 7: Layout con i18n + providers + pagina home placeholder

**Files:**
- Modify: `src/app/layout.tsx` (ya creado en Task 3)
- Create: `src/app/[locale]/layout.tsx`
- Create: `src/app/[locale]/page.tsx`
- Create: `src/app/[locale]/not-found.tsx`
- Create: `src/app/not-found.tsx`
- Create: `src/app/robots.ts`
- Create: `src/app/sitemap.ts`
- Create: `src/styles/animations.module.css`

- [ ] **Step 1: Layout raiz (ya tiene fonts, anadir lang supresion)**

El layout raiz NO tiene `lang` — eso lo pone el locale layout.
Solo debe tener fonts y el body wrapper.

(Ya creado en Task 3 — no necesita cambios)

- [ ] **Step 2: Locale layout con providers**

```typescript
// src/app/[locale]/layout.tsx
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { LenisProvider } from '@/components/providers/LenisProvider'
import { CookieConsentProvider } from '@/components/providers/CookieConsentProvider'
import { AnalyticsProvider } from '@/components/providers/AnalyticsProvider'
import type { Locale } from '@/types'

interface LocaleLayoutProps {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params

  if (!routing.locales.includes(locale as Locale)) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      <CookieConsentProvider>
        <LenisProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
          >
            Saltar al contenido principal
          </a>
          {/* Nav ira aqui en Fase 2 */}
          <main id="main">
            {children}
          </main>
          {/* Footer ira aqui en Fase 2 */}
          <AnalyticsProvider />
        </LenisProvider>
      </CookieConsentProvider>
    </NextIntlClientProvider>
  )
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}
```

- [ ] **Step 3: Home page placeholder**

```typescript
// src/app/[locale]/page.tsx
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { SITE } from '@/lib/constants'

interface HomeProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: HomeProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.home' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}`,
      languages: {
        es: `${SITE.url}/es`,
        en: `${SITE.url}/en`,
        ca: `${SITE.url}/ca`,
      },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      locale,
      type: 'website',
      siteName: SITE.name,
    },
  }
}

export default function HomePage() {
  const t = useTranslations('home')

  return (
    <section
      className="flex min-h-dvh flex-col items-center justify-center px-6 text-center"
      aria-label={t('hero.title')}
    >
      <h1 className="font-display text-hero leading-tight tracking-tight text-heading">
        {t('hero.title')}
      </h1>
      <p className="mt-6 max-w-xl text-subheading text-muted">
        {t('hero.subtitle')}
      </p>
    </section>
  )
}
```

- [ ] **Step 4: Not found pages**

```typescript
// src/app/[locale]/not-found.tsx
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('errors')

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-display text-heading">404</h1>
      <p className="mt-4 text-body-fluid text-muted">{t('notFoundDescription')}</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
      >
        {t('notFound')}
      </Link>
    </section>
  )
}
```

```typescript
// src/app/not-found.tsx
import { redirect } from 'next/navigation'

export default function RootNotFound() {
  redirect('/es')
}
```

- [ ] **Step 5: robots.ts y sitemap.ts**

```typescript
// src/app/robots.ts
import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/constants'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/'],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  }
}
```

```typescript
// src/app/sitemap.ts
import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/constants'
import { routing } from '@/i18n/routing'

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = routing.locales
  const pages = ['', '/portfolio', '/servicios', '/sobre-mi', '/contacto', '/reservas', '/lulu-nina', '/prensa', '/para-profesionales']

  return pages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${SITE.url}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: page === '' ? 'weekly' : 'monthly' as const,
      priority: page === '' ? 1.0 : 0.7,
    }))
  )
}
```

- [ ] **Step 6: CSS animations module**

```css
/* src/styles/animations.module.css */

/* Shimmer para skeleton loading */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-brand-sand) 25%,
    var(--color-brand-ivory) 50%,
    var(--color-brand-sand) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}

/* Fade in for page transitions */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.fadeIn {
  animation: fadeIn 0.5s var(--ease-out) forwards;
}
```

- [ ] **Step 7: Verificar build**

```bash
pnpm build
```

Expected: Build succeeds with 0 TypeScript errors.

- [ ] **Step 8: Commit**

```bash
git add src/app/ src/styles/animations.module.css
git commit -m "feat: layout i18n con providers + home placeholder + SEO base (robots, sitemap, metadata)"
```

---

### Task 8: Verificacion final + limpieza

- [ ] **Step 1: Eliminar archivos boilerplate de create-next-app**

Borrar los archivos por defecto que ya no necesitamos:
- `src/app/page.module.css` (si existe)
- `public/next.svg`, `public/vercel.svg` (si existen)
- `src/app/favicon.ico` (reemplazar por uno de Womensworld mas adelante)

- [ ] **Step 2: Ejecutar dev server y verificar**

```bash
pnpm dev
```

Navegar a:
- `http://localhost:3000/es` — Home en espanol
- `http://localhost:3000/en` — Home en ingles
- `http://localhost:3000/ca` — Home en catalan

Verificar: titulo se muestra en el idioma correcto, fonts cargan, colores de fondo cream.

- [ ] **Step 3: Build final**

```bash
pnpm build
```

Expected: 0 errors. Todas las rutas generadas para los 3 locales.

- [ ] **Step 4: Commit final**

```bash
git add -A
git commit -m "feat: Fase 1 completada — infraestructura Next.js 15 con Tailwind v4, next-intl y providers"
```

---

## Resumen de commits esperados

1. `feat: inicializar Next.js 15 con dependencias del proyecto`
2. `feat: design tokens Tailwind v4 + constantes + utilidades`
3. `feat: Google Fonts (Cormorant Garamond + Outfit) + TypeScript strict + tipos globales`
4. `feat: next-intl con routing traducido ES/EN/CA + mensajes base`
5. `feat: providers (Lenis smooth scroll, GSAP ScrollTrigger, cookie consent, analytics)`
6. `feat: hooks base (useReducedMotion, useMediaQuery, useInView)`
7. `feat: layout i18n con providers + home placeholder + SEO base`
8. `feat: Fase 1 completada — limpieza y verificacion`
