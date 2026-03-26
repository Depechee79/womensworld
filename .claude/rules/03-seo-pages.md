---
globs: "src/app/**/{page,layout,metadata,sitemap,robots}.{ts,tsx}"
---
# Reglas SEO & Paginas — Womensworld

## Metadata obligatoria en cada pagina
```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: '...', // Unico, descriptivo, <60 chars
    description: '...', // Unico, con keyword, <160 chars
    alternates: {
      canonical: '...', // URL canonica
      languages: {
        'es': '/es/...', // hreflang ES
        'en': '/en/...', // hreflang EN
        'ca': '/ca/...', // hreflang CA
      },
    },
    openGraph: {
      title: '...',
      description: '...',
      images: [{ url: '...', width: 1200, height: 630 }],
      locale: '...',
      type: '...',
    },
  }
}
```

## Schema markup JSON-LD
- Home: LocalBusiness + BeautySalon
- Servicios: Service + Offer
- Portfolio: ImageGallery + CreativeWork
- Blog (futuro): BlogPosting + BreadcrumbList
- Contacto: LocalBusiness con contactPoint
- Todas las paginas: BreadcrumbList

## HTML semantico
- `<main>` unico por pagina
- `<section>` con aria-label para cada bloque logico
- `<article>` para items de portfolio y blog
- `<nav>` para navegacion (con aria-label si hay multiples)
- `<header>` y `<footer>` semanticos
- Headings jerarquicos: un solo `<h1>` por pagina, despues h2 → h3

## URLs
- Limpias, sin IDs, con slugs descriptivos
- Traducidas por idioma: /es/sobre-mi, /en/about, /ca/sobre-mi
- Minusculas, guiones para separar palabras
- Sin trailing slash

## Imagenes para SEO
- Alt text descriptivo en espanol (idioma de la pagina)
- Formato: "Maquillaje de novia por Johana Osorio — primer plano ojos ahumados"
- No: "imagen1", "foto", "IMG_2024", ""

## Sitemap
- Dinamico desde generateSitemap()
- Incluir todas las paginas en los 3 idiomas
- Incluir portfolio items y blog posts desde Sanity
- lastModified desde Sanity _updatedAt
- Priority: home 1.0, servicios 0.8, portfolio 0.7, blog 0.6, legal 0.3
