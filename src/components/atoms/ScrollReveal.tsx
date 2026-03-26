'use client'

import { type ReactNode } from 'react'

import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

interface ScrollRevealProps {
  /** Content to reveal on scroll */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
  /** Delay before animation starts (ms) */
  delay?: number
  /** Direction the element animates from */
  direction?: 'up' | 'down' | 'left' | 'right'
}

const translationMap: Record<NonNullable<ScrollRevealProps['direction']>, string> = {
  up: 'translate-y-5',
  down: '-translate-y-5',
  left: 'translate-x-5',
  right: '-translate-x-5',
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
}: ScrollRevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.1,
    once: true,
  })
  const prefersReducedMotion = useReducedMotion()

  // When reduced motion is preferred, render without animation
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <div
      ref={ref}
      className={cn(
        'transition-[opacity,transform] duration-700 ease-out',
        inView
          ? 'translate-x-0 translate-y-0 opacity-100'
          : cn('opacity-0', translationMap[direction]),
        className
      )}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
