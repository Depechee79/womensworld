# PROMPT MAESTRO — Womensworld by Johana Osorio

> **USO**: Pegar este prompt completo en Claude Code CLI dentro de la carpeta `C:\Users\AITOR\Desktop\YOHANA`.
> **Comando recomendado**: `claude -n "womensworld-setup" --dangerously-skip-permissions`
> Después pegar este documento entero como primer mensaje.

---

## CONTEXTO DEL PROYECTO

Construye un portfolio web premium nivel Awwwards para **Johana Osorio**, maquilladora profesional en Barcelona.

### Datos de Johana
- **Nombre**: Johana Osorio
- **Marca**: Womensworld
- **Instagram**: @Womensworld.bcn
- **Teléfono**: 644147783
- **Email**: Elpoderfemenino29@gmail.com
- **Ubicación base**: Barcelona, Eixample (se desplaza para bodas/eventos por toda España)
- **Formación**: Estilista profesional en Colombia, perfeccionada en Europa
- **Hito profesional**: Maquilladora de Miss Global España (Raquel Robles)
- **Experiencia**: 4 años dirigiendo negocio propio (moda + peluquería + estética)
- **Diferenciador**: Su Pomerania "Lulú Nina" participa como co-model en sesiones y revistas
- **Servicios**: Novias, fotografía/moda, hoteles a domicilio, máscara LED facial

### Material disponible
- `pictures/` — 28 fotos profesionales (novias, glamour, fashion, estudio)
- `Leydy portafolio.pdf` — Portafolio completo con biografía y servicios
- `styleWeb.md` — Design system extraído de gsproductions.co.za (Awwwards winner) como referencia visual

### Objetivos del sitio (los 4 simultáneamente)
1. **Captación de clientas directas** — novias, mujeres buscando maquillaje profesional
2. **Tarjeta de presentación profesional** — credencial para hoteles, fotógrafos, agencias
3. **Plataforma de marca personal** — posicionar "Womensworld" con blog y contenido
4. **E-commerce completo** — tienda online + sistema de reservas de citas

---

## STACK TECNOLÓGICO (versiones 2026)

```
Framework:        Next.js 15 (App Router, RSC, ISR)
Lenguaje:         TypeScript 5 (strict mode)
Styling:          Tailwind CSS v4 + CSS Modules (animaciones complejas)
Animaciones:      GSAP (ScrollTrigger, SplitText) + Lenis (smooth scroll) + Framer Motion
CMS:              Sanity v3 (headless, visual editing, free tier)
i18n:             next-intl (routing por prefijo: /es, /en, /ca)
Pagos:            Stripe (Checkout + Payment Links)
Reservas:         Cal.com (embebido) o custom con Sanity
Imágenes:         next/image + Sanity CDN (transformaciones automáticas)
Email:            React Email + Resend (transaccional)
Analytics:        Vercel Analytics + Google Analytics 4 + Hotjar (free)
Hosting:          Vercel (free tier provisional)
Testing:          Vitest + Playwright
Linting:          ESLint + Prettier
Package manager:  pnpm
```

---

## FASES DE EJECUCIÓN

### ═══════════════════════════════════════
### FASE 0: INFRAESTRUCTURA BASE
### ═══════════════════════════════════════

**Skills a invocar**: `/update-config`, `/skill-creator`

**Paso 0.1 — Inicializar proyecto**
```bash
git init
pnpm create next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm
```

**Paso 0.2 — Instalar dependencias**
```bash
# Core
pnpm add next-intl @sanity/client @sanity/image-url next-sanity
pnpm add stripe @stripe/stripe-js
pnpm add gsap @studio-freight/lenis framer-motion
pnpm add @react-email/components resend
pnpm add lucide-react

# Dev
pnpm add -D @types/node @types/react vitest @vitejs/plugin-react
pnpm add -D playwright @playwright/test
pnpm add -D prettier eslint-config-prettier
pnpm add -D @sanity/vision sanity
```

**Paso 0.3 — Crear estructura `.claude/`**

Crear `.claude/settings.json`:
```json
{
  "model": "claude-opus-4-6",
  "permissions": {
    "allow": [
      "Read", "Write", "Edit", "Glob", "Grep",
      "Bash(pnpm *)", "Bash(git *)", "Bash(npx *)",
      "Bash(node *)", "Bash(ls *)", "Bash(cat *)",
      "Bash(mkdir *)", "Bash(cp *)", "Bash(mv *)"
    ],
    "deny": [
      "Read(./.env)",
      "Read(./.env.local)",
      "Write(./.env)",
      "Write(./.env.local)"
    ]
  }
}
```

**Paso 0.4 — Crear `.claude/rules/` (4 reglas auto-load)**

Archivo `.claude/rules/00-regla-suprema.md`:
```markdown
---
globs: "**/*"
---
# REGLA SUPREMA — Protocolo obligatorio en cada tarea

## Protocolo de 7 fases (NO SALTARSE NINGUNA):
1. **Checklist** — Extraer TODOS los requisitos de la tarea
2. **Leer contratos** — Consultar contratos relevantes en docs/
3. **Leer código** — Leer TODO el código afectado antes de modificar
4. **Pensar** — Identificar ambigüedades, preguntar si hay dudas
5. **Planificar** — Definir approach antes de implementar
6. **Ejecutar** — Implementar con calidad 10/10
7. **Verificar** — Comprobar zero regresión, build pasa, sin console.log

## Reglas absolutas:
- TypeScript strict: 0 `any`, 0 `@ts-ignore`, 0 `as unknown as X`
- 0 console.log en código final
- 0 datos hardcodeados que deban ser dinámicos
- Error handling completo con try/catch
- Loading states en toda operación async
- Mobile first SIEMPRE
- Accesibilidad WCAG 2.2 AA
- Commits descriptivos en español, formato convencional
```

Archivo `.claude/rules/01-frontend.md`:
```markdown
---
globs: "src/**/*.{tsx,ts,css}"
---
# Reglas Frontend

- Componentes: PascalCase, un componente por archivo
- Hooks custom: prefijo `use`, en `/hooks`
- Imports ordenados: React → librerías externas → internos → tipos → estilos
- Responsive: mobile first con container queries (@container) preferido sobre media queries
- Colores: SOLO desde design tokens (tailwind.config.ts), NUNCA hardcoded
- Animaciones: GSAP para scroll-triggered, Framer Motion para interacciones UI, CSS para micro-interacciones
- Imágenes: SIEMPRE next/image con sizes, priority solo above-the-fold
- Textos: SIEMPRE desde archivos i18n (next-intl), NUNCA hardcoded
- z-index: SOLO desde constantes Z_INDEX, NUNCA valores mágicos
```

Archivo `.claude/rules/02-sanity.md`:
```markdown
---
globs: "sanity/**/*"
---
# Reglas Sanity CMS

- Schemas tipados con TypeScript
- Queries GROQ tipadas con zod o schema inference
- Imágenes siempre con hotspot + crop
- Documentos siempre con campo `language` para i18n
- Slugs únicos por idioma
- Preview configuration en cada schema
- Validación de campos obligatorios en el schema, no en el frontend
```

Archivo `.claude/rules/03-seo.md`:
```markdown
---
globs: "src/app/**/{page,layout,metadata}.{ts,tsx}"
---
# Reglas SEO

- Cada página DEBE tener generateMetadata() con title, description, openGraph, alternates (hreflang)
- Schema markup JSON-LD en cada página relevante (LocalBusiness, BeautySalon, Product, BlogPosting, BreadcrumbList)
- Imágenes con alt descriptivo SIEMPRE (nunca vacío, nunca genérico)
- URLs limpias, sin IDs, con slugs descriptivos
- Canonical URL en todas las páginas
- hreflang para las 3 lenguas (es, en, ca)
- Sitemap dinámico desde generateSitemap()
```

**Paso 0.5 — Crear CLAUDE.md (< 2.500 tokens)**

```markdown
# Womensworld — Portfolio Johana Osorio

## Qué es
Portfolio web premium + e-commerce + reservas para Johana Osorio, maquilladora profesional en Barcelona.
Next.js 15 + Sanity CMS + Stripe + GSAP + Lenis. Trilingüe ES/EN/CAT. Mobile first.

## Reglas absolutas
1. ZERO REGRESIÓN — verificar estado previo antes y después de modificar
2. BLOQUEO POR DEFECTO — solo modificar lo explícitamente nombrado en la tarea
3. PRODUCTION-READY — TypeScript strict, error handling, loading states
4. CALIDAD 10/10 — dentro del scope. Fuera del scope: reportar, NO tocar
5. LEE ANTES DE ACTUAR — nunca asumir estado del código
6. MOBILE FIRST — siempre diseñar para móvil primero
7. i18n OBLIGATORIO — todo texto visible desde archivos de traducción

## Stack
Next.js 15 (App Router) | TypeScript 5 strict | Tailwind v4 + CSS Modules
GSAP + Lenis + Framer Motion | Sanity v3 | Stripe | next-intl
React Email + Resend | Vercel | Vitest + Playwright

## Estructura de imports
@/* → src/
@/components/* → Componentes UI
@/lib/* → Utilidades, servicios, config
@/sanity/* → Schemas, queries, client
@/styles/* → CSS Modules para animaciones
@/i18n/* → Traducciones ES/EN/CAT

## Contratos (source of truth — docs/)
Leer el contrato relevante ANTES de tocar cualquier área:
VISUAL, UX, ANIMATION, CMS, SEO, ECOMMERCE, PERFORMANCE,
DEPLOYMENT, I18N, LEGAL, ACCESSIBILITY, COMMUNICATIONS

## Convenciones
- Componentes: PascalCase, 1 por archivo
- Hooks: prefijo `use`, carpeta hooks/
- Commits: español, convencional, descriptivos
- Solo rama main, siempre deployable
- 0 console.log, 0 any, 0 ts-ignore

## Skills del proyecto
/design-system — tokens, componentes, patrones UI
/sanity-guide — schemas CMS, queries GROQ
/inspector — verificación Playwright de TODAS las páginas
/scanner — auditoría contra contratos
```

**Paso 0.6 — Crear 4 skills custom del proyecto**

Crear `.claude/skills/design-system/SKILL.md`:
```markdown
---
name: design-system
description: Catálogo completo del sistema de diseño Womensworld. Tokens, componentes, animaciones, patrones. Usar al crear/modificar UI.
---
# Design System Womensworld

## Referencia visual
Inspirado en gsproductions.co.za (Awwwards). Estética editorial, minimal, cinematográfica.
Consultar `styleWeb.md` en la raíz para tokens exactos de la referencia.

## Principios
- Elegancia sobre complejidad
- Espacios generosos, respiración visual
- Tipografía como elemento protagonista
- Imágenes full-bleed como lienzos
- Animaciones sutiles que acompañan, no distraen
- Mobile first: la experiencia móvil es la principal

## Verificación
Al crear/modificar cualquier componente:
1. ¿Usa tokens del design system? (no colores/tamaños hardcoded)
2. ¿Es responsive mobile first?
3. ¿Tiene animación de entrada? (GSAP ScrollTrigger)
4. ¿Textos desde i18n?
5. ¿Accesible? (contraste, focus, aria-labels)
6. ¿Consistente con el resto del sitio?
```

Crear `.claude/skills/sanity-guide/SKILL.md`:
```markdown
---
name: sanity-guide
description: Arquitectura Sanity CMS de Womensworld. Schemas, relaciones, queries GROQ, patrones. Usar al tocar CMS o contenido.
---
# Sanity CMS — Womensworld

## Schemas
- portfolio (categoría, imágenes, cliente, descripción, slug, language)
- service (tipo, descripción, incluye[], precio_desde, slug, language)
- blogPost (título, contenido, categoría, tags, autor, slug, language)
- product (nombre, precio, descripción, imágenes, stock, slug, language)
- testimonial (nombre, texto, servicio, estrellas, foto)
- location (ciudad, slug, contenido SEO, language)
- siteSettings (logo, redes, teléfono, email, horarios)
- luluNina (fotos, bio, apariciones)

## Queries GROQ
Toda query debe ser tipada. Usar zod para validación runtime.
Prefetch en Server Components con revalidación ISR.

## i18n en Sanity
Cada documento tiene campo `language: 'es' | 'en' | 'ca'`.
Documentos relacionados por referencia `_ref` al documento base.
```

Crear `.claude/skills/inspector/SKILL.md`:
```markdown
---
name: inspector
description: Verificación anti-regresiones con Playwright. Navega TODAS las páginas, verifica consola, datos y visual. OBLIGATORIO al final de cada sesión.
---
# Inspector — Verificación completa

## Protocolo
1. Abrir navegador con Playwright
2. Navegar cada página del sitemap en los 3 idiomas
3. Verificar: sin errores de consola, sin 404, sin layout roto
4. Verificar: imágenes cargan, textos no están vacíos
5. Verificar: navegación funciona, links no rotos
6. Verificar: responsive en 375px, 768px, 1440px
7. Capturar screenshots de evidencia
8. Reportar hallazgos

## Cuándo ejecutar
- Al final de CADA sesión de desarrollo
- Después de cambios en layout, nav o i18n
- Antes de deploy
```

Crear `.claude/skills/scanner/SKILL.md`:
```markdown
---
name: scanner
description: Auditoría exhaustiva de calidad. Verifica cualquier sección contra contratos del proyecto. Usar cuando se completa una feature o fase.
---
# Scanner — Auditoría de calidad

## Qué audita
1. TypeScript strict (0 any, 0 ts-ignore)
2. Textos i18n (0 strings hardcoded visibles)
3. Responsive mobile first
4. Accesibilidad (contraste, alt, aria, focus)
5. SEO (metadata, schema, alt, semantic HTML)
6. Performance (next/image, lazy loading, bundle size)
7. Seguridad (sanitización inputs, CSRF, XSS)
8. Convenciones de código (imports, naming, estructura)

## Output
Reporte con:
- ✅ Lo que pasa
- ❌ Lo que falla (con archivo:línea)
- ⚠️ Warnings (mejoras opcionales)
```

### ═══════════════════════════════════════
### FASE 1: DOCUMENTACIÓN COMPLETA
### ═══════════════════════════════════════

**Skills a invocar**: `/docs-architect`, `/mermaid-diagrams`, `/copywriting`

Crear la carpeta `docs/` con TODOS los contratos. Cada contrato es source of truth de su área.

**Contratos a crear (14):**

1. **`docs/VISUAL_CONTRACT.md`** — Paleta de colores (tonos rosados/nudes/dorados inspirados en makeup + neutrales elegantes), tipografía (seleccionar Google Fonts premium: una display para títulos como Playfair Display o Cormorant Garamond, una sans para body como Inter o Outfit), sistema de espaciado (8px grid), sombras, bordes, border-radius, sistema de iconos (Lucide), sistema tipográfico fluido inspirado en gsproductions (calc(100vw / var(--gfs)))

2. **`docs/UX_CONTRACT.md`** — Arquitectura de información, user flows (visitante → portfolio → servicio → reserva/contacto), estados de UI (loading, empty, error, success), navegación (fixed nav con mix-blend-mode difference como gsproductions), mobile first breakpoints, scroll behavior, page transitions

3. **`docs/ANIMATION_CONTRACT.md`** — Catálogo de animaciones GSAP (fadeUp, clipReveal, parallax, stagger, textSplit), configuración Lenis (smooth scroll), Framer Motion para UI interactions, easing curves (referencia styleWeb.md), performance rules (will-change, GPU layers, intersection observer), transiciones de página

4. **`docs/CMS_CONTRACT.md`** — Schemas Sanity completos (portfolio, service, blogPost, product, testimonial, location, siteSettings, luluNina), relaciones entre schemas, queries GROQ tipadas, estrategia i18n en Sanity (document-level), webhooks, preview mode, visual editing setup

5. **`docs/SEO_CONTRACT.md`** — Keywords target por idioma y servicio ("maquilladora novias barcelona", "makeup artist barcelona", "maquillatge nuvia barcelona"), estrategia de contenido blog, schema markup por tipo de página, meta tags, Open Graph, hreflang, sitemap dinámico, robots.txt, Google Business Profile, páginas de localización programáticas, estrategia de link building local

6. **`docs/ECOMMERCE_CONTRACT.md`** — Stripe checkout flow, productos (tipos, precios, stock), gift cards, packs, programa de referidos (10% descuento), sistema de reservas (Cal.com embed o custom), carrito, pasarela de pago, confirmaciones, facturación, política de cancelación

7. **`docs/PERFORMANCE_CONTRACT.md`** — Core Web Vitals targets (LCP <2.5s, CLS <0.1, INP <200ms), budget de bundle (<200KB JS first load), estrategia de imágenes (Sanity CDN, AVIF/WebP, lazy loading, blur placeholder), code splitting por ruta, prefetch inteligente, caché headers, Vercel Edge

8. **`docs/DEPLOYMENT_CONTRACT.md`** — Vercel config (vercel.json), variables de entorno, CI/CD (GitHub Actions), preview deployments, dominio provisional, dominio final (cuando se compre), redirects, headers de seguridad, rollback procedure

9. **`docs/I18N_CONTRACT.md`** — next-intl config, routing (/es, /en, /ca), archivos de traducción (messages/es.json, en.json, ca.json), fallback chain (ca → es → en), SEO por idioma (hreflang, canonical), Sanity i18n strategy, formateo fechas/precios por locale, detección idioma del navegador

10. **`docs/LEGAL_CONTRACT.md`** — RGPD (Reglamento General de Protección de Datos), LSSI-CE (Ley de Servicios de la Sociedad de la Información España), política de privacidad, política de cookies (con banner y gestión de consentimiento), aviso legal, condiciones de venta (tienda), política de cancelación (reservas), textos legales en 3 idiomas

11. **`docs/ACCESSIBILITY_CONTRACT.md`** — WCAG 2.2 AA compliance, contraste mínimo 4.5:1, focus visible en todos los interactivos, alt text en todas las imágenes, aria-labels en iconos, skip navigation, reducción de movimiento (prefers-reduced-motion), navegación por teclado completa, formularios accesibles con labels y error messages

12. **`docs/COMMUNICATIONS_CONTRACT.md`** — Sistema completo de comunicaciones:
    - 9 emails transaccionales (confirmación reserva, recordatorio 24h, post-servicio, confirmación compra, bienvenida newsletter, newsletter mensual, carrito abandonado, gift card, solicitud reseña)
    - 6 WhatsApp templates (confirmación, recordatorio 24h, recordatorio 2h, seguimiento, fuera de horario, presupuesto)
    - 5 notificaciones admin (nueva reserva, nuevo pedido, nuevo contacto, nueva review, recordatorio fotos)
    - Tono de voz: cercano, profesional, cálido, femenino sin ser cursi
    - Branding consistente en todos los canales

13. **`docs/EMAIL_TEMPLATES_SPEC.md`** — Diseño de cada email con React Email: estructura HTML responsive, branding Womensworld (logo, colores, tipografía), copy por idioma (ES/EN/CAT), CTA buttons, footer legal, link de baja

14. **`docs/WHATSAPP_FLOWS.md`** — Flujos conversacionales: primera consulta → presupuesto → reserva → recordatorio → post-servicio → review. Templates pre-aprobados por WhatsApp Business API. PDF auto-generado para presupuestos con branding.

**Referencias a crear (3):**

15. **`docs/BRAND_BRIEF.md`** — Marca Womensworld: misión, visión, valores, personalidad (sofisticada, cercana, empoderada), voz y tono (profesional pero cálida, nunca fría), audiencia target (mujeres 25-45, novias, profesionales, turistas), competencia, posicionamiento diferencial (experiencia personalizada + Lulú Nina + Miss Global España)

16. **`docs/CONTENT_MAP.md`** — Contenido necesario por sección: copy de cada página, textos CTA, testimonios placeholder, contenido blog inicial (5 títulos SEO), descripción de servicios, FAQ

17. **`docs/KEYWORD_RESEARCH.md`** — Keywords por idioma:
    - ES: "maquilladora novias barcelona", "maquillaje profesional barcelona", "makeup artist bodas"
    - EN: "makeup artist barcelona", "bridal makeup spain", "wedding makeup artist"
    - CA: "maquillatge nuvia barcelona", "maquilladora professional barcelona"
    - Keywords por localidad: sitges, tarragona, girona, costa brava
    - Keywords por servicio: maquillaje novia, maquillaje editorial, servicio belleza hotel
    - Long tail: "cuánto cuesta maquilladora novia barcelona", "mejor maquilladora bodas cataluña"

**Índice y tracking:**

18. **`docs/DOCS_INDEX.md`** — Índice navegable de toda la documentación con links y descripción de cada documento

19. **`docs/BACKLOG.md`** — Todas las fases del proyecto, estado de cada una, tareas pendientes, decisiones tomadas. Source of truth del progreso.

### ═══════════════════════════════════════
### FASE 2: DESIGN SYSTEM + ESTRUCTURA APP
### ═══════════════════════════════════════

**Skills a invocar**: `/frontend-design`, `/design-system-patterns`, `/tailwind-patterns`, `/responsive-design`

**Paso 2.1 — Estructura de carpetas del código**

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx              # Layout raíz con Nav + Footer + LenisProvider
│   │   ├── page.tsx                # Home (Hero + highlights)
│   │   ├── sobre-mi/page.tsx
│   │   ├── portfolio/
│   │   │   ├── page.tsx            # Grid con filtros
│   │   │   └── [slug]/page.tsx     # Proyecto individual
│   │   ├── servicios/
│   │   │   ├── page.tsx            # Overview
│   │   │   ├── novias/page.tsx
│   │   │   ├── fotografia/page.tsx
│   │   │   ├── hoteles/page.tsx
│   │   │   └── led-facial/page.tsx
│   │   ├── tienda/
│   │   │   ├── page.tsx            # Catálogo
│   │   │   ├── [slug]/page.tsx     # Producto
│   │   │   └── checkout/page.tsx
│   │   ├── reservas/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── lulu-nina/page.tsx
│   │   ├── contacto/page.tsx
│   │   ├── prensa/page.tsx
│   │   ├── para-profesionales/page.tsx
│   │   ├── localidades/
│   │   │   └── [slug]/page.tsx     # SEO programático
│   │   ├── recursos/
│   │   │   └── guia-maquillaje-novias/page.tsx
│   │   └── legal/
│   │       ├── privacidad/page.tsx
│   │       ├── cookies/page.tsx
│   │       └── aviso-legal/page.tsx
│   ├── api/
│   │   ├── stripe/
│   │   │   └── webhook/route.ts
│   │   ├── contact/route.ts
│   │   ├── newsletter/route.ts
│   │   └── revalidate/route.ts     # Sanity webhook revalidation
│   ├── sitemap.ts
│   ├── robots.ts
│   └── not-found.tsx
│
├── components/
│   ├── atoms/
│   │   ├── Button.tsx
│   │   ├── Link.tsx
│   │   ├── Image.tsx              # Wrapper next/image con parallax GSAP
│   │   ├── Badge.tsx
│   │   ├── Icon.tsx
│   │   ├── Input.tsx
│   │   ├── Textarea.tsx
│   │   ├── Select.tsx
│   │   ├── Pill.tsx               # Filtros portfolio
│   │   └── Spinner.tsx
│   ├── molecules/
│   │   ├── Nav.tsx                # Fixed, mix-blend-mode: difference
│   │   ├── Footer.tsx
│   │   ├── CookieBanner.tsx
│   │   ├── PortfolioCard.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── TestimonialCard.tsx
│   │   ├── ProductCard.tsx
│   │   ├── BlogCard.tsx
│   │   ├── ContactForm.tsx
│   │   ├── NewsletterForm.tsx
│   │   ├── WhatsAppCTA.tsx        # Floating WhatsApp button
│   │   ├── LanguageSwitcher.tsx
│   │   ├── BookingCTA.tsx         # Sticky "Reservar ahora"
│   │   ├── SocialProof.tsx        # Contadores
│   │   └── ScrollProgress.tsx
│   ├── organisms/
│   │   ├── Hero.tsx               # Cinematográfico, fullscreen
│   │   ├── PortfolioGrid.tsx      # Con filtros animados
│   │   ├── PortfolioSlider.tsx    # Horizontal scroll (stills)
│   │   ├── ServicesSection.tsx
│   │   ├── TestimonialsSlider.tsx
│   │   ├── InstagramFeed.tsx
│   │   ├── GoogleReviews.tsx
│   │   ├── PressSection.tsx
│   │   ├── LuluNinaSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── CalendarEmbed.tsx      # Cal.com
│   │   └── LocationHero.tsx       # Para páginas de localidad
│   └── providers/
│       ├── LenisProvider.tsx      # Smooth scroll
│       ├── GSAPProvider.tsx       # GSAP ScrollTrigger setup
│       ├── AnalyticsProvider.tsx  # GA4 + Vercel Analytics
│       └── CookieConsentProvider.tsx
│
├── hooks/
│   ├── useScrollAnimation.ts     # GSAP ScrollTrigger hook
│   ├── useParallax.ts
│   ├── useMediaQuery.ts
│   ├── useReducedMotion.ts
│   ├── useLocale.ts
│   └── useCart.ts                 # Tienda
│
├── lib/
│   ├── sanity/
│   │   ├── client.ts
│   │   ├── queries.ts            # Todas las GROQ queries tipadas
│   │   ├── image.ts              # URL builder
│   │   └── types.ts              # Tipos inferidos de schemas
│   ├── stripe/
│   │   ├── client.ts
│   │   ├── actions.ts            # Server actions
│   │   └── webhooks.ts
│   ├── email/
│   │   ├── send.ts
│   │   └── templates/            # React Email templates
│   │       ├── BookingConfirmation.tsx
│   │       ├── Reminder24h.tsx
│   │       ├── PostService.tsx
│   │       ├── PurchaseConfirmation.tsx
│   │       ├── WelcomeNewsletter.tsx
│   │       ├── Newsletter.tsx
│   │       ├── AbandonedCart.tsx
│   │       ├── GiftCard.tsx
│   │       └── ReviewRequest.tsx
│   ├── analytics.ts
│   ├── constants.ts              # Z_INDEX, BREAKPOINTS, etc.
│   └── utils.ts                  # Formatters, validators
│
├── styles/
│   ├── globals.css               # Tailwind base + custom properties
│   ├── animations.module.css     # Animaciones complejas (clip-path, etc.)
│   ├── nav.module.css
│   └── typography.module.css     # Sistema tipográfico fluido
│
├── i18n/
│   ├── request.ts                # next-intl config
│   ├── routing.ts                # Routing config
│   └── messages/
│       ├── es.json
│       ├── en.json
│       └── ca.json
│
└── types/
    └── index.ts                  # Tipos globales del proyecto

sanity/
├── schemas/
│   ├── portfolio.ts
│   ├── service.ts
│   ├── blogPost.ts
│   ├── product.ts
│   ├── testimonial.ts
│   ├── location.ts
│   ├── siteSettings.ts
│   └── luluNina.ts
├── sanity.config.ts
├── sanity.cli.ts
└── desk/
    └── structure.ts              # Custom desk structure
```

**Paso 2.2 — Design Tokens**

Definir en `tailwind.config.ts` los tokens del proyecto:
- Paleta inspirada en el mundo beauty: rosados, nudes, dorados, con base neutral elegante
- Tipografía: display font (serif elegante) + body font (sans limpia)
- Sistema de espaciado 8px grid
- Sombras sutiles, elevación mínima
- Border radius: sharp (0) para contenedores, pill para buttons/badges
- Transiciones: easings de gsproductions como referencia

**Paso 2.3 — Componentes base**

Crear TODOS los componentes listados arriba. Cada uno:
- TypeScript strict
- Props tipadas con interface
- Responsive mobile first
- Animación de entrada con GSAP ScrollTrigger
- Textos desde i18n
- Accesible (aria-labels, focus, contraste)

### ═══════════════════════════════════════
### FASE 3: CMS SANITY
### ═══════════════════════════════════════

**Skills a invocar**: `/sanity-guide` (custom)

- Configurar Sanity Studio embebido o separado
- Crear TODOS los schemas listados
- Configurar preview mode
- Crear dataset con contenido seed (datos de Johana del PDF)
- Configurar webhook para revalidación ISR en Vercel
- Subir las 28 fotos como contenido inicial del portfolio

### ═══════════════════════════════════════
### FASE 4: PÁGINAS COMPLETAS
### ═══════════════════════════════════════

**Skills a invocar**: `/frontend-design`, `/frontend-developer`, `/react-dev`, `/seo-audit`, `/copywriting`

Construir CADA página del sitemap con:
- generateMetadata() completo (title, description, OG, hreflang)
- Schema markup JSON-LD apropiado
- Data fetching desde Sanity (Server Components)
- Animaciones de entrada
- Responsive mobile first
- i18n completo

Páginas especiales:
- **Home**: Hero fullscreen cinematográfico, highlights de portfolio, servicios, testimonios, CTA
- **Portfolio**: Grid con filtros animados (GSAP), lightbox, lazy loading
- **Localidades**: Generadas dinámicamente desde Sanity, SEO programático

### ═══════════════════════════════════════
### FASE 5: FUNCIONALIDADES
### ═══════════════════════════════════════

**Skills a invocar**: `/stripe-integration`, `/security-review`

- Stripe checkout para tienda
- Cal.com embed para reservas
- Formulario de contacto (con Resend)
- WhatsApp floating CTA (mobile: bottom-right, expandible)
- Newsletter signup (Resend list)
- Instagram feed widget
- Google Reviews widget
- Lead magnet download gate (email → PDF)
- Programa de referidos (código único por clienta)
- Carrito de compra (estado local + Stripe)

### ═══════════════════════════════════════
### FASE 6: COMUNICACIONES
### ═══════════════════════════════════════

**Skills a invocar**: `/copywriting`, `/content-creator`

- 9 email templates con React Email (responsive, branded)
- Copy en 3 idiomas para cada email
- Configuración Resend (API keys, dominio)
- PDF generator para presupuestos (con branding Womensworld)
- WhatsApp Business integration o links directos con texto pre-filled

### ═══════════════════════════════════════
### FASE 7: SEO & ANALYTICS
### ═══════════════════════════════════════

**Skills a invocar**: `/seo-audit`, `/content-creator`, `/seo-meta-optimizer`

- Sitemap dinámico (todas las páginas + portfolio items + blog posts + productos + localidades)
- robots.txt
- Schema markup completo por tipo de página
- Google Analytics 4 setup
- Vercel Analytics
- Hotjar snippet
- Verificación Google Search Console
- Open Graph images dinámicas (next/og)

### ═══════════════════════════════════════
### FASE 8: LEGAL + RGPD
### ═══════════════════════════════════════

- Política de privacidad (3 idiomas)
- Política de cookies + banner con gestión de consentimiento
- Aviso legal (3 idiomas)
- Condiciones de venta (3 idiomas)
- Política de cancelación (3 idiomas)
- Consentimiento explícito en formularios
- Derecho al olvido

### ═══════════════════════════════════════
### FASE 9: TESTING & QA
### ═══════════════════════════════════════

**Skills a invocar**: `/playwright-skill`, `/e2e-testing-patterns`, `/test-fixing`, `/inspector` (custom)

- E2E tests: navegación completa en 3 idiomas
- E2E tests: flujo reserva completo
- E2E tests: flujo compra completo
- E2E tests: formulario contacto
- Lighthouse audit (score >90 en todas las categorías)
- Cross-browser: Chrome, Safari, Firefox
- Mobile testing: 375px, 414px, 768px, 1024px, 1440px
- Verificación i18n: 0 textos sin traducir
- Verificación accesibilidad: axe-core

### ═══════════════════════════════════════
### FASE 10: DEPLOYMENT
### ═══════════════════════════════════════

**Skills a invocar**: `/verification-before-completion`

- Configurar Vercel project
- Variables de entorno (Sanity, Stripe, Resend, GA4)
- Deploy preview
- Verificación post-deploy completa
- Configurar dominio provisional
- Performance audit en producción

---

## REFERENCIA COMPLETA — CLAUDE CODE CLI

### Arranque de sesiones
```bash
claude -n "womensworld-fase-X"                    # Nombrar cada sesión para recuperarla
claude --continue (-c)                             # Retomar la sesión más reciente
claude -r "womensworld-fase-X" (--resume)          # Retomar sesión por nombre
claude -w rama                                     # Abrir en git worktree aislado
claude -p "prompt"                                 # Modo no interactivo (scripts)
claude --dangerously-skip-permissions              # Sin pausas de permisos
claude --max-budget-usd 5.00                       # Límite de gasto por sesión
```

### Prefijos dentro de la sesión
```
!comando              → Bash directo sin pasar por Claude (ahorra tokens)
@ruta/archivo          → Referencia archivo directamente (va al grano)
&comando;              → Lanza en background (sigues trabajando)
/btw pregunta          → Pregunta lateral sin perder contexto actual
```

### Atajos de teclado esenciales
```
shift + tab            → Acepta TODOS los cambios pendientes de golpe
alt + v                → Pega imagen directamente (capturas, diseños, errores)
ctrl + shift + −       → Deshacer el último cambio
shift + ↵              → Nueva línea en el prompt sin enviarlo
ctrl + g               → Abre el prompt en editor externo (VSCode)
ctrl + o               → Output verbose — ves cada paso del agente
ctrl + t               → Muestra/oculta tareas en background
doble ESC              → Borra el input actual
meta + p               → Cambia de modelo sobre la marcha
```

### Comandos nativos de Claude Code
```
/plan          → Planifica antes de ejecutar — apruebas tú primero
/fast          → Modo rápido (mismo modelo, salida 2.5x más rápida)
/compact       → Comprime historial — USAR cuando sesión sea larga o agente ignore instrucciones
/cost          → Muestra coste acumulado de la sesión
/usage         → Límites del plan y estado de consumo
/tasks         → Ver procesos corriendo en background
/doctor        → Diagnóstico de config y conexión
/rewind        → Revierte conversación y archivos a punto anterior
/skills        → Lista todos los skills disponibles (built-in + custom)
/clear         → Limpia historial — empezar tarea nueva limpia
/debug         → Autodiagnóstico cuando algo falla raro
/review        → Revisa cambios locales del branch actual
```

### Trucos pro
```
/compact estratégico   → Usar cuando la sesión lleve horas y Claude empiece a ignorar instrucciones
cat error.log | claude -p "explica"  → Pipear output de terminal para análisis instantáneo
CLAUDE.md < 2.500 tokens  → Si es más largo, Claude ignora instrucciones enterradas (mover a skills)
```

---

## CATÁLOGO COMPLETO DE SKILLS DISPONIBLES

### Workflow y proceso
| Skill | Cuándo usar |
|-------|-------------|
| `/brainstorming` | ANTES de crear features, componentes o funcionalidad. Valida requisitos y diseño |
| `/writing-plans` | Crear planes detallados a partir de specs ANTES de tocar código |
| `/executing-plans` | Ejecutar planes escritos con checkpoints de revisión |
| `/concise-planning` | Generar checklist atómico y accionable para tareas de código |
| `/planning-with-files` | Planificación Manus-style con task_plan.md, findings.md, progress.md |
| `/test-driven-development` | TDD: escribir tests ANTES del código de implementación |
| `/systematic-debugging` | Debugging estructurado ante bugs, fallos de tests o comportamiento inesperado |
| `/verification-before-completion` | OBLIGATORIO antes de declarar trabajo completado. Evidencia > afirmaciones |
| `/dispatching-parallel-agents` | Paralelizar 2+ tareas independientes con subagentes |
| `/subagent-driven-development` | Ejecutar planes con tareas independientes usando subagentes |
| `/finishing-a-development-branch` | Guía de cierre: merge, PR o cleanup |
| `/requesting-code-review` | Solicitar review al completar features o antes de merge |
| `/receiving-code-review` | Procesar feedback de review con rigor técnico |
| `/using-git-worktrees` | Worktrees aislados para features que necesitan separación |

### Calidad de código
| Skill | Cuándo usar |
|-------|-------------|
| `/simplify` | Revisa código reciente: reutilización, calidad, eficiencia. 3 agentes paralelos |
| `/clean-code` | Estándares pragmáticos: conciso, directo, sin over-engineering |
| `/code-reviewer` | Review automático: seguridad, rendimiento, fiabilidad. Usar PROACTIVAMENTE |
| `/find-bugs` | Detecta bugs, vulnerabilidades y problemas de calidad en cambios locales |
| `/lint-and-validate` | Control de calidad automático, linting y análisis estático tras cada modificación |
| `/production-code-audit` | Scan autónomo línea-a-línea. Calidad corporativa |
| `/fix-review` | Verificar que commits de fix resuelven hallazgos sin nuevos bugs |
| `/reducing-entropy` | Minimizar tamaño del codebase. Solo activar manualmente |

### Frontend
| Skill | Cuándo usar |
|-------|-------------|
| `/frontend-design` | Interfaces production-grade, NO estética genérica de IA. USAR SIEMPRE al crear UI |
| `/frontend-developer` | Componentes React, layouts responsivos, state. React 19 + Next.js 15 |
| `/react-dev` | Patrones React 19 + TypeScript: hooks tipados, eventos, Server Components |
| `/react-patterns` | Hooks, composición, rendimiento, TypeScript best practices |
| `/react-useeffect` | Cuándo NO usar useEffect — alternativas mejores |
| `/react-state-management` | Zustand, Jotai, React Query — elegir solución correcta |
| `/tailwind-patterns` | Tailwind CSS v4: config CSS-first, container queries, tokens |
| `/responsive-design` | Container queries, fluid typography, CSS Grid, mobile first |
| `/design-system-patterns` | Design tokens, theming, component architecture |
| `/vercel-react-best-practices` | Optimización React/Next.js según Vercel Engineering |
| `/vercel-composition-patterns` | Patrones de composición React escalables |

### Backend / CMS / Pagos
| Skill | Cuándo usar |
|-------|-------------|
| `/stripe-integration` | Stripe: checkout, suscripciones, webhooks, PCI-compliant |
| `/nodejs-backend-patterns` | API routes, middleware, error handling, auth |
| `/api-patterns` | REST vs GraphQL vs tRPC, versionado, paginación |
| `/auth-implementation-patterns` | JWT, OAuth2, sesiones, RBAC |
| `/database-design` | Schemas, indexación, ORM, serverless databases |

### Testing
| Skill | Cuándo usar |
|-------|-------------|
| `/tdd-guide` | Workflow TDD completo con generación de tests y cobertura |
| `/tdd-workflow` | Ciclo RED-GREEN-REFACTOR |
| `/test-fixing` | Ejecuta tests y arregla sistemáticamente TODOS los fallos |
| `/playwright-skill` | Automatización browser completa con Playwright |
| `/e2e-testing-patterns` | Playwright + Cypress: tests E2E fiables |
| `/webapp-testing` | Testing de webapps locales con Playwright (screenshots, logs) |

### Seguridad
| Skill | Cuándo usar |
|-------|-------------|
| `/security-review` | Checklist seguridad: auth, input, secrets, APIs, pagos |
| `/security-auditor` | Auditor DevSecOps: vulnerabilidades, OWASP, compliance |

### TypeScript / JavaScript
| Skill | Cuándo usar |
|-------|-------------|
| `/typescript-pro` | TypeScript avanzado: tipos, generics, strict safety. USAR SIEMPRE |
| `/typescript-expert` | Type-level programming, performance, debugging avanzado |
| `/javascript-pro` | JS moderno: ES6+, async, Node.js APIs |

### Documentación y diagramas
| Skill | Cuándo usar |
|-------|-------------|
| `/mermaid-diagrams` | Diagramas: clases, secuencias, flowcharts, ERD, C4, estados |
| `/docs-architect` | Documentación técnica completa desde codebases |
| `/session-handoff` | Handoff entre sesiones — continuidad sin pérdida de contexto |
| `/excalidraw` | Diagramas y visualización con Excalidraw |

### SEO y Marketing
| Skill | Cuándo usar |
|-------|-------------|
| `/seo-audit` | Auditoría SEO: crawlability, indexación, rankings |
| `/seo-meta-optimizer` | Meta títulos, descriptions, URLs optimizados |
| `/content-creator` | Contenido SEO con voz de marca consistente |
| `/copywriting` | Copy de marketing: homepages, landing pages, pricing |
| `/screenshots` | Screenshots de marketing con Playwright (Product Hunt, redes, docs) |

### Git
| Skill | Cuándo usar |
|-------|-------------|
| `/commit-work` | Commits de alta calidad: review, stage, split lógico, mensajes claros |
| `/create-pr` | Crear PRs con descripción completa |
| `/iterate-pr` | Iterar en PR hasta que CI pase |
| `/git-pushing` | Stage, commit y push con mensajes convencionales |

### Configuración Claude Code
| Skill | Cuándo usar |
|-------|-------------|
| `/update-config` | Configurar hooks, permisos, variables de entorno en settings.json |
| `/skill-creator` | Crear/editar skills custom del proyecto |
| `/find-skills` | Descubrir e instalar skills adicionales |
| `/claude-code-guide` | Guía maestra: configuración, prompting, debugging |

### Skills custom de este proyecto (Womensworld)
| Skill | Cuándo usar |
|-------|-------------|
| `/design-system` | Catálogo componentes y tokens Womensworld. Al crear/modificar UI |
| `/sanity-guide` | Schemas CMS, queries GROQ, relaciones. Al tocar contenido |
| `/inspector` | Verificación Playwright TODAS las páginas. OBLIGATORIO fin de sesión |
| `/scanner` | Auditoría calidad contra contratos. Al completar feature/fase |

---

## PROTOCOLO DE TRABAJO POR SESIÓN

Cada sesión de Claude Code CLI DEBE seguir este flujo:

1. **Inicio**: `/plan` — planificar qué se va a hacer
2. **Ejecución**: Implementar con `/fast` cuando sea mecánico
3. **Paralelo**: `/dispatching-parallel-agents` para tareas independientes
4. **Calidad**: `/code-reviewer` + `/find-bugs` tras cada feature
5. **Verificación**: `/inspector` (custom) antes de cerrar
6. **Commit**: `/commit-work` con mensaje descriptivo en español
7. **Handoff**: `/session-handoff` si la sesión es larga
8. **Compresión**: `/compact` cuando el contexto sea largo

## SKILLS RECOMENDADOS POR FASE

| Fase | Skills principales | Skills soporte |
|------|-------------------|----------------|
| 0 Infra | update-config, skill-creator | — |
| 1 Docs | docs-architect, mermaid-diagrams, copywriting | content-creator |
| 2 Design | frontend-design, design-system-patterns, tailwind-patterns | responsive-design, react-dev |
| 3 CMS | sanity-guide (custom) | typescript-pro |
| 4 Páginas | frontend-developer, react-dev, seo-audit | copywriting, vercel-react-best-practices |
| 5 Features | stripe-integration, security-review | api-patterns |
| 6 Comms | copywriting, content-creator | — |
| 7 SEO | seo-audit, seo-meta-optimizer, content-creator | — |
| 8 Legal | — | — |
| 9 Testing | playwright-skill, e2e-testing-patterns, test-fixing | inspector (custom), systematic-debugging |
| 10 Deploy | verification-before-completion | — |

## COMANDOS CLAVE PARA ESTA SESIÓN

### Comandos nativos que DEBES usar
```
/plan                          → SIEMPRE antes de ejecutar una fase
/fast                          → Para tareas mecánicas (instalar deps, crear archivos)
/compact                       → Cuando la sesión sea larga o empieces a ignorar instrucciones
/cost                          → Verificar gasto acumulado
/rewind                        → Si algo sale mal, revertir a punto anterior
/review                        → Revisar cambios del branch antes de commit
```

### Skills TOP que DEBES invocar
```
/brainstorming                 → ANTES de crear cualquier feature nueva
/writing-plans                 → Crear plan detallado ANTES de cada fase
/executing-plans               → Ejecutar plan con checkpoints de revisión
/planning-with-files           → Para fases complejas (task_plan.md, progress.md)
/dispatching-parallel-agents   → Paralelizar tareas independientes (acelera 2-3x)
/subagent-driven-development   → Ejecutar planes con múltiples subagentes
/frontend-design               → SIEMPRE al crear cualquier componente UI
/typescript-pro                → SIEMPRE — TypeScript strict es obligatorio
/code-reviewer                 → Después de implementar cada feature
/find-bugs                     → Buscar vulnerabilidades tras cambios
/simplify                      → Revisar código por reutilización y eficiencia
/lint-and-validate             → Después de CADA modificación de código
/security-review               → Al implementar pagos, formularios, auth
/test-driven-development       → Tests ANTES del código de implementación
/systematic-debugging          → Ante cualquier bug o comportamiento inesperado
/verification-before-completion → OBLIGATORIO antes de declarar algo "listo"
/commit-work                   → Commits de calidad con split lógico
/session-handoff               → Al cerrar sesión larga (preservar contexto)
/screenshots                   → Capturas de marketing cuando el sitio esté listo
/webapp-testing                → Testing visual de la webapp local
```

### Prefijos para eficiencia
```
!pnpm build                    → Bash directo sin pasar por Claude (ahorra tokens)
@src/components/atoms/Button.tsx → Referencia directa a archivo
&pnpm dev;                     → Dev server en background mientras trabajas
/btw ¿qué easing usa gsproductions? → Pregunta lateral sin perder contexto
```

---

## INSTRUCCIÓN FINAL

**Ejecuta FASE 0 completa ahora.** Inicializa el proyecto, instala dependencias, crea toda la estructura `.claude/` (CLAUDE.md, rules, skills, settings.json), e inicializa git.

Una vez completada la Fase 0, pregúntame antes de continuar con la Fase 1.

Cada fase posterior se ejecutará con `/plan` primero, implementación después, y `/verification-before-completion` al final.

**Calidad 10/10 o no se entrega. Sin atajos. Sin genéricos. Nivel Awwwards.**
