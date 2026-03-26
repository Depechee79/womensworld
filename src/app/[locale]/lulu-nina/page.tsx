import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { SITE } from '@/lib/constants'

interface LuluNinaPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: LuluNinaPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.luluNina' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/lulu-nina`,
      languages: {
        es: `${SITE.url}/es/lulu-nina`,
        en: `${SITE.url}/en/lulu-nina`,
        ca: `${SITE.url}/ca/lulu-nina`,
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

const APPEARANCES_COUNT = 4

export default function LuluNinaPage() {
  const t = useTranslations('luluNina')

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

      {/* Photo grid placeholder */}
      <section className="px-6 pb-16" aria-label={t('title')}>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className={`rounded-sm bg-surface ${i === 0 ? 'col-span-2 aspect-[4/3] md:col-span-1 md:aspect-square' : 'aspect-square'}`} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Bio */}
      <section className="px-6 pb-16" aria-label={t('title')}>
        <ScrollReveal>
          <div className="mx-auto max-w-3xl">
            <p className="text-body-fluid leading-relaxed text-muted">
              {t('bio')}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Appearances */}
      <section className="px-6 pb-24" aria-label={t('appearances')}>
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-display text-2xl text-heading">
              {t('appearances')}
            </h2>
          </ScrollReveal>
          <ul className="mt-6 space-y-3">
            {Array.from({ length: APPEARANCES_COUNT }).map((_, i) => (
              <ScrollReveal key={i} delay={(i + 1) * 80}>
                <li className="flex items-start gap-3 text-muted">
                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {t(`appearance${i + 1}`)}
                </li>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
