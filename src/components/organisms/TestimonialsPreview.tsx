import { getTranslations } from 'next-intl/server'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'

export async function TestimonialsPreview() {
  const t = await getTranslations('home.testimonials')

  return (
    <section aria-label={t('title')} className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <ScrollReveal>
          <h2 className="mb-16 text-center font-display text-display tracking-tight text-heading">
            {t('title')}
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <blockquote className="mx-auto max-w-2xl text-center">
            {/* Decorative quote mark */}
            <span
              aria-hidden="true"
              className="block font-display text-6xl leading-none text-brand-rose/20"
            >
              {'\u201C'}
            </span>

            {/* Quote text — placeholder until Sanity content is available */}
            <p className="mt-4 font-display text-heading italic tracking-tight text-heading">
              Una experiencia incre\u00edble. Johana tiene un talento \u00fanico
              para realzar la belleza natural.
            </p>

            {/* Author — placeholder */}
            <footer className="mt-6 text-small text-muted">
              {'\u2014 Cliente satisfecha'}
            </footer>
          </blockquote>
        </ScrollReveal>
      </div>
    </section>
  )
}
