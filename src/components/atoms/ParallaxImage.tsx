'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface ParallaxImageProps {
  src: string
  alt: string
  sizes: string
  priority?: boolean
  blurDataURL?: string
  /** Tailwind aspect class, e.g. 'aspect-[3/4]' */
  aspectRatio?: string
  /** Parallax intensity 0–1, default 0.15 */
  intensity?: number
  className?: string
}

export function ParallaxImage({
  src,
  alt,
  sizes,
  priority = false,
  blurDataURL,
  aspectRatio = 'aspect-[3/4]',
  intensity = 0.15,
  className,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current || !imageRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: -(intensity * 100),
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    })

    return () => ctx.revert()
  }, [prefersReducedMotion, intensity])

  return (
    <div
      ref={containerRef}
      className={cn('relative overflow-clip', aspectRatio, className)}
    >
      <div
        ref={imageRef}
        className="absolute inset-0 will-change-transform"
        style={{ height: '111%', top: '-5.5%' }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          {...(blurDataURL ? { placeholder: 'blur', blurDataURL } : {})}
        />
      </div>
    </div>
  )
}
