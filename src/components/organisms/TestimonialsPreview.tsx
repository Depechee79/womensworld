import { getTranslations } from 'next-intl/server'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'

import type { TestimonialItem } from '@/types'

interface TestimonialsPreviewProps {
  items: TestimonialItem[]
}

export async function TestimonialsPreview({ items }: TestimonialsPreviewProps) {
  const t = await getTranslations('home.testimonials')

  const testimonial = items[0]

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

            <p className="mt-4 font-display text-heading italic tracking-tight text-heading">
              {testimonial ? testimonial.text : t('placeholder')}
            </p>

            <footer className="mt-6 text-small text-muted">
              {testimonial
                ? `\u2014 ${testimonial.name}${testimonial.serviceType ? ` \u00B7 ${testimonial.serviceType}` : ''}`
                : `\u2014 ${t('placeholderAuthor')}`}
            </footer>
          </blockquote>
        </ScrollReveal>
      </div>
    </section>
  )
}
