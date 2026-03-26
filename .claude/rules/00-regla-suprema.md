---
globs: "**/*"
---
# REGLA SUPREMA — Protocolo obligatorio en cada tarea

## Protocolo de 7 fases (NO SALTARSE NINGUNA):
1. **Checklist** — Extraer TODOS los requisitos de la tarea
2. **Leer contratos** — Consultar contratos relevantes en docs/
3. **Leer codigo** — Leer TODO el codigo afectado antes de modificar
4. **Pensar** — Identificar ambiguedades, preguntar si hay dudas
5. **Planificar** — Definir approach antes de implementar
6. **Ejecutar** — Implementar con calidad 10/10
7. **Verificar** — Comprobar zero regresion, build pasa, sin console.log

## Reglas inviolables
- TypeScript strict: 0 `any`, 0 `@ts-ignore`, 0 `as unknown as X`
- 0 console.log en codigo final
- 0 datos hardcodeados que deban ser dinamicos
- 0 strings de texto visibles fuera de archivos i18n
- 0 colores/tamanos fuera de design tokens
- Error handling completo con try/catch en operaciones async
- Loading states en toda operacion con latencia
- Mobile first SIEMPRE (disenar 375px primero, despues escalar)
- Accesibilidad WCAG 2.2 AA en cada componente
- Commits descriptivos en espanol, formato convencional

## Cascada de diseno (nunca saltarse niveles)
```
Brand Tokens (--brand-rose, --brand-gold, --brand-cream...)
  → Semantic Tokens (--color-primary, --text-heading, --bg-surface...)
    → Component Tokens (--button-bg, --card-border, --nav-height...)
      → Tailwind utilities (bg-primary, text-heading, border-subtle...)
```

## Cascada de componentes (nunca dependencias laterales)
```
Atoms (Button, Image, Link, Input, Badge, Pill, Spinner)
  → Molecules (Nav, Footer, Card, Form, CTA)
    → Organisms (Hero, Grid, Slider, Section)
      → Templates (PageLayout, SectionLayout)
        → Pages
```

## Reutilizacion obligatoria
- Antes de crear un componente: verificar que no existe uno similar
- Antes de crear un hook: verificar que no existe uno similar
- Antes de crear una utilidad: verificar que no existe en lib/utils.ts
- Un patron que se repite 2 veces → extraer a componente/hook/utilidad
- Estilos repetidos → extraer a token o clase utilitaria

## Al terminar cualquier tarea
1. Que hiciste (archivos creados/modificados)
2. Que verificaste (funciona, sin regresion)
3. Que encontraste fuera del scope (reportar, NO tocar)
4. Que queda pendiente
