import { getTranslations } from 'next-intl/server'

import { ClipReveal } from '@/components/atoms/ClipReveal'
import { resolveText } from '@/lib/utils'

import type { TestimonialItem } from '@/types'

interface TestimonialsPreviewProps {
  items: TestimonialItem[]
}

export async function TestimonialsPreview({ items }: TestimonialsPreviewProps) {
  const t = await getTranslations('home.testimonials')

  const testimonial = items[0]

  return (
    <section aria-label={t('title')} className="py-32 lg:py-48">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <ClipReveal>
          <h2 className="mb-16 text-center font-display text-display tracking-tight text-heading">
            {t('title')}
          </h2>
        </ClipReveal>

        <ClipReveal delay={0.15}>
          <blockquote className="mx-auto max-w-2xl text-center">
            {/* Decorative quote mark */}
            <span
              aria-hidden="true"
              className="block font-display text-8xl leading-none text-brand-rose/20 lg:text-9xl"
            >
              {'\u201C'}
            </span>

            <p className="mt-4 font-display text-heading italic tracking-tight text-heading lg:text-2xl">
              {testimonial ? resolveText(testimonial.text) : t('placeholder')}
            </p>

            <footer className="mt-8 text-small text-muted">
              {testimonial
                ? `\u2014 ${resolveText(testimonial.name)}${testimonial.serviceType ? ` \u00B7 ${testimonial.serviceType}` : ''}`
                : `\u2014 ${t('placeholderAuthor')}`}
            </footer>
          </blockquote>
        </ClipReveal>
      </div>
    </section>
  )
}
