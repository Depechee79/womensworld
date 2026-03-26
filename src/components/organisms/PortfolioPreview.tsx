import { getTranslations } from 'next-intl/server'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export async function PortfolioPreview() {
  const t = await getTranslations('home.portfolio')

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
          {/* Large image — spans 2 rows on desktop */}
          <ScrollReveal className="lg:col-span-7 lg:row-span-2">
            <div
              className={cn(
                'aspect-[3/4] w-full overflow-hidden',
                'bg-gradient-to-br from-brand-ivory to-brand-sand'
              )}
              role="img"
              aria-label={t('title')}
            />
          </ScrollReveal>

          {/* Top-right smaller image */}
          <ScrollReveal className="lg:col-span-5" delay={100}>
            <div
              className={cn(
                'aspect-[4/3] w-full overflow-hidden',
                'bg-gradient-to-tr from-brand-ivory via-brand-sand/60 to-brand-ivory'
              )}
              role="img"
              aria-label={t('title')}
            />
          </ScrollReveal>

          {/* Bottom-right smaller image */}
          <ScrollReveal className="lg:col-span-5" delay={200}>
            <div
              className={cn(
                'aspect-square w-full overflow-hidden',
                'bg-gradient-to-bl from-brand-sand/80 to-brand-ivory'
              )}
              role="img"
              aria-label={t('title')}
            />
          </ScrollReveal>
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
