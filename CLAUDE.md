# Womensworld — Portfolio Johana Osorio

## Que es
Portfolio web premium nivel Awwwards + reservas para Johana Osorio, maquilladora profesional en Barcelona.
Next.js 15 + Sanity v3 + GSAP + Lenis. Trilingue ES/EN/CA. Mobile first. Coste cero.

## Reglas absolutas
1. **ZERO REGRESION** — verificar estado previo antes y despues de modificar
2. **BLOQUEO POR DEFECTO** — solo modificar lo explicitamente nombrado en la tarea
3. **PRODUCTION-READY** — TypeScript strict, error handling, loading states
4. **CALIDAD 10/10** — dentro del scope. Fuera: reportar, NO tocar
5. **LEE ANTES DE ACTUAR** — nunca asumir estado del codigo
6. **MOBILE FIRST** — disenar para movil primero siempre
7. **i18n OBLIGATORIO** — todo texto visible desde archivos de traduccion next-intl

## Stack (todo gratis)
Next.js 15 (App Router, RSC) | TypeScript 5 strict | Tailwind CSS v4 + CSS Modules
GSAP (ScrollTrigger) + Lenis + Splitting | Sanity v3 (free tier) | Cal.com (free tier)
next-intl | Resend (free 3K/mes) | Vercel (free) | Vitest + Playwright
GA4 + Microsoft Clarity | Lucide React | Google Fonts (Cormorant Garamond + Outfit)
embla-carousel | react-hook-form + zod | nuqs | sonner | radix-ui primitives | vaul

## Cascada de diseno (Design Token Cascade)
Brand Tokens → Semantic Tokens → Component Tokens → Tailwind utilities
Nunca saltar niveles. Nunca hardcodear colores, tamanos ni espaciados.

## Cascada de componentes
Atoms → Molecules → Organisms → Templates → Pages
Cada nivel solo importa del inferior. Nunca dependencias laterales entre el mismo nivel.

## Estructura de imports (orden obligatorio)
1. React / Next.js
2. Librerias externas
3. @/components/*
4. @/hooks/*
5. @/lib/*
6. @/types/*
7. @/styles/*

## Contratos (source of truth — docs/)
Leer contrato relevante ANTES de tocar cualquier area:
VISUAL | UX | ANIMATION | CMS | PERFORMANCE | I18N | LEGAL | ACCESSIBILITY | DEPLOYMENT

## Convenciones
- Componentes: PascalCase, 1 por archivo, en atoms/molecules/organisms/
- Hooks: prefijo `use`, carpeta hooks/
- Constantes: UPPER_SNAKE_CASE en constants.ts, nunca magic strings
- Commits: espanol, formato convencional, descriptivos
- Solo rama main, siempre deployable
- 0 console.log | 0 any | 0 ts-ignore | 0 as unknown as X

## Reporte al terminar tarea
1. Que hiciste (archivos creados/modificados)
2. Que verificaste (funciona, sin regresion)
3. Que encontraste fuera del scope
4. Que queda pendiente
