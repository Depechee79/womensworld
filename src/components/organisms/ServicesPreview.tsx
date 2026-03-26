import { getTranslations } from 'next-intl/server'
import { Building2, Camera, Heart, Sparkles } from 'lucide-react'

import { ScrollReveal } from '@/components/atoms/ScrollReveal'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

const SERVICES = [
  {
    key: 'bridal' as const,
    icon: Heart,
    href: '/servicios/novias' as const,
  },
  {
    key: 'photography' as const,
    icon: Camera,
    href: '/servicios/fotografia' as const,
  },
  {
    key: 'hotel' as const,
    icon: Building2,
    href: '/servicios/hoteles' as const,
  },
  {
    key: 'led' as const,
    icon: Sparkles,
    href: '/servicios/led-facial' as const,
  },
] as const

export async function ServicesPreview() {
  const tHome = await getTranslations('home.services')
  const tServices = await getTranslations('services')

  return (
    <section aria-label={tHome('title')} className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <h2 className="font-display text-display tracking-tight text-heading">
              {tHome('title')}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-body-fluid text-muted">
              {tHome('subtitle')}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon

            return (
              <ScrollReveal key={service.key} delay={index * 100}>
                <Link
                  href={service.href}
                  className={cn(
                    'group block overflow-hidden rounded-sm',
                    'transition-transform duration-400 ease-out',
                    'hover:scale-[1.02]'
                  )}
                >
                  <div className="aspect-[3/4] bg-surface flex flex-col items-center justify-center gap-6 p-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-rose/10">
                      <Icon
                        size={32}
                        strokeWidth={1.5}
                        className="text-brand-rose"
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="font-display text-heading tracking-tight text-heading">
                        {tServices(`${service.key}.title`)}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-small text-muted">
                        {tServices(`${service.key}.subtitle`)}
                      </p>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
