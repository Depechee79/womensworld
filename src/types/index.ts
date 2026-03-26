export type Locale = 'es' | 'en' | 'ca'

export interface SanityImage {
  url: string
  alt: string
  lqip?: string
  hotspot?: { x: number; y: number }
  crop?: { top: number; bottom: number; left: number; right: number }
}

export type ServiceType = 'bridal' | 'photography' | 'hotel' | 'led'
export type PortfolioCategory = 'bridal' | 'editorial' | 'fashion' | 'hotel'

export type {
  PortfolioItem,
  ServiceItem,
  TestimonialItem,
  PressItemData,
  SiteSettingsData,
  LuluNinaData,
} from './sanity'
