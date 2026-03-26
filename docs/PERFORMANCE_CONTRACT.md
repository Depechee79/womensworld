# CONTRATO PERFORMANCE — Womensworld

> Source of truth para Core Web Vitals, budgets, imagenes y optimizacion.
> Objetivo: Lighthouse >90 en todas las categorias. Coste cero.

## 1. Core Web Vitals targets

| Metrica | Target | Que mide |
|---------|--------|----------|
| **LCP** | < 2.5s | Tiempo hasta que el elemento mas grande es visible |
| **CLS** | < 0.1 | Saltos de layout durante la carga |
| **INP** | < 200ms | Respuesta a interacciones del usuario |
| **FCP** | < 1.8s | Primer contenido pintado |
| **TTFB** | < 800ms | Tiempo de respuesta del servidor |

## 2. Budget de bundle

| Metrica | Limite |
|---------|--------|
| JS First Load | < 150KB (gzipped) |
| CSS total | < 50KB (gzipped) |
| JS por ruta | < 80KB (gzipped) |
| Total first load (HTML+CSS+JS) | < 300KB |

### Dependencias y su peso estimado
```
next.js core:     ~85KB (inevitable)
gsap + scrolltrigger: ~30KB
lenis:            ~5KB
splitting:        ~2KB
react-hook-form:  ~9KB
zod:              ~14KB
embla-carousel:   ~6KB
lucide-react:     ~tree-shaken (solo iconos usados)
next-intl:        ~8KB
sonner:           ~5KB
TOTAL estimado:   ~165KB (ajustado pero viable)
```

## 3. Estrategia de imagenes

### Formatos
- **AVIF** preferido (mejor compresion, soporte 95%+ navegadores 2026)
- **WebP** fallback
- **JPEG** fallback ultimo (navegadores antiguos)
- next/image maneja esto automaticamente con `formats: ['image/avif', 'image/webp']`

### Tamanos responsive
```typescript
// Portfolio grid (3 columnas desktop, 1 movil)
sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"

// Hero fullscreen
sizes="100vw"

// Service card (2 columnas desktop)
sizes="(max-width: 768px) 100vw, 50vw"

// Thumbnail
sizes="(max-width: 640px) 50vw, 25vw"
```

### Placeholders
- Blur placeholder con LQIP de Sanity (metadata.lqip)
- Tamano del placeholder: base64 ~200 bytes
- Reservar aspect-ratio en CSS para evitar CLS

### Reglas
- `priority={true}` SOLO en: hero image, primera imagen del portfolio visible
- Todo lo demas: lazy loading por defecto (next/image default)
- Nunca imagenes > 2000px de ancho (Sanity CDN resize)
- Quality: 80 para portfolio, 60 para thumbnails

## 4. Code splitting

- Cada pagina es su propio bundle (App Router lo hace automatico)
- `'use client'` solo en componentes que lo necesiten (eventos, hooks)
- Dynamic import para componentes pesados:
  ```typescript
  const CalendarEmbed = dynamic(() => import('@/components/organisms/CalendarEmbed'), {
    loading: () => <CalendarSkeleton />,
    ssr: false // Cal.com no necesita SSR
  })
  ```
- GSAP: importar solo los plugins necesarios
  ```typescript
  import { gsap } from 'gsap'
  import { ScrollTrigger } from 'gsap/ScrollTrigger'
  gsap.registerPlugin(ScrollTrigger)
  ```

## 5. Caching

### Vercel headers
```
Fonts:           public, max-age=31536000, immutable
Imagenes Sanity: public, max-age=31536000, immutable (CDN URL con hash)
JS/CSS bundles:  public, max-age=31536000, immutable (contenthash)
HTML paginas:    public, max-age=0, s-maxage=3600, stale-while-revalidate
API routes:      no-store
```

### ISR (Incremental Static Regeneration)
- Paginas estaticas: generadas en build, revalidadas por webhook de Sanity
- Tag-based revalidation: solo revalida lo que cambio
- Paginas dinamicas (portfolio/[slug]): generateStaticParams + revalidate por tag

## 6. Fonts

```typescript
// next/font/google — optimizado automaticamente
import { Cormorant_Garamond, Outfit } from 'next/font/google'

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
```
- `font-display: swap` para evitar FOIT
- Subsets: solo 'latin' (no necesitamos griego, cirilico)
- Variable fonts si disponibles (reduce requests)

## 7. Checklist pre-deploy

- [ ] `pnpm build` sin errores
- [ ] Lighthouse >= 90 en Performance, Accessibility, Best Practices, SEO
- [ ] No hay layout shifts visibles al cargar
- [ ] Imagenes above-the-fold con priority
- [ ] Imagenes below-the-fold con lazy loading
- [ ] Fonts cargan sin flash visible
- [ ] GSAP ScrollTriggers se limpian en unmount
- [ ] No hay memory leaks en navegacion entre paginas
