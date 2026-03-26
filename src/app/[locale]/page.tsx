import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { SITE } from '@/lib/constants'

interface HomeProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: HomeProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.home' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}`,
      languages: {
        es: `${SITE.url}/es`,
        en: `${SITE.url}/en`,
        ca: `${SITE.url}/ca`,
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

export default function HomePage() {
  const t = useTranslations('home')

  return (
    <section
      className="flex min-h-dvh flex-col items-center justify-center px-6 text-center"
      aria-label={t('hero.title')}
    >
      <h1 className="font-display text-[length:var(--text-hero)] leading-[1.1] tracking-tight text-heading">
        {t('hero.title')}
      </h1>
      <p className="mt-6 max-w-xl text-[length:var(--text-subheading)] text-muted">
        {t('hero.subtitle')}
      </p>
      <div className="mt-10">
        <span className="inline-block rounded-full bg-primary px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover">
          {t('hero.cta')}
        </span>
      </div>
    </section>
  )
}
