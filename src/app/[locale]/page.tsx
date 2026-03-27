import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'

import { SITE } from '@/lib/constants'
import { Hero } from '@/components/organisms/Hero'
import { JsonLd } from '@/components/atoms/JsonLd'
import { ServicesPreview } from '@/components/organisms/ServicesPreview'
import { PortfolioPreview } from '@/components/organisms/PortfolioPreview'
import { TestimonialsPreview } from '@/components/organisms/TestimonialsPreview'
import { CTASection } from '@/components/organisms/CTASection'

import { sanityFetch } from '@sanity/lib/fetch'
import { PORTFOLIO_FEATURED, TESTIMONIALS_LIST } from '@sanity/lib/queries'

import type { PortfolioItem, TestimonialItem } from '@/types'

interface HomeProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: HomeProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.home' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}`,
      languages: {
        es: `${SITE.url}/es`,
        en: `${SITE.url}/en`,
        ca: `${SITE.url}/ca`,
      },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      locale,
      type: 'website',
      siteName: SITE.name,
    },
  }
}

export default async function HomePage({ params }: HomeProps) {
  const { locale } = await params

  const [portfolioItems, testimonials] = await Promise.all([
    sanityFetch<PortfolioItem[]>({
      query: PORTFOLIO_FEATURED,
      params: { lang: locale },
      tags: ['portfolio'],
    }),
    sanityFetch<TestimonialItem[]>({
      query: TESTIMONIALS_LIST,
      params: { lang: locale },
      tags: ['testimonials'],
    }),
  ])

  return (
    <>
      <Hero />
      <ServicesPreview />
      <PortfolioPreview items={portfolioItems} />
      <TestimonialsPreview items={testimonials} />
      <CTASection />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': ['LocalBusiness', 'BeautySalon'],
        name: 'Womensworld',
        description: 'Maquilladora profesional en Barcelona',
        url: 'https://womensworld.vercel.app',
        telephone: '+34644147783',
        email: 'Elpoderfemenino29@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Barcelona',
          addressRegion: 'Cataluna',
          addressCountry: 'ES',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 41.3874,
          longitude: 2.1686,
        },
        image: 'https://womensworld.vercel.app/og-image.jpg',
        priceRange: '$$',
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '20:00',
        },
        sameAs: ['https://instagram.com/Womensworld.bcn'],
      }} />
    </>
  )
}
