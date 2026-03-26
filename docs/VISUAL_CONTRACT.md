# CONTRATO VISUAL — Womensworld

> Source of truth para colores, tipografia, espaciado, sombras y tokens de diseno.
> Cualquier discrepancia entre este documento y el codigo: este documento gana.

## 1. Paleta de colores

### Brand Tokens (invariables)
```css
--brand-rose:      #C4918A;   /* Dusty rose — primario, CTAs, acentos */
--brand-rose-light: #D4A9A3;  /* Rose claro — hover states, fondos suaves */
--brand-rose-dark:  #A67570;  /* Rose oscuro — active states, texto sobre claro */
--brand-gold:      #B8965A;   /* Champagne gold — detalles premium, iconos */
--brand-gold-light: #D4B97A;  /* Gold claro — fondos dorados suaves */
--brand-cream:     #FAF7F2;   /* Warm cream — fondo principal del sitio */
--brand-ivory:     #F5F0EA;   /* Warm ivory — superficies elevadas, cards */
--brand-charcoal:  #2A2523;   /* Warm charcoal — texto principal */
--brand-stone:     #8C8279;   /* Warm stone — texto secundario */
--brand-sand:      #D4CBC2;   /* Sand — bordes, separadores, lineas */
--brand-white:     #FFFFFF;   /* Blanco puro — solo para contraste extremo */
```

### Semantic Tokens (contextuales)
```css
/* Fondos */
--bg-primary:    var(--brand-cream);      /* Fondo de pagina */
--bg-surface:    var(--brand-ivory);      /* Cards, modals, secciones alternas */
--bg-inverse:    var(--brand-charcoal);   /* Secciones oscuras (hero, footer) */
--bg-highlight:  var(--brand-rose-light); /* Highlights suaves */
--bg-overlay:    rgba(42, 37, 35, 0.6);  /* Overlays sobre imagenes */

/* Texto */
--text-primary:   var(--brand-charcoal);  /* Texto principal */
--text-secondary: var(--brand-stone);     /* Texto secundario, captions */
--text-inverse:   var(--brand-cream);     /* Texto sobre fondo oscuro */
--text-accent:    var(--brand-rose);      /* Links, acentos inline */
--text-muted:     var(--brand-sand);      /* Texto muy suave (placeholders) */

/* Interactivos */
--color-primary:     var(--brand-rose);       /* CTAs primarios */
--color-primary-hover: var(--brand-rose-dark); /* Hover CTAs */
--color-secondary:   var(--brand-gold);       /* Acentos secundarios */
--color-focus:       var(--brand-rose);       /* Focus ring */

/* Bordes */
--border-subtle:  var(--brand-sand);          /* Bordes suaves */
--border-strong:  var(--brand-stone);         /* Bordes visibles */
```

### Regla de uso
- NUNCA usar colores hex directamente en componentes
- SIEMPRE usar tokens semanticos (bg-primary, text-heading)
- Los brand tokens solo se referencian desde semantic/component tokens
- Para variantes de opacidad: usar Tailwind opacity (bg-primary/80)

## 2. Tipografia

### Fuentes
```
Display:  Cormorant Garamond (Google Fonts) — serif, elegant
  Pesos: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
  Uso: titulos hero, headings de seccion, quotes, display text

Body:     Outfit (Google Fonts) — sans-serif, geometric, clean
  Pesos: 300 (light), 400 (regular), 500 (medium), 600 (semibold)
  Uso: body text, navegacion, botones, UI elements, captions
```

### Escala tipografica fluida
```css
--text-hero:       clamp(2.75rem, 7vw, 6rem);        /* Hero headlines */
--text-display:    clamp(2rem, 5vw, 4rem);            /* Section titles */
--text-heading:    clamp(1.5rem, 3vw, 2.25rem);       /* Headings */
--text-subheading: clamp(1.125rem, 1.8vw, 1.375rem);  /* Subheadings */
--text-body:       clamp(0.938rem, 1.1vw, 1.063rem);  /* Body text */
--text-small:      clamp(0.813rem, 0.9vw, 0.875rem);  /* Captions */
--text-micro:      clamp(0.688rem, 0.8vw, 0.75rem);   /* Legal, labels */
```

### Reglas tipograficas
- Hero/Display: Cormorant Garamond, peso 400-600, tracking tight (-0.02em)
- Body: Outfit, peso 400, line-height 1.6
- UI labels: Outfit, peso 500, uppercase con letter-spacing 0.05em
- Links: Outfit, peso 500, con underline animado
- Nunca mezclar mas de 2 pesos del mismo font en un componente

## 3. Espaciado (8px grid)

```css
--space-0:  0;          /* 0px */
--space-1:  0.25rem;    /* 4px */
--space-2:  0.5rem;     /* 8px */
--space-3:  0.75rem;    /* 12px */
--space-4:  1rem;       /* 16px */
--space-5:  1.25rem;    /* 20px */
--space-6:  1.5rem;     /* 24px */
--space-8:  2rem;       /* 32px */
--space-10: 2.5rem;     /* 40px */
--space-12: 3rem;       /* 48px */
--space-16: 4rem;       /* 64px */
--space-20: 5rem;       /* 80px */
--space-24: 6rem;       /* 96px */
--space-32: 8rem;       /* 128px */
--space-40: 10rem;      /* 160px — section spacing mobile */
--space-48: 12rem;      /* 192px — section spacing desktop */
```

### Ritmo vertical entre secciones
- Mobile: `--space-40` (160px) entre secciones principales
- Desktop: `--space-48` (192px) entre secciones principales
- Dentro de seccion: `--space-12` a `--space-16`

## 4. Layout

### Grid
- 12 columnas en desktop (gap: 8px mobile, 16px desktop)
- 4 columnas en mobile
- Padding horizontal: 16px mobile, 32px tablet, 64px desktop, max 80px
- Max width contenido: 1440px
- Max width texto: 720px (para legibilidad)

### Breakpoints
```css
--bp-sm:  640px;   /* Movil grande */
--bp-md:  768px;   /* Tablet */
--bp-lg:  1024px;  /* Desktop */
--bp-xl:  1280px;  /* Desktop grande */
--bp-2xl: 1536px;  /* Ultra wide */
```

## 5. Sombras y elevacion

```css
--shadow-sm:  0 1px 2px rgba(42, 37, 35, 0.05);
--shadow-md:  0 4px 12px rgba(42, 37, 35, 0.08);
--shadow-lg:  0 8px 24px rgba(42, 37, 35, 0.12);
--shadow-xl:  0 16px 48px rgba(42, 37, 35, 0.16);
```

- Uso minimo de sombras (estetica flat/editorial)
- Preferir separacion por espacio y color sobre sombras
- Sombras solo en: modals, dropdowns, floating elements

## 6. Border radius

```css
--radius-none: 0;        /* Contenedores, secciones, imagenes portfolio */
--radius-sm:   0.25rem;  /* Inputs, small cards */
--radius-md:   0.5rem;   /* Cards, badges */
--radius-lg:   1rem;     /* Modals, large cards */
--radius-full: 9999px;   /* Pills, botones, avatares */
```

- Imagenes del portfolio: `--radius-none` (sharp edges, editorial)
- Botones CTA: `--radius-full` (pill shape)
- Cards de servicio: `--radius-sm`
- Inputs: `--radius-sm`

## 7. Z-Index scale

```typescript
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
```

## 8. Transiciones base

```css
--duration-fast:   150ms;
--duration-normal: 300ms;
--duration-slow:   500ms;
--duration-slower: 800ms;

--ease-out:      cubic-bezier(0.25, 1, 0.5, 1);
--ease-in-out:   cubic-bezier(0.76, 0, 0.24, 1);
--ease-smooth:   cubic-bezier(0.5, 0.5, 0.1, 1);
```

## 9. Iconos
- Libreria: Lucide React
- Tamano default: 20px (mobile), 24px (desktop)
- Stroke width: 1.5
- Color: currentColor (hereda del padre)
