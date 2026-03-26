import type { SanityImage } from '.'

export interface PortfolioItem {
  title: string
  slug: string
  category: 'bridal' | 'editorial' | 'fashion' | 'hotel'
  featured: boolean
  images: SanityImage[]
  client?: string
  photographer?: string
  description?: string
  publishedAt?: string
}

export interface ServiceItem {
  title: string
  slug: string
  type: 'bridal' | 'photography' | 'hotel' | 'led'
  description?: Array<{ _type: string; children: Array<{ text: string }> }>
  includes?: string[]
  priceFrom?: number
  image?: SanityImage
}

export interface TestimonialItem {
  name: string
  text: string
  serviceType?: 'bridal' | 'photography' | 'hotel' | 'led'
  rating?: number
  photo?: { url: string }
}

export interface PressItemData {
  title: string
  publication: string
  url?: string
  image?: SanityImage
  date?: string
  description?: string
}

export interface SiteSettingsData {
  phone?: string
  email?: string
  instagram?: string
  address?: string
  city?: string
  calcomUrl?: string
  whatsappMessage?: {
    es?: string
    en?: string
    ca?: string
  }
}

export interface LuluNinaData {
  bio?: Array<{ _type: string; children: Array<{ text: string }> }>
  photos?: SanityImage[]
  appearances?: Array<{
    title?: string
    publication?: string
    url?: string
    image?: { url: string }
  }>
}
