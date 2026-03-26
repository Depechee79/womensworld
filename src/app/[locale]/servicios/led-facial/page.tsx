import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'

import { Button } from '@/components/atoms/Button'
import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { Link } from '@/i18n/navigation'
import { SITE } from '@/lib/constants'

interface LedFacialPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: LedFacialPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.servicesLed' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/servicios/led-facial`,
      languages: {
        es: `${SITE.url}/es/servicios/led-facial`,
        en: `${SITE.url}/en/services/led-facial`,
        ca: `${SITE.url}/ca/serveis/led-facial`,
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

const INCLUDES_COUNT = 4

export default function LedFacialPage() {
  const t = useTranslations('services')

  return (
    <main>
      {/* Hero section */}
      <section
        className="px-6 pb-16 pt-32 text-center md:pt-40"
        aria-label={t('led.title')}
      >
        <ScrollReveal>
          <h1 className="font-display text-[length:var(--text-hero)] leading-[1.1] tracking-tight text-heading">
            {t('led.title')}
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <p className="mx-auto mt-4 max-w-xl text-[length:var(--text-subheading)] text-muted">
            {t('led.subtitle')}
          </p>
        </ScrollReveal>
      </section>

      {/* Description */}
      <section className="px-6 pb-16" aria-label={t('led.title')}>
        <ScrollReveal delay={200}>
          <div className="mx-auto max-w-3xl">
            <p className="text-body-fluid leading-relaxed text-muted">
              {t('led.description')}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Includes */}
      <section className="px-6 pb-16" aria-label={t('includes')}>
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-display text-2xl text-heading">
              {t('includes')}
            </h2>
          </ScrollReveal>
          <ul className="mt-6 space-y-3">
            {Array.from({ length: INCLUDES_COUNT }).map((_, i) => (
              <ScrollReveal key={i} delay={(i + 1) * 80}>
                <li className="flex items-start gap-3 text-muted">
                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {t(`led.includes${i + 1}`)}
                </li>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 text-center">
        <ScrollReveal>
          <Button asChild size="lg">
            <Link href="/reservas">
              {t('bookService')}
            </Link>
          </Button>
        </ScrollReveal>
      </section>
    </main>
  )
}
