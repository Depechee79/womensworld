import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

import type { PortfolioItem } from '@/types'

interface PortfolioPreviewProps {
  items: PortfolioItem[]
}

const GRID_CONFIG = [
  { className: 'lg:col-span-7 lg:row-span-2', aspect: 'aspect-[3/4]', delay: 0, sizes: '(max-width: 1023px) 100vw, 58vw' },
  { className: 'lg:col-span-5', aspect: 'aspect-[4/3]', delay: 100, sizes: '(max-width: 1023px) 100vw, 42vw' },
  { className: 'lg:col-span-5', aspect: 'aspect-square', delay: 200, sizes: '(max-width: 1023px) 100vw, 42vw' },
] as const

export async function PortfolioPreview({ items }: PortfolioPreviewProps) {
  const t = await getTranslations('home.portfolio')

  const hasItems = items.length > 0

  return (
    <section aria-label={t('title')} className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <ScrollReveal>
          <h2 className="mb-16 font-display text-display tracking-tight text-heading">
            {t('title')}
          </h2>
        </ScrollReveal>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-2 lg:gap-6">
          {GRID_CONFIG.map((cell, i) => {
            const item = hasItems ? items[i] : undefined
            const firstImage = item?.images?.[0]

            return (
              <ScrollReveal key={i} className={cell.className} delay={cell.delay}>
                <div
                  className={cn(
                    cell.aspect,
                    'relative w-full overflow-hidden',
                    !firstImage && 'bg-gradient-to-br from-brand-ivory to-brand-sand'
                  )}
                >
                  {firstImage ? (
                    <Image
                      src={firstImage.url}
                      alt={firstImage.alt}
                      fill
                      className="object-cover"
                      sizes={cell.sizes}
                      placeholder={firstImage.lqip ? 'blur' : 'empty'}
                      blurDataURL={firstImage.lqip ?? undefined}
                      priority={i === 0}
                    />
                  ) : (
                    <span role="img" aria-label={t('title')} className="block h-full w-full" />
                  )}
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        {/* View all link */}
        <ScrollReveal>
          <div className="mt-12 text-center lg:text-right">
            <Link
              href="/portfolio"
              className={cn(
                'inline-block text-small font-medium text-heading',
                'bg-[linear-gradient(currentColor,currentColor)]',
                'bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat',
                'transition-[background-size] duration-350 ease-out',
                'hover:bg-[length:100%_1px]'
              )}
            >
              {t('viewAll')}
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
