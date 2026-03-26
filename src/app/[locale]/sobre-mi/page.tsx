import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'

import { Button } from '@/components/atoms/Button'
import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { Link } from '@/i18n/navigation'
import { SITE } from '@/lib/constants'

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.about' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/sobre-mi`,
      languages: {
        es: `${SITE.url}/es/sobre-mi`,
        en: `${SITE.url}/en/about`,
        ca: `${SITE.url}/ca/sobre-mi`,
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

const MILESTONES_COUNT = 5

export default function AboutPage() {
  const t = useTranslations('about')

  return (
    <main>
      {/* Title section */}
      <section
        className="px-6 pb-16 pt-32 text-center md:pt-40"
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

      {/* Bio section — two columns */}
      <section className="px-6 pb-24" aria-label={t('title')}>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-2">
          {/* Text column */}
          <ScrollReveal>
            <div className="flex flex-col justify-center">
              <p className="text-body-fluid leading-relaxed text-muted">
                {t('bio')}
              </p>
            </div>
          </ScrollReveal>

          {/* Image placeholder */}
          <ScrollReveal delay={200}>
            <div className="aspect-[3/4] rounded-sm bg-surface" />
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline / Milestones */}
      <section className="bg-surface px-6 py-24" aria-label="Timeline">
        <div className="mx-auto max-w-3xl">
          <ol className="relative border-l border-subtle">
            {Array.from({ length: MILESTONES_COUNT }).map((_, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <li className="mb-10 ml-6 last:mb-0">
                  <span className="absolute -left-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary" />
                  <p className="text-body-fluid font-medium text-heading">
                    {t(`milestone${i + 1}`)}
                  </p>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center">
        <ScrollReveal>
          <p className="mb-8 font-display text-2xl text-heading">
            {t('ctaText')}
          </p>
          <Button asChild size="lg">
            <Link href="/contacto">
              {t('ctaText')}
            </Link>
          </Button>
        </ScrollReveal>
      </section>
    </main>
  )
}
