import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { SITE } from '@/lib/constants'

interface BookingPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: BookingPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.booking' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/reservas`,
      languages: {
        es: `${SITE.url}/es/reservas`,
        en: `${SITE.url}/en/booking`,
        ca: `${SITE.url}/ca/reserves`,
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

export default function BookingPage() {
  const t = useTranslations('booking')
  const tContact = useTranslations('contact')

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

      {/* Cal.com embed placeholder */}
      <section className="px-6 pb-12" aria-label={t('title')}>
        <ScrollReveal delay={200}>
          <div className="mx-auto flex min-h-[500px] max-w-4xl items-center justify-center rounded-sm bg-surface">
            <p className="text-muted">
              {t('calendarPlaceholder')}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* WhatsApp alternative */}
      <section className="px-6 pb-24 text-center">
        <ScrollReveal delay={300}>
          <p className="mx-auto max-w-lg text-sm text-muted">
            {t('whatsappAlternative')}
            {' '}
            <a
              href={`https://wa.me/${SITE.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(tContact('whatsappMessage'))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary transition-colors hover:text-primary-hover"
            >
              WhatsApp
            </a>
          </p>
        </ScrollReveal>
      </section>
    </main>
  )
}
