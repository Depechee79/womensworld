import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'

import { Button } from '@/components/atoms/Button'
import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { Link } from '@/i18n/navigation'
import { SITE } from '@/lib/constants'

interface PhotographyPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PhotographyPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.servicesPhotography' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/servicios/fotografia`,
      languages: {
        es: `${SITE.url}/es/servicios/fotografia`,
        en: `${SITE.url}/en/services/photography`,
        ca: `${SITE.url}/ca/serveis/fotografia`,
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

export default function PhotographyPage() {
  const t = useTranslations('services')

  return (
    <main>
      {/* Hero section */}
      <section
        className="px-6 pb-16 pt-32 text-center md:pt-40"
        aria-label={t('photography.title')}
      >
        <ScrollReveal>
          <h1 className="font-display text-[length:var(--text-hero)] leading-[1.1] tracking-tight text-heading">
            {t('photography.title')}
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <p className="mx-auto mt-4 max-w-xl text-[length:var(--text-subheading)] text-muted">
            {t('photography.subtitle')}
          </p>
        </ScrollReveal>
      </section>

      {/* Description */}
      <section className="px-6 pb-16" aria-label={t('photography.title')}>
        <ScrollReveal delay={200}>
          <div className="mx-auto max-w-3xl">
            <p className="text-body-fluid leading-relaxed text-muted">
              {t('photography.description')}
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
                  {t(`photography.includes${i + 1}`)}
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
