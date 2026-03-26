// Portfolio — lista por idioma
export const PORTFOLIO_LIST = `
  *[_type == "portfolio" && language == $lang] | order(orderRank asc) {
    title,
    "slug": slug.current,
    category,
    featured,
    "images": images[]{
      "url": asset->url,
      "lqip": asset->metadata.lqip,
      alt,
      hotspot,
      crop
    },
    client,
    photographer
  }
`

// Portfolio — featured para home (max 6)
export const PORTFOLIO_FEATURED = `
  *[_type == "portfolio" && language == $lang && featured == true] | order(orderRank asc) [0...6] {
    title,
    "slug": slug.current,
    category,
    "images": images[]{
      "url": asset->url,
      "lqip": asset->metadata.lqip,
      alt,
      hotspot,
      crop
    },
    client
  }
`

// Portfolio — por categoria
export const PORTFOLIO_BY_CATEGORY = `
  *[_type == "portfolio" && language == $lang && category == $category] | order(orderRank asc) {
    title,
    "slug": slug.current,
    category,
    "images": images[]{ "url": asset->url, "lqip": asset->metadata.lqip, alt },
    client
  }
`

// Portfolio — detalle individual
export const PORTFOLIO_DETAIL = `
  *[_type == "portfolio" && slug.current == $slug && language == $lang][0] {
    title,
    "slug": slug.current,
    category,
    description,
    "images": images[]{
      "url": asset->url,
      "lqip": asset->metadata.lqip,
      alt,
      hotspot,
      crop
    },
    client,
    photographer,
    publishedAt
  }
`

// Servicios
export const SERVICES_LIST = `
  *[_type == "service" && language == $lang] | order(orderRank asc) {
    title,
    "slug": slug.current,
    type,
    includes,
    priceFrom,
    "image": image{ "url": asset->url, "lqip": asset->metadata.lqip, alt },
    description
  }
`

// Testimonios
export const TESTIMONIALS_LIST = `
  *[_type == "testimonial" && language == $lang] | order(_createdAt desc) {
    name,
    text,
    serviceType,
    rating,
    "photo": photo{ "url": asset->url }
  }
`

// Prensa
export const PRESS_LIST = `
  *[_type == "pressItem" && language == $lang] | order(date desc) {
    title,
    publication,
    url,
    "image": image{ "url": asset->url, alt },
    date,
    description
  }
`

// Settings (singleton — no filtra por language)
export const SITE_SETTINGS = `
  *[_type == "siteSettings"][0] {
    phone,
    email,
    instagram,
    address,
    city,
    calcomUrl,
    whatsappMessage
  }
`

// Lulu Nina
export const LULU_NINA = `
  *[_type == "luluNina" && language == $lang][0] {
    bio,
    "photos": photos[]{ "url": asset->url, "lqip": asset->metadata.lqip, alt },
    appearances[]{ title, publication, url, "image": image{ "url": asset->url } }
  }
`
