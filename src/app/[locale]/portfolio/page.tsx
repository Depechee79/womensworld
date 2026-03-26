import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { SITE } from '@/lib/constants'

interface PortfolioPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PortfolioPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.portfolio' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/portfolio`,
      languages: {
        es: `${SITE.url}/es/portfolio`,
        en: `${SITE.url}/en/portfolio`,
        ca: `${SITE.url}/ca/portfolio`,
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

const FILTER_KEYS = ['all', 'bridal', 'editorial', 'fashion', 'hotel'] as const

export default function PortfolioPage() {
  const t = useTranslations('portfolio')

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

      {/* Filter pills */}
      <section className="px-6 pb-12" aria-label="Filters">
        <ScrollReveal delay={200}>
          <div className="flex flex-wrap justify-center gap-3">
            {FILTER_KEYS.map((key) => (
              <span
                key={key}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  key === 'all'
                    ? 'bg-primary text-white'
                    : 'border border-subtle bg-surface text-heading hover:border-primary hover:text-primary'
                }`}
              >
                {t(`filter.${key}`)}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Portfolio grid */}
      <section className="px-6 pb-24" aria-label={t('title')}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <article className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-surface">
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <span className="text-sm font-medium text-white/80">
                    {t(`filter.${FILTER_KEYS[(i % 4) + 1]}`)}
                  </span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  )
}
