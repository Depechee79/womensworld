---
globs: "src/**/*.{tsx,ts,css}"
---
# Reglas Frontend — Womensworld

## Componentes
- PascalCase, un componente por archivo
- Props tipadas con interface (nunca type para props de componente)
- Export default para componentes de pagina, named export para el resto
- Cada componente en su nivel correcto: atoms/ | molecules/ | organisms/
- Server Components por defecto. 'use client' solo cuando sea necesario (eventos, hooks, estado)

## Hooks
- Prefijo `use`, carpeta src/hooks/
- Hooks reutilizables: useScrollAnimation, useParallax, useMediaQuery, useReducedMotion, useInView
- Nunca logica de negocio dentro de componentes — extraer a hooks

## Imports (orden estricto)
```typescript
// 1. React / Next.js
import { type FC } from 'react'
import Image from 'next/image'

// 2. Librerias externas
import { gsap } from 'gsap'
import { useTranslations } from 'next-intl'

// 3. Componentes internos
import { Button } from '@/components/atoms/Button'

// 4. Hooks
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

// 5. Lib / Utils
import { cn } from '@/lib/utils'

// 6. Tipos
import type { PortfolioItem } from '@/types'

// 7. Estilos
import styles from './Component.module.css'
```

## Responsive (mobile first obligatorio)
- Disenar para 375px primero
- Escalar con breakpoints: sm(640) → md(768) → lg(1024) → xl(1280) → 2xl(1536)
- Container queries (@container) preferidas sobre media queries para componentes
- Media queries solo para layouts de pagina

## Estilos
- Tailwind para layout, spacing, colores, tipografia
- CSS Modules solo para animaciones complejas (clip-path, keyframes, transforms compuestos)
- NUNCA colores hardcoded: solo tokens de Tailwind (bg-primary, text-heading, etc.)
- NUNCA tamanos magicos: solo sistema de espaciado (p-4, gap-8, etc.)
- NUNCA z-index arbitrarios: solo constantes Z_INDEX de constants.ts

## Imagenes
- SIEMPRE next/image con sizes y responsive srcSet
- priority={true} solo para above-the-fold (hero, primera imagen visible)
- Blur placeholder para todas las imagenes del portfolio
- Alt text descriptivo SIEMPRE (nunca vacio, nunca generico)

## Textos
- SIEMPRE desde archivos i18n con useTranslations() o getTranslations()
- NUNCA strings hardcoded visibles al usuario
- Los unicos strings permitidos en codigo son keys de traduccion, aria-labels referenciando i18n, y datos tecnicos

## Animaciones
- GSAP ScrollTrigger para animaciones triggered por scroll
- CSS transitions para micro-interacciones (hover, focus, active)
- Respetar prefers-reduced-motion: desactivar animaciones complejas
- will-change solo en elementos que realmente se animan, retirar despues
- GPU layers (transform: translateZ(0)) solo cuando sea necesario

## Accesibilidad (cada componente)
- Contraste minimo 4.5:1 para texto, 3:1 para elementos grandes
- Focus visible en todos los interactivos (outline, ring)
- aria-label en iconos sin texto acompanante
- role apropiado en elementos custom (role="button", role="navigation")
- Navegacion por teclado completa (Tab, Enter, Escape)
