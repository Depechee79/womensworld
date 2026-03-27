import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { ContactForm } from '@/components/organisms/ContactForm'
import { JsonLd } from '@/components/atoms/JsonLd'
import { SITE } from '@/lib/constants'
import { getWhatsAppUrl } from '@/lib/utils'

interface ContactPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta.contact' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${SITE.url}/${locale}/contacto`,
      languages: {
        es: `${SITE.url}/es/contacto`,
        en: `${SITE.url}/en/contact`,
        ca: `${SITE.url}/ca/contacte`,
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

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contact' })

  const whatsAppUrl = getWhatsAppUrl(SITE.phone, t('whatsappMessage'))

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

      {/* Two columns: form + info */}
      <section className="px-6 pb-24" aria-label={t('title')}>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-2">
          {/* Form */}
          <ScrollReveal>
            <ContactForm />
          </ScrollReveal>

          {/* Contact info */}
          <ScrollReveal delay={200}>
            <div className="flex flex-col gap-8">
              <h2 className="font-display text-xl text-heading">
                {t('info.title')}
              </h2>

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-heading">{t('info.phone')}</p>
                  <a
                    href={`tel:${SITE.phone}`}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {SITE.phone}
                  </a>
                </div>

                <div>
                  <p className="text-sm font-medium text-heading">{t('info.email')}</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {SITE.email}
                  </a>
                </div>

                <div>
                  <p className="text-sm font-medium text-heading">{t('info.instagram')}</p>
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {SITE.instagramHandle}
                  </a>
                </div>

                <div>
                  <p className="text-sm font-medium text-heading">{t('info.location')}</p>
                  <p className="text-sm text-muted">{t('info.locationValue')}</p>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                {t('whatsapp')}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'Womensworld',
        telephone: '+34644147783',
        email: 'Elpoderfemenino29@gmail.com',
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+34644147783',
          contactType: 'customer service',
          availableLanguage: ['Spanish', 'English', 'Catalan'],
        },
      }} />
    </main>
  )
}
