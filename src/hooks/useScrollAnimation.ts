'use client'

import { useEffect, useRef } from 'react'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface ScrollAnimationOptions {
  /** Animation type */
  type: 'fadeUp' | 'fadeUpStagger' | 'clipRevealUp' | 'parallax' | 'scaleIn'
  /** Animation duration in seconds */
  duration?: number
  /** Delay before animation starts in seconds */
  delay?: number
  /** Stagger between children (only for fadeUpStagger) in seconds */
  stagger?: number
  /** Use scrub mode (only for parallax) */
  scrub?: boolean
  /** ScrollTrigger start position */
  start?: string
  /** Vertical parallax percentage (only for parallax) */
  yPercent?: number
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: ScrollAnimationOptions
): React.RefObject<T | null> {
  const ref = useRef<T | null>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion) return

    let ctx: gsap.Context

    switch (options.type) {
      case 'fadeUp': {
        ctx = gsap.context(() => {
          gsap.from(element, {
            y: 30,
            opacity: 0,
            duration: options.duration ?? 0.8,
            delay: options.delay ?? 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: options.start ?? 'top 85%',
            },
          })
        })
        break
      }

      case 'fadeUpStagger': {
        ctx = gsap.context(() => {
          gsap.from(element.children, {
            y: 30,
            opacity: 0,
            duration: options.duration ?? 0.8,
            delay: options.delay ?? 0,
            stagger: options.stagger ?? 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: options.start ?? 'top 85%',
            },
          })
        })
        break
      }

      case 'clipRevealUp': {
        ctx = gsap.context(() => {
          gsap.from(element, {
            clipPath: 'inset(100% 0 0 0)',
            duration: options.duration ?? 1.2,
            delay: options.delay ?? 0,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: element,
              start: options.start ?? 'top 80%',
            },
          })
        })
        break
      }

      case 'parallax': {
        ctx = gsap.context(() => {
          gsap.to(element, {
            yPercent: options.yPercent ?? -15,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: options.start ?? 'top bottom',
              end: 'bottom top',
              scrub: options.scrub ?? true,
            },
          })
        })
        break
      }

      case 'scaleIn': {
        ctx = gsap.context(() => {
          gsap.from(element, {
            scale: 0.9,
            opacity: 0,
            duration: options.duration ?? 1,
            delay: options.delay ?? 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: options.start ?? 'top 85%',
            },
          })
        })
        break
      }
    }

    return () => {
      ctx.revert()
    }
  }, [
    prefersReducedMotion,
    options.type,
    options.duration,
    options.delay,
    options.stagger,
    options.scrub,
    options.start,
    options.yPercent,
  ])

  return ref
}
