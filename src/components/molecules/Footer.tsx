import { getTranslations } from 'next-intl/server'

import { LinkUnderline } from '@/components/atoms/LinkUnderline'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { SITE } from '@/lib/constants'

const PHONE_FORMATTED = '+34 644 147 783'

const NAV_LINKS = [
  { href: '/portfolio' as const, labelKey: 'portfolio' as const },
  { href: '/servicios' as const, labelKey: 'services' as const },
  { href: '/sobre-mi' as const, labelKey: 'about' as const },
  { href: '/lulu-nina' as const, labelKey: 'luluNina' as const },
  { href: '/prensa' as const, labelKey: 'press' as const },
  { href: '/contacto' as const, labelKey: 'contact' as const },
] as const

const LEGAL_LINKS = [
  { href: '/legal/privacidad' as const, labelKey: 'privacy' as const },
  { href: '/legal/cookies' as const, labelKey: 'cookies' as const },
  { href: '/legal/aviso-legal' as const, labelKey: 'legal' as const },
] as const

const internalLinkStyles = cn(
  'text-sm font-body',
  'bg-[linear-gradient(currentColor,currentColor)]',
  'bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat',
  'transition-[background-size] duration-350 ease-out',
  'hover:bg-[length:100%_1px]'
)

export async function Footer() {
  const tNav = await getTranslations('nav')
  const tFooter = await getTranslations('footer')

  const currentYear = new Date().getFullYear()

  return (
    <footer
      className={cn(
        'bg-inverse text-brand-cream',
        'w-full',
        'py-16 lg:py-24'
      )}
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16 xl:px-20">
        {/* Main grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Brand */}
          <div>
            <span className="font-display text-2xl tracking-tight text-brand-cream">
              Womensworld
            </span>
            <p className="mt-3 text-sm text-brand-stone/80">
              {SITE.owner} &middot; {SITE.city}
            </p>
          </div>

          {/* Column 2: Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map(({ href, labelKey }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(internalLinkStyles, 'text-brand-cream/90')}
                  >
                    {tNav(labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Contact */}
          <div>
            <ul className="flex flex-col gap-3">
              <li>
                <LinkUnderline
                  href={`tel:${SITE.phone}`}
                  className="text-sm text-brand-cream/90"
                >
                  {PHONE_FORMATTED}
                </LinkUnderline>
              </li>
              <li>
                <LinkUnderline
                  href={`mailto:${SITE.email}`}
                  className="text-sm text-brand-cream/90"
                >
                  {SITE.email}
                </LinkUnderline>
              </li>
              <li>
                <LinkUnderline
                  href={SITE.instagram}
                  external
                  className="text-sm text-brand-cream/90"
                >
                  {SITE.instagramHandle}
                </LinkUnderline>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div>
            <ul className="flex flex-col gap-3">
              {LEGAL_LINKS.map(({ href, labelKey }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(internalLinkStyles, 'text-brand-cream/90')}
                  >
                    {tFooter(labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className={cn(
            'mt-16 border-t border-brand-stone/20',
            'flex flex-col items-center justify-between gap-4 pt-8',
            'sm:flex-row'
          )}
        >
          <p className="text-sm text-brand-stone/70">
            {tFooter('copyright', { year: currentYear })}
          </p>
          <p className="text-sm text-brand-stone/70">{SITE.city}</p>
        </div>
      </div>
    </footer>
  )
}
