---
name: inspector
description: Verificacion anti-regresiones con Playwright. Navega TODAS las paginas, verifica consola, datos, visual y responsive. OBLIGATORIO al final de cada sesion.
---

# Inspector — Verificacion completa Womensworld

## Cuando ejecutar (OBLIGATORIO)
- Al final de CADA sesion de desarrollo
- Despues de cambios en layout, navegacion o i18n
- Antes de cada deploy
- Despues de actualizar contenido en Sanity

## Protocolo de verificacion

### 1. Consola limpia
- Navegar cada pagina del sitemap
- Verificar: 0 errores de consola (errors, warnings criticos)
- Verificar: 0 errores 404 en recursos (imagenes, fonts, scripts)

### 2. Contenido
- Verificar: textos no vacios en las 3 lenguas (ES, EN, CA)
- Verificar: imagenes cargan correctamente
- Verificar: datos de Sanity se renderizan
- Verificar: no hay keys de traduccion visibles ("nav.home" en vez de "Inicio")

### 3. Navegacion
- Verificar: todos los links internos funcionan
- Verificar: language switcher cambia idioma correctamente
- Verificar: navegacion movil (hamburger menu) abre y cierra
- Verificar: boton WhatsApp visible y funcional
- Verificar: boton "Reservar" presente y funcional

### 4. Responsive (3 viewports obligatorios)
- 375px (movil — experiencia principal)
- 768px (tablet)
- 1440px (desktop)
En cada viewport verificar:
- Layout no roto, sin overflow horizontal
- Textos legibles, no cortados
- Imagenes proporcionadas correctamente
- Elementos interactivos accesibles (touch targets >= 44px en movil)

### 5. Performance basica
- Verificar: no hay layout shifts visibles (CLS)
- Verificar: primera imagen carga rapido (LCP)
- Verificar: scroll suave sin jank

### 6. Accesibilidad basica
- Tab through: todos los interactivos accesibles por teclado
- Focus visible en cada elemento
- Contraste de texto legible

## Output del inspector
```
INSPECTOR — Sesion #X — [fecha]

PAGINAS VERIFICADAS: X/X
IDIOMAS VERIFICADOS: ES EN CA

CONSOLA:     ✅ 0 errores | ❌ X errores (detalles)
CONTENIDO:   ✅ OK | ❌ textos vacios en [pagina]
NAVEGACION:  ✅ OK | ❌ links rotos: [lista]
RESPONSIVE:  ✅ OK | ❌ problemas en [viewport]: [detalle]
PERFORMANCE: ✅ OK | ❌ [problema]
A11Y:        ✅ OK | ❌ [problema]

HALLAZGOS FUERA DEL SCOPE:
- [si algo se detecto pero no es de esta sesion]
```
