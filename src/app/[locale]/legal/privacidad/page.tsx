import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'

import { SITE } from '@/lib/constants'

interface PrivacyPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.privacy' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/legal/privacidad`,
      languages: {
        es: `${SITE.url}/es/legal/privacidad`,
        en: `${SITE.url}/en/legal/privacy`,
        ca: `${SITE.url}/ca/legal/privacitat`,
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

export default function PrivacyPage() {
  const t = useTranslations('legal.privacy')

  return (
    <main>
      <article className="mx-auto max-w-3xl px-6 pb-24 pt-32 md:pt-40">
        <header className="mb-12">
          <h1 className="font-display text-[length:var(--text-hero)] leading-[1.1] tracking-tight text-heading">
            {t('title')}
          </h1>
          <p className="mt-4 text-sm text-muted">
            {t('subtitle')}
          </p>
        </header>

        <div className="space-y-8 text-body-fluid leading-relaxed text-muted">
          <p>{t('intro')}</p>

          <section>
            <h2 className="mb-3 font-display text-xl text-heading">
              {t('section1Title')}
            </h2>
            <p>{t('section1Text')}</p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl text-heading">
              {t('section2Title')}
            </h2>
            <p>{t('section2Text')}</p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl text-heading">
              {t('section3Title')}
            </h2>
            <p>{t('section3Text')}</p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl text-heading">
              {t('section4Title')}
            </h2>
            <p>{t('section4Text')}</p>
          </section>
        </div>
      </article>
    </main>
  )
}
