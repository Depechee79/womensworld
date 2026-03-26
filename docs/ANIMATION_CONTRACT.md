# CONTRATO DE ANIMACIONES — Womensworld

> Source of truth para el sistema de animaciones.
> Referencia visual: gsproductions.co.za (ver styleWeb.md).
> Stack: GSAP (ScrollTrigger) + Lenis (smooth scroll) + Splitting (text) + CSS.

## 1. Stack de animacion (decision final)

| Libreria | Uso | Peso |
|----------|-----|------|
| **GSAP + ScrollTrigger** | Animaciones scroll-triggered, timeline, parallax | ~30KB |
| **Lenis** | Smooth scroll global | ~5KB |
| **Splitting** | Split text en caracteres/palabras para animacion | ~2KB |
| **CSS transitions** | Micro-interacciones (hover, focus, active) | 0KB |
| **CSS @keyframes** | Shimmer, spin, pulse | 0KB |

**NO usar:** Framer Motion (redundante con GSAP, +32KB innecesario).

## 2. Catalogo de animaciones GSAP

### fadeUp (entrada basica)
```javascript
// Elemento sube 30px y aparece
gsap.from(element, {
  y: 30,
  opacity: 0,
  duration: 0.8,
  ease: 'power2.out',
  scrollTrigger: { trigger: element, start: 'top 85%' }
})
```
**Uso:** textos, cards, elementos individuales below-the-fold.

### fadeUpStagger (entrada secuencial)
```javascript
// Grupo de elementos entran uno a uno
gsap.from(elements, {
  y: 30,
  opacity: 0,
  duration: 0.8,
  stagger: 0.1,
  ease: 'power2.out',
  scrollTrigger: { trigger: container, start: 'top 85%' }
})
```
**Uso:** grids de portfolio, lista de servicios, items de navegacion.

### clipRevealUp (reveal de imagen)
```javascript
// Imagen se revela desde abajo via clip-path
gsap.from(element, {
  clipPath: 'inset(100% 0 0 0)',
  duration: 1.2,
  ease: 'power3.inOut',
  scrollTrigger: { trigger: element, start: 'top 80%' }
})
```
**Uso:** imagenes hero, imagenes destacadas de portfolio.

### parallax (efecto profundidad)
```javascript
// Imagen se mueve mas lento que el scroll
gsap.to(image, {
  yPercent: -15,
  ease: 'none',
  scrollTrigger: {
    trigger: container,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  }
})
```
**Uso:** imagenes hero, imagenes de seccion, fondos.

### textReveal (reveal de texto por linea)
```javascript
// Texto se revela linea a linea desde abajo
// Requiere Splitting para dividir en lineas/palabras
Splitting({ target: element, by: 'lines' })
gsap.from(element.querySelectorAll('.line'), {
  y: '100%',
  opacity: 0,
  duration: 0.7,
  stagger: 0.08,
  ease: 'power2.out',
  scrollTrigger: { trigger: element, start: 'top 85%' }
})
```
**Uso:** titulos hero, titulos de seccion, quotes.

### scaleIn (entrada con escala)
```javascript
gsap.from(element, {
  scale: 0.9,
  opacity: 0,
  duration: 1,
  ease: 'power2.out',
  scrollTrigger: { trigger: element, start: 'top 85%' }
})
```
**Uso:** imagenes de portfolio en grid view.

### horizontalScroll (slider horizontal)
```javascript
// Seccion que scrollea horizontalmente con el scroll vertical
const totalWidth = container.scrollWidth - window.innerWidth
gsap.to(container, {
  x: -totalWidth,
  ease: 'none',
  scrollTrigger: {
    trigger: section,
    start: 'top top',
    end: `+=${totalWidth}`,
    scrub: 1,
    pin: true
  }
})
```
**Uso:** portfolio slider (detalle de proyecto), testimonios.

## 3. Configuracion Lenis

```javascript
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  touchMultiplier: 2,
})
```

**Integracion con GSAP:**
```javascript
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)
```

**Desactivar smooth scroll cuando:**
- prefers-reduced-motion esta activo
- Modal/overlay esta abierto (scroll lock)
- Input de formulario tiene focus (evitar conflicto con teclado movil)

## 4. Easing curves

```javascript
// Principales (referencia GSP)
const EASINGS = {
  outExpo:    'power3.out',           // Entradas rapidas con frenado suave
  outQuart:   'power2.out',           // Entradas standard
  inOutQuint: 'power3.inOut',         // Reveals simetricos (clip-path)
  smooth:     'power1.out',           // Transiciones suaves generales
  linear:     'none',                 // Parallax (scrub)
}
```

## 5. Transiciones CSS (micro-interacciones)

```css
/* Hover en links */
.link-underline {
  background-image: linear-gradient(currentColor, currentColor);
  background-size: 0% 1px;
  background-position: 0 100%;
  background-repeat: no-repeat;
  transition: background-size 0.35s ease-out;
}
.link-underline:hover {
  background-size: 100% 1px;
}

/* Hover en botones */
.button-primary {
  transition: background-color 200ms ease, transform 200ms ease;
}
.button-primary:hover {
  transform: translateY(-1px);
}
.button-primary:active {
  transform: translateY(0);
}

/* Hover en cards */
.card-hover {
  transition: transform 400ms cubic-bezier(0.25, 1, 0.5, 1);
}
.card-hover:hover {
  transform: scale(1.02);
}

/* Hover en imagenes */
.image-hover {
  transition: transform 600ms cubic-bezier(0.25, 1, 0.5, 1);
}
.image-hover:hover {
  transform: scale(1.05);
}
```

## 6. Transicion de pagina

```
Pagina actual → fade out (opacity 0, 300ms)
  → Pagina nueva → fade in (opacity 0→1, 300ms) + fadeUp sutil (y: 10px→0)
```
- Implementar con Next.js App Router transition o layout animation
- Duracion total: 600ms
- No bloquear interaccion: el contenido nuevo debe ser interactivo inmediatamente

## 7. Reglas de performance

### Obligatorio
- `will-change: transform` SOLO en elementos que se animan, remover despues
- ScrollTrigger: usar `scrub: true` con moderacion (es costoso)
- Parallax: max -15% yPercent (mas se siente raro y es costoso)
- Stagger: max 0.15s entre items (mas se siente lento)
- Imagenes con parallax: max 3-4 por pagina visible
- Kill ScrollTriggers en cleanup de useEffect

### prefers-reduced-motion
```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (prefersReducedMotion) {
  // Desactivar: parallax, smooth scroll, stagger, text reveal
  // Mantener: opacity fade (sin movimiento), color transitions
  lenis.destroy()
  ScrollTrigger.getAll().forEach(t => t.kill())
}
```

### Hook reutilizable
```typescript
// useScrollAnimation.ts — hook central para todas las animaciones scroll
// Parametros: tipo de animacion, opciones (duration, delay, stagger)
// Return: ref para el elemento, estado de animacion
// Cleanup: kill ScrollTrigger automaticamente en unmount
```

## 8. Animaciones prohibidas
- Bounce (no es elegante)
- Shake/wobble (no es profesional)
- Rotate 360 (no encaja con la estetica)
- Neon glow / text-shadow animado (cheap looking)
- Typing effect (cliche)
- Cursor custom (problemas de accesibilidad)
