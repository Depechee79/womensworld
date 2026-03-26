---
name: scanner
description: Auditoria de calidad contra contratos del proyecto. Verifica TypeScript, i18n, responsive, a11y, SEO, performance, seguridad. Usar al completar feature o fase.
---

# Scanner — Auditoria de calidad Womensworld

## Cuando ejecutar
- Al completar una feature o fase
- Antes de merge/commit importante
- Cuando se sospeche deuda tecnica
- Peticion explicita de auditoria

## Checklist de auditoria (8 capas)

### 1. TypeScript strict
- [ ] 0 `any` en todo el proyecto
- [ ] 0 `@ts-ignore` o `@ts-expect-error`
- [ ] 0 `as unknown as X` o casts inseguros
- [ ] Props tipadas con interface en cada componente
- [ ] Tipos de retorno explicitos en funciones exportadas
- [ ] `tsc --noEmit` pasa sin errores

### 2. i18n completo
- [ ] 0 strings hardcoded visibles al usuario
- [ ] Archivos ES, EN, CA tienen las mismas keys
- [ ] No hay keys de traduccion sin valor
- [ ] Fechas y precios formateados con locale
- [ ] Alt text de imagenes en el idioma correcto

### 3. Responsive mobile first
- [ ] Cada componente funciona en 375px
- [ ] No hay overflow horizontal en ninguna pagina
- [ ] Touch targets >= 44px en movil
- [ ] Texto legible sin zoom en movil (>= 16px base)
- [ ] Breakpoints en orden ascendente (sm → md → lg → xl)

### 4. Accesibilidad WCAG 2.2 AA
- [ ] Contraste texto: >= 4.5:1
- [ ] Contraste elementos grandes: >= 3:1
- [ ] Focus visible en TODOS los interactivos
- [ ] Alt text en TODAS las imagenes (descriptivo, no generico)
- [ ] aria-label en iconos sin texto
- [ ] Formularios con labels asociados
- [ ] Navegacion por teclado completa
- [ ] prefers-reduced-motion respetado

### 5. SEO
- [ ] generateMetadata() en cada pagina
- [ ] title unico y descriptivo (< 60 chars)
- [ ] description unica (< 160 chars)
- [ ] hreflang para las 3 lenguas
- [ ] canonical URL en cada pagina
- [ ] Schema markup JSON-LD donde aplique
- [ ] Imagenes con alt descriptivo
- [ ] HTML semantico (h1 unico, headings jerarquicos)
- [ ] URLs limpias con slugs descriptivos

### 6. Performance
- [ ] next/image en TODAS las imagenes (no <img>)
- [ ] priority solo en above-the-fold
- [ ] Lazy loading en todo below-the-fold
- [ ] No importaciones dinamicas innecesarias
- [ ] CSS Modules solo donde se justifique
- [ ] will-change usado y retirado correctamente
- [ ] GSAP ScrollTrigger con kill() en cleanup

### 7. Seguridad
- [ ] No secrets en codigo fuente
- [ ] Input sanitizado en formularios
- [ ] dangerouslySetInnerHTML justificado y sanitizado
- [ ] API routes con validacion de entrada (zod)
- [ ] Headers de seguridad configurados

### 8. Convenciones del proyecto
- [ ] 0 console.log en codigo final
- [ ] Imports en orden (React → externas → internas → tipos → estilos)
- [ ] Componentes en el nivel correcto (atoms/molecules/organisms)
- [ ] Hooks con prefijo `use` en carpeta hooks/
- [ ] Constantes en constants.ts, no magic strings
- [ ] Colores/tamanos solo desde design tokens

## Output del scanner
```
SCANNER — [area auditada] — [fecha]

✅ PASA (X/Y checks)
❌ FALLA (lista con archivo:linea)
⚠️ WARNINGS (mejoras opcionales)

RESUMEN: X criticos | Y importantes | Z menores
```
