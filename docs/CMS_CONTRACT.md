# CONTRATO CMS — Womensworld

> Source of truth para Sanity v3: schemas, queries, i18n, revalidacion.
> Free tier: 100K API CDN requests/mes, 1GB assets, 10K documentos.

## 1. Schemas

### portfolio
```typescript
{
  name: 'portfolio',
  title: 'Portfolio',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: required },
    { name: 'slug', type: 'slug', source: 'title', validation: required },
    { name: 'category', type: 'string',
      options: { list: ['bridal', 'editorial', 'fashion', 'hotel'] } },
    { name: 'images', type: 'array', of: [{ type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', validation: required }]
    }]},
    { name: 'client', type: 'string' },
    { name: 'photographer', type: 'string' },
    { name: 'description', type: 'text', rows: 3 },
    { name: 'publishedAt', type: 'datetime' },
    { name: 'featured', type: 'boolean', initialValue: false },
    { name: 'language', type: 'string',
      options: { list: ['es', 'en', 'ca'] }, validation: required },
    { name: 'translationOf', type: 'reference', to: [{ type: 'portfolio' }] },
    { name: 'orderRank', type: 'string' },
  ],
  orderings: [{ title: 'Manual', name: 'manual', by: [{ field: 'orderRank' }] }],
  preview: {
    select: { title: 'title', media: 'images.0', lang: 'language' },
    prepare: ({ title, media, lang }) => ({
      title: `${title} [${lang?.toUpperCase()}]`, media
    })
  }
}
```

### service
```typescript
{
  name: 'service',
  title: 'Servicios',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: required },
    { name: 'slug', type: 'slug', source: 'title', validation: required },
    { name: 'type', type: 'string',
      options: { list: ['bridal', 'photography', 'hotel', 'led'] },
      validation: required },
    { name: 'description', type: 'array', of: [{ type: 'block' }] },
    { name: 'includes', type: 'array', of: [{ type: 'string' }],
      description: 'Lista de lo que incluye el servicio' },
    { name: 'priceFrom', type: 'number',
      description: 'Precio orientativo "desde X EUR" (opcional)' },
    { name: 'image', type: 'image', options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', validation: required }] },
    { name: 'language', type: 'string',
      options: { list: ['es', 'en', 'ca'] }, validation: required },
    { name: 'translationOf', type: 'reference', to: [{ type: 'service' }] },
    { name: 'orderRank', type: 'string' },
  ]
}
```

### testimonial
```typescript
{
  name: 'testimonial',
  title: 'Testimonios',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', validation: required },
    { name: 'text', type: 'text', rows: 4, validation: required },
    { name: 'serviceType', type: 'string',
      options: { list: ['bridal', 'photography', 'hotel', 'led'] } },
    { name: 'rating', type: 'number',
      validation: (r) => r.min(1).max(5) },
    { name: 'photo', type: 'image', options: { hotspot: true } },
    { name: 'language', type: 'string',
      options: { list: ['es', 'en', 'ca'] }, validation: required },
  ]
}
```

### pressItem
```typescript
{
  name: 'pressItem',
  title: 'Prensa y Medios',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: required },
    { name: 'publication', type: 'string', validation: required,
      description: 'Nombre del medio (ej: GEZNO Magazine)' },
    { name: 'url', type: 'url' },
    { name: 'image', type: 'image', options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string' }] },
    { name: 'date', type: 'date' },
    { name: 'description', type: 'text', rows: 3 },
    { name: 'language', type: 'string',
      options: { list: ['es', 'en', 'ca'] }, validation: required },
    { name: 'translationOf', type: 'reference', to: [{ type: 'pressItem' }] },
  ]
}
```

### siteSettings (singleton)
```typescript
{
  name: 'siteSettings',
  title: 'Configuracion del Sitio',
  type: 'document',
  fields: [
    { name: 'phone', type: 'string', description: '644147783' },
    { name: 'email', type: 'string', description: 'Elpoderfemenino29@gmail.com' },
    { name: 'instagram', type: 'url', description: 'https://instagram.com/Womensworld.bcn' },
    { name: 'address', type: 'string' },
    { name: 'city', type: 'string', initialValue: 'Barcelona' },
    { name: 'calcomUrl', type: 'url', description: 'URL de Cal.com para reservas' },
    { name: 'whatsappMessage', type: 'object', fields: [
      { name: 'es', type: 'string' },
      { name: 'en', type: 'string' },
      { name: 'ca', type: 'string' },
    ]},
  ],
  // Singleton: se previene crear mas de uno en desk structure
}
```

### luluNina (singleton)
```typescript
{
  name: 'luluNina',
  title: 'Lulu Nina',
  type: 'document',
  fields: [
    { name: 'bio', type: 'array', of: [{ type: 'block' }] },
    { name: 'photos', type: 'array', of: [{ type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string' }]
    }]},
    { name: 'appearances', type: 'array', of: [{
      type: 'object',
      fields: [
        { name: 'title', type: 'string' },
        { name: 'publication', type: 'string' },
        { name: 'url', type: 'url' },
        { name: 'image', type: 'image' },
      ]
    }]},
    { name: 'language', type: 'string',
      options: { list: ['es', 'en', 'ca'] } },
  ]
}
```

## 2. Estrategia i18n en Sanity

- **Idioma base:** ES (se crea primero)
- **Traducciones:** EN y CA vinculadas por `translationOf` → referencia al doc ES
- **Query pattern:** siempre filtrar por `language == $lang`
- **Singletons (siteSettings):** campo multilingue inline (es/en/ca en un objeto)
- **Singletons (luluNina):** un documento por idioma vinculado por translationOf

## 3. Queries GROQ estandar

Todas exportadas desde `src/lib/sanity/queries.ts`:

```groq
// Portfolio
export const PORTFOLIO_LIST = `
  *[_type == "portfolio" && language == $lang] | order(orderRank) {
    title, "slug": slug.current, category, featured,
    "images": images[]{ "url": asset->url, alt, hotspot, crop },
    client, photographer
  }
`

// Portfolio por categoria
export const PORTFOLIO_BY_CATEGORY = `
  *[_type == "portfolio" && language == $lang && category == $category] | order(orderRank) {
    title, "slug": slug.current, category,
    "images": images[]{ "url": asset->url, alt },
    client
  }
`

// Portfolio individual
export const PORTFOLIO_DETAIL = `
  *[_type == "portfolio" && slug.current == $slug && language == $lang][0] {
    title, "slug": slug.current, category, description,
    "images": images[]{ "url": asset->url, "lqip": asset->metadata.lqip, alt, hotspot, crop },
    client, photographer, publishedAt
  }
`

// Servicios
export const SERVICES_LIST = `
  *[_type == "service" && language == $lang] | order(orderRank) {
    title, "slug": slug.current, type, includes, priceFrom,
    "image": image{ "url": asset->url, alt },
    description
  }
`

// Testimonios
export const TESTIMONIALS = `
  *[_type == "testimonial" && language == $lang] | order(_createdAt desc) {
    name, text, serviceType, rating,
    "photo": photo{ "url": asset->url }
  }
`

// Settings
export const SITE_SETTINGS = `
  *[_type == "siteSettings"][0] {
    phone, email, instagram, address, city, calcomUrl, whatsappMessage
  }
`
```

## 4. Revalidacion ISR

```typescript
// src/app/api/revalidate/route.ts
// Webhook de Sanity → revalida tags especificos
// Tags: 'portfolio', 'service', 'testimonial', 'press', 'settings', 'lulu'
```

- Cada fetch de Sanity lleva `next: { tags: ['portfolio'] }`
- Webhook de Sanity POST a /api/revalidate con secret + tipo de documento
- Solo revalida las rutas afectadas, nunca todo el sitio

## 5. Free tier budget

| Recurso | Limite free | Uso estimado |
|---------|------------|--------------|
| API CDN requests | 100K/mes | ~5K/mes (sitio bajo trafico) |
| Assets storage | 1GB | ~200MB (28 fotos optimizadas) |
| Documentos | 10K | ~100 (muy lejos del limite) |
| Usuarios editor | 3 | 1 (Johana) |
| Datasets | 2 | 1 (production) |
