'use client'

import { type ReactNode, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface ClipRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
}

const clipMap: Record<NonNullable<ClipRevealProps['direction']>, string> = {
  up: 'inset(100% 0 0 0)',
  down: 'inset(0 0 100% 0)',
  left: 'inset(0 100% 0 0)',
  right: 'inset(0 0 0 100%)',
}

export function ClipReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { clipPath: clipMap[direction], opacity: 0 },
        {
          clipPath: 'inset(0 0 0 0)',
          opacity: 1,
          duration: 1.25,
          delay,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [prefersReducedMotion, delay, direction])

  return (
    <div ref={ref} className={cn('will-change-[clip-path]', className)}>
      {children}
    </div>
  )
}
