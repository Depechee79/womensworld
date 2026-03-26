import { getTranslations } from 'next-intl/server'

import { Button } from '@/components/atoms/Button'
import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { Link } from '@/i18n/navigation'

export async function CTASection() {
  const t = await getTranslations('home.cta')

  return (
    <section aria-label={t('title')} className="bg-inverse py-24 lg:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-8">
        <ScrollReveal>
          <h2 className="font-display text-display tracking-tight text-brand-cream">
            {t('title')}
          </h2>
          <p className="mt-4 text-body-fluid text-brand-stone">
            {t('subtitle')}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="/reservas">{t('booking')}</Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="border-brand-cream/30 text-brand-cream hover:border-brand-cream hover:text-brand-cream"
            >
              <Link href="/contacto">{t('contact')}</Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
