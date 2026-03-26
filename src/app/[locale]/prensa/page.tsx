import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { SITE } from '@/lib/constants'

interface PressPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PressPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.press' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/prensa`,
      languages: {
        es: `${SITE.url}/es/prensa`,
        en: `${SITE.url}/en/press`,
        ca: `${SITE.url}/ca/premsa`,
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

const PRESS_ITEMS = ['gezno', 'gx', 'missGlobal'] as const

export default function PressPage() {
  const t = useTranslations('press')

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

      {/* Press items grid */}
      <section className="px-6 pb-24" aria-label={t('title')}>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
          {PRESS_ITEMS.map((key, i) => (
            <ScrollReveal key={key} delay={i * 120}>
              <article className="overflow-hidden rounded-sm bg-surface">
                <div className="aspect-[4/3] bg-surface" />
                <div className="p-6">
                  <h2 className="font-display text-xl text-heading">
                    {t(`${key}.name`)}
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    {t(`${key}.description`)}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  )
}
