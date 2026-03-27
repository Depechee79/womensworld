import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { SITE } from '@/lib/constants'
import { resolveText } from '@/lib/utils'

import { sanityFetch } from '@sanity/lib/fetch'
import { PRESS_LIST } from '@sanity/lib/queries'

import type { PressItemData } from '@/types'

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

const FALLBACK_PRESS = ['gezno', 'gx', 'missGlobal'] as const

export default async function PressPage({ params }: PressPageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'press' })

  const pressItems = await sanityFetch<PressItemData[]>({
    query: PRESS_LIST,
    params: { lang: locale },
    tags: ['press'],
  })

  const hasItems = pressItems.length > 0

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
          {hasItems ? (
            pressItems.map((item, i) => {
              const content = (
                <article className="overflow-hidden rounded-sm bg-surface">
                  <div className="relative aspect-[4/3] bg-surface">
                    {item.image ? (
                      <Image
                        src={item.image.url}
                        alt={item.image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 767px) 100vw, 33vw"
                      />
                    ) : null}
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-xl text-heading">
                      {resolveText(item.publication)}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {resolveText(item.title)}
                    </p>
                    {item.description ? (
                      <p className="mt-2 text-sm text-muted">
                        {resolveText(item.description)}
                      </p>
                    ) : null}
                  </div>
                </article>
              )

              return (
                <ScrollReveal key={`${item.publication}-${i}`} delay={i * 120}>
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </ScrollReveal>
              )
            })
          ) : (
            FALLBACK_PRESS.map((key, i) => (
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
            ))
          )}
        </div>
      </section>
    </main>
  )
}
