import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'

import { Button } from '@/components/atoms/Button'
import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { Link } from '@/i18n/navigation'
import { SITE } from '@/lib/constants'

interface ProfessionalsPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ProfessionalsPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.professionals' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/para-profesionales`,
      languages: {
        es: `${SITE.url}/es/para-profesionales`,
        en: `${SITE.url}/en/for-professionals`,
        ca: `${SITE.url}/ca/per-a-professionals`,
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

const WHY_COUNT = 4
const CREDENTIALS_COUNT = 4

export default function ProfessionalsPage() {
  const t = useTranslations('professionals')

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

      {/* Why work with me */}
      <section className="px-6 pb-16" aria-label={t('whyTitle')}>
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-display text-2xl text-heading">
              {t('whyTitle')}
            </h2>
          </ScrollReveal>
          <ul className="mt-6 space-y-3">
            {Array.from({ length: WHY_COUNT }).map((_, i) => (
              <ScrollReveal key={i} delay={(i + 1) * 80}>
                <li className="flex items-start gap-3 text-muted">
                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {t(`why${i + 1}`)}
                </li>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Credentials */}
      <section className="bg-surface px-6 py-16" aria-label={t('credentialsTitle')}>
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-display text-2xl text-heading">
              {t('credentialsTitle')}
            </h2>
          </ScrollReveal>
          <ul className="mt-6 space-y-3">
            {Array.from({ length: CREDENTIALS_COUNT }).map((_, i) => (
              <ScrollReveal key={i} delay={(i + 1) * 80}>
                <li className="flex items-start gap-3 text-muted">
                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {t(`credential${i + 1}`)}
                </li>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Download press kit + CTA */}
      <section className="px-6 py-24 text-center">
        <ScrollReveal>
          <div className="mx-auto flex max-w-md flex-col items-center gap-4">
            <Button variant="secondary" size="lg" disabled>
              {t('downloadKit')}
            </Button>
            <p className="mt-8 font-display text-2xl text-heading">
              {t('ctaText')}
            </p>
            <Button asChild size="lg">
              <Link href="/contacto">
                {t('ctaText')}
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </main>
  )
}
