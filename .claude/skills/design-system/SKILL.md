---
name: design-system
description: Sistema de diseno completo Womensworld. Tokens, componentes, animaciones, patrones. Usar al crear o modificar cualquier elemento UI.
---

# Design System — Womensworld

## Filosofia visual
Inspirado en gsproductions.co.za (Awwwards). Estetica editorial, cinematografica, sofisticada.
Consultar `styleWeb.md` en la raiz para tokens exactos de la referencia.
Consultar `docs/VISUAL_CONTRACT.md` para tokens definitivos del proyecto.

## Principios de diseno
1. **Elegancia sobre complejidad** — menos es mas, cada elemento tiene proposito
2. **Espacios generosos** — respiracion visual, no llenar cada pixel
3. **Tipografia como protagonista** — los titulos son el diseno
4. **Imagenes como lienzos** — full-bleed, parallax, cinematograficas
5. **Animaciones que acompanan** — sutiles, suaves, nunca distraen
6. **Mobile first** — la experiencia movil ES la experiencia principal

## Paleta (resumen — ver VISUAL_CONTRACT para valores exactos)
- **Rose** (#C4918A): color primario, CTAs, acentos
- **Gold** (#B8965A): detalles premium, iconos, hover states
- **Cream** (#FAF7F2): fondo principal
- **Charcoal** (#2A2523): texto principal
- **Stone** (#8C8279): texto secundario
- **Sand** (#D4CBC2): bordes, separadores

## Tipografia
- **Cormorant Garamond** (serif): titulos, hero text, display
- **Outfit** (sans): body, navegacion, UI, botones

## Cascada de tokens
```
Brand Tokens (invariables)
  --brand-rose: #C4918A
  --brand-gold: #B8965A
  ...
Semantic Tokens (contextuales)
  --color-primary: var(--brand-rose)
  --bg-surface: var(--brand-ivory)
  ...
Component Tokens (especificos)
  --button-bg: var(--color-primary)
  --nav-bg: transparent
  ...
Tailwind (uso en JSX)
  bg-primary, text-heading, border-subtle...
```

## Componentes disponibles (cascada)
### Atoms
Button, Link, Image (parallax), Badge, Icon, Input, Textarea, Select, Pill, Spinner

### Molecules
Nav, Footer, CookieBanner, PortfolioCard, ServiceCard, TestimonialCard,
ContactForm, WhatsAppCTA, LanguageSwitcher, BookingCTA, ScrollProgress

### Organisms
Hero, PortfolioGrid, PortfolioSlider, ServicesSection, TestimonialsSlider,
PressSection, LuluNinaSection, AboutSection, CalendarEmbed

## Verificacion al crear/modificar componente
1. Usa tokens del design system? (no colores/tamanos hardcoded)
2. Es responsive mobile first? (375px primero)
3. Tiene animacion de entrada? (GSAP ScrollTrigger)
4. Textos desde i18n? (useTranslations)
5. Accesible? (contraste 4.5:1, focus visible, aria-labels)
6. Consistente con el resto del sitio? (misma cascada)
7. Reutiliza componentes existentes? (no duplicar)
