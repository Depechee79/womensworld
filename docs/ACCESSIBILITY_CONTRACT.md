# CONTRATO ACCESIBILIDAD — Womensworld

> Source of truth para WCAG 2.2 AA compliance.
> Accesibilidad no es opcional: es obligatoria en cada componente.

## 1. Contraste

| Elemento | Ratio minimo | Herramienta verificacion |
|----------|-------------|-------------------------|
| Texto normal (< 18px) | 4.5:1 | Chrome DevTools Contrast |
| Texto grande (>= 18px bold o >= 24px) | 3:1 | Chrome DevTools Contrast |
| Elementos UI (bordes, iconos) | 3:1 | Chrome DevTools Contrast |
| Texto decorativo / logos | Sin requisito | — |

### Verificacion de la paleta Womensworld
```
--brand-charcoal (#2A2523) sobre --brand-cream (#FAF7F2): ~14:1 ✅
--brand-stone (#8C8279) sobre --brand-cream (#FAF7F2): ~3.5:1 ✅ (texto grande)
--brand-rose (#C4918A) sobre --brand-cream (#FAF7F2): ~2.8:1 ⚠️ (solo decorativo o texto grande)
--brand-rose-dark (#A67570) sobre --brand-cream (#FAF7F2): ~3.8:1 ✅ (texto grande)
--brand-cream (#FAF7F2) sobre --brand-charcoal (#2A2523): ~14:1 ✅
```

**Regla:** `--brand-rose` solo para texto grande (>= 18px bold) o elementos decorativos.
Para texto normal sobre fondo claro, usar `--brand-charcoal` o `--brand-rose-dark`.

## 2. Focus visible

```css
/* Focus ring global */
:focus-visible {
  outline: 2px solid var(--brand-rose);
  outline-offset: 2px;
  border-radius: 2px;
}

/* En fondos oscuros */
.bg-inverse :focus-visible {
  outline-color: var(--brand-cream);
}

/* Remover outline por defecto del navegador solo si focus-visible lo reemplaza */
:focus:not(:focus-visible) {
  outline: none;
}
```

- Focus SIEMPRE visible al navegar con teclado
- NUNCA `outline: none` sin alternativa visible
- Tab order logico (no usar tabindex > 0)

## 3. Navegacion por teclado

| Elemento | Teclas | Comportamiento |
|----------|--------|---------------|
| Links/Botones | Tab, Enter | Focus y activacion |
| Menu movil | Escape | Cerrar menu |
| Modal/Dialog | Escape | Cerrar |
| Modal/Dialog | Tab | Trap focus dentro del modal |
| Carousel | Flechas | Siguiente/anterior |
| Filtros portfolio | Enter/Space | Activar filtro |
| Language switcher | Enter | Cambiar idioma |
| Formularios | Tab | Navegar campos en orden |

## 4. Imagenes

### Alt text obligatorio
- TODAS las imagenes deben tener alt text descriptivo
- Formato para portfolio: "Maquillaje [tipo] por Johana Osorio — [descripcion breve]"
- Imagenes decorativas: `alt=""` + `aria-hidden="true"` (pero justificar por que es decorativa)
- Iconos: `aria-label` en el boton/link contenedor, `aria-hidden="true"` en el icono SVG

### Ejemplos
```
✅ "Maquillaje de novia — ojos ahumados en tonos bronce con acabado luminoso"
✅ "Johana Osorio maquillando a una modelo en sesion de estudio"
✅ "Lulu Nina, Pomerania blanca, en sesion para GEZNO Magazine"
❌ "imagen1"
❌ "foto"
❌ ""
❌ "maquillaje"
```

## 5. HTML semantico

```html
<!-- Estructura correcta de cada pagina -->
<header>           <!-- Nav, logo, CTA -->
<main>             <!-- Contenido principal (1 por pagina) -->
  <section aria-label="Hero">...</section>
  <section aria-label="Portfolio destacado">...</section>
  <section aria-label="Servicios">...</section>
</main>
<footer>           <!-- Links, legal, copyright -->

<!-- Skip navigation (primer elemento del body) -->
<a href="#main" class="sr-only focus:not-sr-only">
  Saltar al contenido principal
</a>
```

### Headings jerarquicos
- Un solo `<h1>` por pagina (titulo principal)
- Despues `<h2>` para secciones, `<h3>` para subsecciones
- NUNCA saltar niveles (h1 → h3 sin h2)
- NUNCA usar headings por tamano visual (usar clases CSS para eso)

## 6. Formularios

```html
<label for="name">Nombre</label>
<input id="name" name="name" type="text" required aria-required="true" />
<span id="name-error" role="alert" aria-live="polite">
  <!-- Mensaje de error aparece aqui -->
</span>
```

- Labels siempre asociados con `for/id`
- Errores con `role="alert"` y `aria-live="polite"`
- Campos required con `aria-required="true"`
- Grupos de radio/checkbox con `fieldset` + `legend`
- Boton submit con texto descriptivo (no solo "Enviar")

## 7. Reduccion de movimiento

```typescript
// Hook: useReducedMotion.ts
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

Cuando `prefers-reduced-motion: reduce`:
- Desactivar smooth scroll (Lenis)
- Desactivar parallax
- Desactivar stagger animations
- Desactivar text reveal
- MANTENER: opacity transitions (sin movimiento), color changes
- Transition duration: reducir a 0 o usar `transition: none`

## 8. Touch targets

- Minimo 44x44px para todos los elementos interactivos en movil
- Separacion minima entre touch targets: 8px
- Links inline en texto: padding vertical extra para ampliar area de toque
