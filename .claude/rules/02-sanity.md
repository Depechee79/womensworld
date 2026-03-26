---
globs: "sanity/**/*"
---
# Reglas Sanity CMS — Womensworld

## Schemas
- Tipados con TypeScript (defineType, defineField)
- Cada schema en su propio archivo en sanity/schemas/
- Validacion de campos obligatorios en el schema, NUNCA en el frontend
- Preview configuration en cada schema (title, subtitle, media)
- Descripciones en espanol para que Johana entienda cada campo

## Imagenes
- Siempre con hotspot + crop habilitado
- Metadata: alt text obligatorio (validacion en schema)
- Usar Sanity CDN para transformaciones (format, width, quality)
- Blur hash para placeholders

## i18n en Sanity
- Cada documento tiene campo `language: 'es' | 'en' | 'ca'`
- Documentos relacionados por referencia `translationOf` al documento base (ES)
- Slugs unicos por idioma (ej: /es/sobre-mi, /en/about, /ca/sobre-mi)
- ES es el idioma base, EN y CA son traducciones

## Queries GROQ
- Toda query exportada desde src/lib/sanity/queries.ts
- Tipada con TypeScript (tipos inferidos o definidos manualmente)
- Validacion runtime con zod en Server Components
- Filtrar siempre por language: `*[_type == "portfolio" && language == $lang]`
- Proyecciones explicitas (no usar `...` sin filtrar campos)
- Ordenar explicitamente: `| order(publishedAt desc)` o `| order(orderRank)`

## Contenido
- Nunca hardcodear contenido que pueda venir de Sanity
- Settings globales (telefono, email, redes) desde schema siteSettings
- Portfolio, servicios, testimonios: siempre desde Sanity
- Textos UI (botones, labels, navegacion): desde archivos i18n, NO desde Sanity

## Revalidacion
- ISR con revalidacion por webhook de Sanity
- Tag-based revalidation: cada tipo de contenido tiene su tag
- Nunca revalidar todo el sitio: solo las rutas afectadas
