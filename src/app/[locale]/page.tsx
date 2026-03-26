import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { SITE } from '@/lib/constants'
import { Hero } from '@/components/organisms/Hero'
import { ServicesPreview } from '@/components/organisms/ServicesPreview'
import { PortfolioPreview } from '@/components/organisms/PortfolioPreview'
import { TestimonialsPreview } from '@/components/organisms/TestimonialsPreview'
import { CTASection } from '@/components/organisms/CTASection'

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

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <PortfolioPreview />
      <TestimonialsPreview />
      <CTASection />
    </>
  )
}
