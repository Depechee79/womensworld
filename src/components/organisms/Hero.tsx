'use client'

import { useEffect, useRef } from 'react'

import { gsap } from 'gsap'
import { useTranslations } from 'next-intl'

import { Button } from '@/components/atoms/Button'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Link } from '@/i18n/navigation'

export function Hero() {
  const t = useTranslations('home')
  const prefersReducedMotion = useReducedMotion()

  const titleRef = useRef<HTMLHeadingElement | null>(null)
  const subtitleRef = useRef<HTMLParagraphElement | null>(null)
  const ctaRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (prefersReducedMotion) return

    const titleElement = titleRef.current
    const subtitleElement = subtitleRef.current
    const ctaElement = ctaRef.current

    if (!titleElement || !subtitleElement || !ctaElement) return

    // Get word spans inside the title
    const words = titleElement.querySelectorAll<HTMLSpanElement>('[data-word]')

    const ctx = gsap.context(() => {
      // Title: word-by-word stagger fadeUp (cinematic GSP-style)
      const wordCount = words.length
      const titleDuration = 0.3 + wordCount * 0.08 + 1 // delay + stagger + duration
      gsap.from(words, {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.3,
      })

      // Subtitle: simple fadeUp after title completes
      gsap.from(subtitleElement, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: titleDuration + 0.3,
      })

      // CTA: fadeUp after subtitle
      gsap.from(ctaElement, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: titleDuration + 0.6,
      })
    })

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  const title = t('hero.title')
  const titleWords = title.split(' ')

  return (
    <section
      className="relative flex min-h-dvh flex-col items-center justify-center bg-gradient-to-b from-brand-charcoal via-brand-charcoal/90 to-brand-charcoal/70 px-6 pb-32 pt-20 text-center lg:px-16"
      aria-label={title}
    >
      {/* Title */}
      <h1
        ref={titleRef}
        className="max-w-4xl font-display text-[length:var(--text-hero)] leading-[1.1] tracking-tight text-white"
      >
        {titleWords.map((word, index) => (
          <span
            key={index}
            data-word
            className="inline-block"
            style={
              index < titleWords.length - 1
                ? { marginRight: '0.3em' }
                : undefined
            }
          >
            {word}
          </span>
        ))}
      </h1>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="mt-10 max-w-xl text-[length:var(--text-subheading)] text-white/80"
      >
        {t('hero.subtitle')}
      </p>

      {/* CTA */}
      <div ref={ctaRef} className="mt-14">
        <Button variant="primary" size="lg" asChild>
          <Link href="/reservas">{t('hero.cta')}</Link>
        </Button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 max-[500px]:hidden">
        <span className="text-[length:var(--text-micro)] font-medium uppercase tracking-widest text-white/50">
          {t('hero.scroll')}
        </span>
        <span className="scroll-indicator-line block h-8 w-px bg-white/30" />
      </div>

      <style jsx>{`
        .scroll-indicator-line {
          animation: scroll-pulse 2s ease-in-out infinite;
        }

        @keyframes scroll-pulse {
          0%,
          100% {
            opacity: 0.3;
            transform: scaleY(1);
          }
          50% {
            opacity: 0.8;
            transform: scaleY(1.3);
            transform-origin: top;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .scroll-indicator-line {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
