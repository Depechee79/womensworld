'use client'

import { type ReactNode, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface TextRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  stagger?: number
}

/**
 * Reveals text lines with a stagger translateY animation on scroll.
 *
 * Usage — each line must be wrapped in an overflow-hidden container:
 * ```tsx
 * <TextReveal as="h2" className="font-display text-display">
 *   <span className="block overflow-hidden">
 *     <span data-line className="block">Line one</span>
 *   </span>
 *   <span className="block overflow-hidden">
 *     <span data-line className="block">Line two</span>
 *   </span>
 * </TextReveal>
 * ```
 */
export function TextReveal({
  children,
  className,
  delay = 0,
  stagger = 0.08,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return

    const lines = ref.current.querySelectorAll<HTMLElement>('[data-line]')
    if (lines.length === 0) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { yPercent: 120 },
        {
          yPercent: 0,
          duration: 0.7,
          stagger,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [prefersReducedMotion, delay, stagger])

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  )
}
