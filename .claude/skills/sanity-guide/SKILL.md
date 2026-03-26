---
name: sanity-guide
description: Arquitectura Sanity CMS de Womensworld. Schemas, relaciones, queries GROQ, i18n. Usar al tocar CMS, contenido o datos.
---

# Sanity CMS — Womensworld

## Schemas del proyecto

### portfolio
Trabajos de Johana organizados por categoria.
- title (string, required)
- slug (slug, unique per language)
- category ('bridal' | 'editorial' | 'fashion' | 'hotel')
- images (array of image with hotspot + alt)
- client (string, optional)
- photographer (string, optional)
- description (text, optional)
- publishedAt (datetime)
- featured (boolean)
- language ('es' | 'en' | 'ca')
- translationOf (reference to base doc)
- orderRank (string, for manual ordering)

### service
Los 4 tipos de servicio que ofrece Johana.
- title (string, required)
- slug (slug, unique per language)
- type ('bridal' | 'photography' | 'hotel' | 'led')
- description (block content)
- includes (array of string — que incluye el servicio)
- priceFrom (number, optional — "desde X EUR")
- image (image with hotspot)
- language + translationOf

### testimonial
Resenas de clientas reales.
- name (string, required)
- text (text, required)
- service (reference to service)
- rating (number 1-5)
- photo (image, optional)
- language + translationOf

### siteSettings (singleton)
Configuracion global del sitio.
- phone (string)
- email (string)
- instagram (url)
- address (string)
- city (string)
- schedule (object: weekdays, weekends)
- calcomUrl (url — link a Cal.com)

### luluNina (singleton)
Seccion dedicada a la Pomerania co-model.
- bio (block content)
- photos (array of image)
- appearances (array of { title, publication, url, image })

### pressItem
Apariciones en medios y prensa.
- title (string)
- publication (string — nombre del medio)
- url (url, optional)
- image (image)
- date (date)
- description (text, optional)
- language + translationOf

## Estrategia i18n en Sanity
- ES es el idioma base (se crea primero)
- EN y CA son traducciones vinculadas por `translationOf`
- Cada documento tiene campo `language` obligatorio
- Slugs pueden diferir por idioma (/es/sobre-mi vs /en/about)
- Query pattern: `*[_type == "portfolio" && language == $lang]`

## Queries GROQ — patrones
```groq
// Portfolio por idioma con proyeccion
*[_type == "portfolio" && language == $lang] | order(orderRank) {
  title,
  "slug": slug.current,
  category,
  "images": images[]{ asset->, alt, hotspot, crop },
  client,
  photographer,
  featured
}

// Servicios con referencia expandida
*[_type == "service" && language == $lang] | order(orderRank) {
  title,
  "slug": slug.current,
  type,
  description,
  includes,
  priceFrom,
  "image": image{ asset->, alt }
}

// Settings (singleton)
*[_type == "siteSettings"][0] {
  phone, email, instagram, address, city, schedule, calcomUrl
}
```

## Reglas
- Toda query tipada con TypeScript
- Validacion zod en Server Components
- Prefetch con ISR + tag-based revalidation
- Nunca `...` sin proyeccion explicita
- Imagenes siempre con asset->, alt, hotspot, crop
