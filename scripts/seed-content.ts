/**
 * seed-content.ts
 * Sube 28 fotos y crea contenido inicial en Sanity para Womensworld portfolio.
 * Uso: npx dotenv -e .env.local -- npx tsx scripts/seed-content.ts
 */

import { createClient } from '@sanity/client'
import { readFileSync } from 'fs'
import { resolve } from 'path'

// ---------------------------------------------------------------------------
// Cliente Sanity con write token
// ---------------------------------------------------------------------------
const client = createClient({
  projectId: 's6xdf11c',
  dataset: 'production',
  apiVersion: '2026-03-26',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
})

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const PICTURES_DIR = resolve(process.cwd(), 'pictures')

/** Devuelve la ruta absoluta de la foto por indice (0 = sin numero, 1-27 = con numero) */
function picturePath(index: number): string {
  if (index === 0) {
    return resolve(PICTURES_DIR, 'WhatsApp Image 2026-03-23 at 22.35.31.jpeg')
  }
  return resolve(PICTURES_DIR, `WhatsApp Image 2026-03-23 at 22.35.31 (${index}).jpeg`)
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// ---------------------------------------------------------------------------
// Upload individual con manejo de errores
// ---------------------------------------------------------------------------
async function uploadImage(index: number, label: string): Promise<string | null> {
  const filePath = picturePath(index)
  try {
    const imageBuffer = readFileSync(filePath)
    const filename = index === 0
      ? 'WhatsApp Image 2026-03-23 at 22.35.31.jpeg'
      : `WhatsApp Image 2026-03-23 at 22.35.31 (${index}).jpeg`

    const asset = await client.assets.upload('image', imageBuffer, {
      filename,
      contentType: 'image/jpeg',
    })
    console.log(`  ✓ Foto ${index} (${label}) → ${asset._id}`)
    return asset._id
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error(`  ✗ Foto ${index} (${label}) FALLIDA: ${message}`)
    return null
  }
}

/** Crea una referencia de imagen Sanity a partir de un asset ID */
function imageRef(assetId: string, alt: string) {
  return {
    _type: 'image',
    alt,
    asset: {
      _type: 'reference',
      _ref: assetId,
    },
  }
}

// ---------------------------------------------------------------------------
// Datos de los portfolios
// ---------------------------------------------------------------------------
interface PortfolioSpec {
  title: string
  category: string
  indices: number[]
  altTexts: string[]
}

const PORTFOLIOS: PortfolioSpec[] = [
  {
    title: 'Maquillaje Nupcial Clasico',
    category: 'bridal',
    indices: [0, 1, 2, 3, 4],
    altTexts: [
      'Maquillaje nupcial ojos ahumados — primer plano de novia con velo',
      'Detalle maquillaje de novia — labios nude y iluminador en pomulos',
      'Aplicacion de brocha en rostro de novia — proceso artistico maquillaje nupcial',
      'Novia con ojos delineados y pestanas voluminosas — look nupcial clasico',
      'Close-up maquillaje nupcial completo — piel impecable y mirada profunda',
    ],
  },
  {
    title: 'Sesion Editorial Glam',
    category: 'editorial',
    indices: [5, 6, 7, 8, 9, 10, 11, 12],
    altTexts: [
      'Modelo en sesion editorial con ring light — look glam ojos ahumados',
      'Maquillaje editorial profesional — iluminacion de estudio y look impactante',
      'Sesion fotografica editorial — modelo con maquillaje dramatico y artistico',
      'Look editorial high-fashion — delineado grafico y labios statement',
      'Modelo con maquillaje glam editorial — fondos artisticos y luz profesional',
      'Sesion de estudio editorial — maquillaje de alta fotografia Barcelona',
      'Maquillaje editorial avanzado — tecnicas de contorno y highlight profesional',
      'Look glam editorial final — composicion artistica con maquillaje Johana Osorio',
    ],
  },
  {
    title: 'Fashion Night Barcelona',
    category: 'fashion',
    indices: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
    altTexts: [
      'Evento fashion Barcelona — modelo vestido rojo con maquillaje impactante',
      'Look fashion noche — maquillaje sofisticado para evento de moda',
      'Maquillaje para evento fashion — piel luminosa y ojos expresivos',
      'Sesion fashion con fondo de luces — look noche Barcelona',
      'Modelo fashion pose — maquillaje coordinado con vestido de gala',
      'Evento de moda Barcelona — maquillaje profesional look fashion',
      'Fashion night look — labios rojos y contorno esculpido',
      'Maquillaje fashion evento — luminosidad y precision artistica',
      'Look de moda noche — detalle maquillaje ojos y labios coordinados',
      'Sesion fashion completa — maquillaje Johana Osorio para evento de moda Barcelona',
    ],
  },
  {
    title: 'Produccion Hotel Arts',
    category: 'hotel',
    indices: [23, 24, 25, 26, 27],
    altTexts: [
      'Produccion hotelera Hotel Arts Barcelona — look elegante de gala',
      'Maquillaje para evento hotel — sofisticacion y elegancia premium',
      'Sesion produccion hotel — modelo con maquillaje de gala cinco estrellas',
      'Look elegante hotel Barcelona — maquillaje para evento corporativo de lujo',
      'Produccion hotelera completa — maquillaje profesional en ambientacion premium',
    ],
  },
]

// ---------------------------------------------------------------------------
// Paso 1 — Subir todas las fotos
// ---------------------------------------------------------------------------
async function uploadAllImages(): Promise<Map<number, string>> {
  console.log('\n=== PASO 1: Subiendo 28 fotos a Sanity ===\n')
  const assetMap = new Map<number, string>()

  for (const portfolio of PORTFOLIOS) {
    console.log(`\n--- Categoria: ${portfolio.category} ---`)
    for (const index of portfolio.indices) {
      const label = portfolio.altTexts[portfolio.indices.indexOf(index)].substring(0, 40)
      const assetId = await uploadImage(index, label)
      if (assetId) {
        assetMap.set(index, assetId)
      }
    }
  }

  console.log(`\nFotos subidas: ${assetMap.size}/28`)
  return assetMap
}

// ---------------------------------------------------------------------------
// Paso 2 — Crear documentos portfolio
// ---------------------------------------------------------------------------
async function createPortfolios(assetMap: Map<number, string>): Promise<string[]> {
  console.log('\n=== PASO 2: Creando 4 portfolios ===\n')
  const createdIds: string[] = []

  for (const spec of PORTFOLIOS) {
    const images = spec.indices
      .map((index, i) => {
        const assetId = assetMap.get(index)
        if (!assetId) return null
        return {
          _key: `img-${index}`,
          ...imageRef(assetId, spec.altTexts[i]),
        }
      })
      .filter((img): img is NonNullable<typeof img> => img !== null)

    if (images.length === 0) {
      console.error(`  ✗ Portfolio "${spec.title}" sin imagenes — omitido`)
      continue
    }

    const doc = {
      _type: 'portfolio',
      title: { es: spec.title },
      slug: { current: slugify(spec.title) },
      category: spec.category,
      images,
      featured: true,
      language: 'es',
      publishedAt: new Date().toISOString(),
    }

    try {
      const result = await client.create(doc)
      console.log(`  ✓ Portfolio "${spec.title}" → ${result._id} (${images.length} fotos)`)
      createdIds.push(result._id)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error(`  ✗ Portfolio "${spec.title}" FALLIDO: ${message}`)
    }
  }

  return createdIds
}

// ---------------------------------------------------------------------------
// Paso 3 — Crear siteSettings (singleton)
// ---------------------------------------------------------------------------
async function createSiteSettings(): Promise<void> {
  console.log('\n=== PASO 3: Creando siteSettings ===\n')

  const doc = {
    _type: 'siteSettings',
    phone: '644147783',
    email: 'Elpoderfemenino29@gmail.com',
    instagram: 'https://instagram.com/Womensworld.bcn',
    address: 'Eixample, Barcelona',
    city: 'Barcelona',
    whatsappMessage: {
      es: 'Hola! Me gustaria pedir informacion sobre tus servicios de maquillaje',
      en: 'Hi! I would like to get information about your makeup services',
      ca: "Hola! M'agradaria demanar informacio sobre els teus serveis de maquillatge",
    },
  }

  try {
    const result = await client.createOrReplace({ ...doc, _id: 'siteSettings' })
    console.log(`  ✓ siteSettings creado → ${result._id}`)
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error(`  ✗ siteSettings FALLIDO: ${message}`)
  }
}

// ---------------------------------------------------------------------------
// Paso 4 — Crear testimonios
// ---------------------------------------------------------------------------
async function createTestimonials(): Promise<void> {
  console.log('\n=== PASO 4: Creando 3 testimonios ===\n')

  const testimonials = [
    {
      name: 'Maria Garcia',
      service: 'bridal',
      rating: 5,
      text: {
        es: 'Johana hizo que mi dia de boda fuera perfecto. El maquillaje duro toda la noche y me senti mas guapa que nunca.',
      },
      language: 'es',
      featured: true,
    },
    {
      name: 'Laura Martinez',
      service: 'photography',
      rating: 5,
      text: {
        es: 'Profesional, puntual y con un talento increible. Las fotos del editorial quedaron espectaculares gracias a su trabajo.',
      },
      language: 'es',
      featured: true,
    },
    {
      name: 'Ana Rodriguez',
      service: 'hotel',
      rating: 5,
      text: {
        es: 'Contratamos a Johana para un evento en el hotel y todas las clientas quedaron encantadas. Volveremos a contar con ella.',
      },
      language: 'es',
      featured: true,
    },
  ]

  for (const t of testimonials) {
    try {
      const result = await client.create({ _type: 'testimonial', ...t })
      console.log(`  ✓ Testimonio "${t.name}" → ${result._id}`)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error(`  ✗ Testimonio "${t.name}" FALLIDO: ${message}`)
    }
  }
}

// ---------------------------------------------------------------------------
// Paso 5 — Crear servicios
// ---------------------------------------------------------------------------
async function createServices(assetMap: Map<number, string>): Promise<void> {
  console.log('\n=== PASO 5: Creando 4 servicios ===\n')

  // Primer asset de cada categoria como imagen del servicio
  const bridalFirstAsset = assetMap.get(0)
  const editorialFirstAsset = assetMap.get(5)
  const fashionFirstAsset = assetMap.get(13)
  const hotelFirstAsset = assetMap.get(23)

  const services = [
    {
      title: { es: 'Maquillaje de Novias' },
      slug: { current: 'maquillaje-de-novias' },
      type: 'bridal',
      description: {
        es: 'Servicio completo de maquillaje nupcial para que brilles en tu dia especial.',
      },
      includes: [
        'Prueba previa de maquillaje',
        'Maquillaje dia de la boda',
        'Kit de retoque',
        'Asesoria de imagen nupcial',
      ],
      language: 'es',
      ...(bridalFirstAsset
        ? { image: imageRef(bridalFirstAsset, 'Maquillaje de novias — Johana Osorio Barcelona') }
        : {}),
    },
    {
      title: { es: 'Maquillaje para Fotografia' },
      slug: { current: 'maquillaje-para-fotografia' },
      type: 'photography',
      description: {
        es: 'Maquillaje profesional adaptado a la camara y la iluminacion fotografica.',
      },
      includes: [
        'Maquillaje editorial profesional',
        'Adaptado a la iluminacion',
        'Retoques durante sesion',
      ],
      language: 'es',
      ...(editorialFirstAsset
        ? {
            image: imageRef(
              editorialFirstAsset,
              'Maquillaje para fotografia editorial — Johana Osorio',
            ),
          }
        : {}),
    },
    {
      title: { es: 'Maquillaje para Hoteles' },
      slug: { current: 'maquillaje-para-hoteles' },
      type: 'hotel',
      description: {
        es: 'Servicio de maquillaje a domicilio para eventos en hoteles de Barcelona.',
      },
      includes: [
        'Servicio en habitacion',
        'Maquillaje para eventos',
        'Disponibilidad horario flexible',
      ],
      language: 'es',
      ...(hotelFirstAsset
        ? {
            image: imageRef(hotelFirstAsset, 'Maquillaje para hoteles — Johana Osorio Barcelona'),
          }
        : {}),
    },
    {
      title: { es: 'Tratamiento LED Facial' },
      slug: { current: 'tratamiento-led-facial' },
      type: 'led',
      description: {
        es: 'Tratamiento de fototerapia LED para rejuvenecer e iluminar la piel.',
      },
      includes: [
        'Sesion de luz LED terapeutica',
        'Limpieza facial previa',
        'Hidratacion post-tratamiento',
      ],
      language: 'es',
      ...(fashionFirstAsset
        ? {
            image: imageRef(fashionFirstAsset, 'Tratamiento LED facial — Johana Osorio Barcelona'),
          }
        : {}),
    },
  ]

  for (const s of services) {
    try {
      const result = await client.create({ _type: 'service', ...s })
      console.log(`  ✓ Servicio "${s.title.es}" → ${result._id}`)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error(`  ✗ Servicio "${s.title.es}" FALLIDO: ${message}`)
    }
  }
}

// ---------------------------------------------------------------------------
// Paso 6 — Crear items de prensa
// ---------------------------------------------------------------------------
async function createPressItems(): Promise<void> {
  console.log('\n=== PASO 6: Creando 3 items de prensa ===\n')

  const pressItems = [
    {
      title: { es: 'GEZNO Magazine — Portada Editorial' },
      slug: { current: 'gezno-magazine-portada-editorial' },
      publication: 'GEZNO Magazine',
      date: '2025-06-15',
      language: 'es',
      featured: true,
    },
    {
      title: { es: 'GX Magazine — Beauty Spread' },
      slug: { current: 'gx-magazine-beauty-spread' },
      publication: 'GX Magazine',
      date: '2025-03-20',
      language: 'es',
      featured: true,
    },
    {
      title: { es: 'Miss Global Spain — Maquillaje Oficial' },
      slug: { current: 'miss-global-spain-maquillaje-oficial' },
      publication: 'Miss Global Spain',
      date: '2024-11-10',
      language: 'es',
      featured: true,
    },
  ]

  for (const p of pressItems) {
    try {
      const result = await client.create({ _type: 'press', ...p })
      console.log(`  ✓ Prensa "${p.publication}" → ${result._id}`)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error(`  ✗ Prensa "${p.publication}" FALLIDO: ${message}`)
    }
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main(): Promise<void> {
  console.log('============================================')
  console.log(' WOMENSWORLD — Seed de contenido en Sanity')
  console.log('============================================')

  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error('\nERROR: SANITY_API_WRITE_TOKEN no esta definido.')
    console.error('Usa: npx dotenv -e .env.local -- npx tsx scripts/seed-content.ts')
    process.exit(1)
  }

  const startTime = Date.now()
  const assetMap = await uploadAllImages()
  const portfolioIds = await createPortfolios(assetMap)
  await createSiteSettings()
  await createTestimonials()
  await createServices(assetMap)
  await createPressItems()

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1)

  console.log('\n============================================')
  console.log(` RESUMEN FINAL (${elapsed}s)`)
  console.log('============================================')
  console.log(`Fotos subidas:    ${assetMap.size}/28`)
  console.log(`Portfolios:       ${portfolioIds.length}/4`)
  console.log('siteSettings:     1')
  console.log('Testimonios:      3')
  console.log('Servicios:        4')
  console.log('Items de prensa:  3')
  console.log('============================================')
  console.log('Contenido seed completado.')
}

main().catch((err) => {
  console.error('\nError fatal:', err)
  process.exit(1)
})
