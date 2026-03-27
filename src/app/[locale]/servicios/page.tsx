import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { Link } from '@/i18n/navigation'
import { JsonLd } from '@/components/atoms/JsonLd'
import { SITE } from '@/lib/constants'
import { resolveText } from '@/lib/utils'

import { sanityFetch } from '@sanity/lib/fetch'
import { SERVICES_LIST } from '@sanity/lib/queries'

import type { ServiceItem } from '@/types'

interface ServicesPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.services' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/servicios`,
      languages: {
        es: `${SITE.url}/es/servicios`,
        en: `${SITE.url}/en/services`,
        ca: `${SITE.url}/ca/serveis`,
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

type ServiceRoute = '/servicios/novias' | '/servicios/fotografia' | '/servicios/hoteles' | '/servicios/led-facial'

const SERVICE_ROUTES: Record<string, ServiceRoute> = {
  bridal: '/servicios/novias',
  photography: '/servicios/fotografia',
  hotel: '/servicios/hoteles',
  led: '/servicios/led-facial',
}

const FALLBACK_SERVICES: ReadonlyArray<{ key: string; href: ServiceRoute }> = [
  { key: 'bridal', href: '/servicios/novias' },
  { key: 'photography', href: '/servicios/fotografia' },
  { key: 'hotel', href: '/servicios/hoteles' },
  { key: 'led', href: '/servicios/led-facial' },
]

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'services' })

  const services = await sanityFetch<ServiceItem[]>({
    query: SERVICES_LIST,
    params: { lang: locale },
    tags: ['services'],
  })

  const hasServices = services.length > 0

  return (
    <main>
      {/* Title section */}
      <section
        className="px-6 pb-12 pt-32 text-center md:pt-40"
        aria-label={t('title')}
      >
        <ScrollReveal>
          <h1 className="font-display text-[length:var(--text-hero)] leading-[1.1] tracking-tight text-heading">
            {t('title')}
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <p className="mx-auto mt-4 max-w-xl text-[length:var(--text-subheading)] text-muted">
            {t('subtitle')}
          </p>
        </ScrollReveal>
      </section>

      {/* Services grid */}
      <section className="px-6 pb-24" aria-label={t('title')}>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {hasServices ? (
            services.map((service, i) => {
              const href = SERVICE_ROUTES[service.type] ?? '/servicios/novias'
              return (
                <ScrollReveal key={service.slug} delay={i * 100}>
                  <article className="group overflow-hidden rounded-sm bg-surface">
                    <div className="relative aspect-[4/3] bg-surface">
                      {service.image ? (
                        <Image
                          src={service.image.url}
                          alt={service.image.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 767px) 100vw, 50vw"
                          placeholder={service.image.lqip ? 'blur' : 'empty'}
                          blurDataURL={service.image.lqip ?? undefined}
                        />
                      ) : null}
                    </div>
                    <div className="p-6">
                      <h2 className="font-display text-2xl text-heading">
                        {resolveText(service.title)}
                      </h2>
                      {service.priceFrom != null ? (
                        <p className="mt-1 text-sm text-muted">
                          {t('priceFrom', { price: `${service.priceFrom}\u00A0\u20AC` })}
                        </p>
                      ) : null}
                      <Link
                        href={href}
                        className="mt-4 inline-block text-sm font-medium text-primary transition-colors hover:text-primary-hover"
                      >
                        {t('viewMore')}
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              )
            })
          ) : (
            FALLBACK_SERVICES.map(({ key, href }, i) => (
              <ScrollReveal key={key} delay={i * 100}>
                <article className="group overflow-hidden rounded-sm bg-surface">
                  <div className="aspect-[4/3] bg-surface" />
                  <div className="p-6">
                    <h2 className="font-display text-2xl text-heading">
                      {t(`${key}.title`)}
                    </h2>
                    <p className="mt-2 text-muted">
                      {t(`${key}.subtitle`)}
                    </p>
                    <Link
                      href={href}
                      className="mt-4 inline-block text-sm font-medium text-primary transition-colors hover:text-primary-hover"
                    >
                      {t('viewMore')}
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))
          )}
        </div>
      </section>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        provider: {
          '@type': 'BeautySalon',
          name: 'Womensworld',
        },
        serviceType: 'Makeup Services',
        areaServed: {
          '@type': 'City',
          name: 'Barcelona',
        },
      }} />
    </main>
  )
}
