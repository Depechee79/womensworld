import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { SITE } from '@/lib/constants'

import { sanityFetch } from '@sanity/lib/fetch'
import { LULU_NINA } from '@sanity/lib/queries'

import type { LuluNinaData } from '@/types'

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

const FALLBACK_APPEARANCES_COUNT = 4

function extractPlainText(blocks?: Array<{ _type: string; children: Array<{ text: string }> }>): string {
  if (!blocks || blocks.length === 0) return ''
  return blocks
    .filter((block) => block._type === 'block')
    .map((block) => block.children.map((child) => child.text).join(''))
    .join('\n\n')
}

export default async function LuluNinaPage({ params }: LuluNinaPageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'luluNina' })

  const luluData = await sanityFetch<LuluNinaData | null>({
    query: LULU_NINA,
    params: { lang: locale },
    tags: ['lulu'],
  })

  const hasData = luluData !== null
  const bioText = hasData ? extractPlainText(luluData.bio) : ''
  const photos = hasData ? (luluData.photos ?? []) : []
  const appearances = hasData ? (luluData.appearances ?? []) : []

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

      {/* Photo grid */}
      <section className="px-6 pb-16" aria-label={t('title')}>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3">
          {photos.length > 0 ? (
            photos.slice(0, 6).map((photo, i) => (
              <ScrollReveal key={`photo-${i}`} delay={i * 80}>
                <div
                  className={`relative rounded-sm overflow-hidden ${
                    i === 0
                      ? 'col-span-2 aspect-[4/3] md:col-span-1 md:aspect-square'
                      : 'aspect-square'
                  }`}
                >
                  <Image
                    src={photo.url}
                    alt={photo.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 767px) 50vw, 33vw"
                    placeholder={photo.lqip ? 'blur' : 'empty'}
                    blurDataURL={photo.lqip ?? undefined}
                  />
                </div>
              </ScrollReveal>
            ))
          ) : (
            Array.from({ length: 6 }).map((_, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div
                  className={`rounded-sm bg-surface ${
                    i === 0
                      ? 'col-span-2 aspect-[4/3] md:col-span-1 md:aspect-square'
                      : 'aspect-square'
                  }`}
                />
              </ScrollReveal>
            ))
          )}
        </div>
      </section>

      {/* Bio */}
      <section className="px-6 pb-16" aria-label={t('title')}>
        <ScrollReveal>
          <div className="mx-auto max-w-3xl">
            <p className="text-body-fluid leading-relaxed text-muted">
              {bioText || t('bio')}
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
            {appearances.length > 0 ? (
              appearances.map((appearance, i) => (
                <ScrollReveal key={`appearance-${i}`} delay={(i + 1) * 80}>
                  <li className="flex items-start gap-3 text-muted">
                    <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {appearance.url ? (
                      <a
                        href={appearance.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-primary"
                      >
                        {appearance.title}
                        {appearance.publication ? ` \u2014 ${appearance.publication}` : ''}
                      </a>
                    ) : (
                      <span>
                        {appearance.title}
                        {appearance.publication ? ` \u2014 ${appearance.publication}` : ''}
                      </span>
                    )}
                  </li>
                </ScrollReveal>
              ))
            ) : (
              Array.from({ length: FALLBACK_APPEARANCES_COUNT }).map((_, i) => (
                <ScrollReveal key={i} delay={(i + 1) * 80}>
                  <li className="flex items-start gap-3 text-muted">
                    <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {t(`appearance${i + 1}`)}
                  </li>
                </ScrollReveal>
              ))
            )}
          </ul>
        </div>
      </section>
    </main>
  )
}
