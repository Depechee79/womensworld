'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { useTranslations } from 'next-intl'

import { HamburgerIcon } from '@/components/atoms/HamburgerIcon'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { Z_INDEX } from '@/lib/constants'
import type { Locale } from '@/types'

const NAV_LINKS = [
  { key: 'portfolio', href: '/portfolio' },
  { key: 'services', href: '/servicios' },
  { key: 'about', href: '/sobre-mi' },
  { key: 'luluNina', href: '/lulu-nina' },
  { key: 'press', href: '/prensa' },
  { key: 'contact', href: '/contacto' },
] as const

const LOCALES: Locale[] = ['es', 'en', 'ca']

export function Nav() {
  const t = useTranslations('nav')
  const pathname = usePathname()
  const locale = useLocale() as Locale
  const router = useRouter()

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false)
  }, [])

  // Close menu on route change
  useEffect(() => {
    closeMenu()
  }, [pathname, closeMenu])

  // Close menu on Escape key
  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeMenu()
        hamburgerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen, closeMenu])

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  function toggleMenu() {
    setIsMenuOpen((prev) => !prev)
  }

  function isActiveLink(href: string): boolean {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  function handleLocaleSwitch(newLocale: Locale) {
    router.replace(
      // pathname from usePathname is a valid route — safe to pass
      pathname as Parameters<typeof router.replace>[0],
      { locale: newLocale }
    )
    closeMenu()
  }

  return (
    <>
      {/* Fixed nav bar */}
      <nav
        aria-label={t('portfolio') ? 'Main navigation' : 'Navigation'}
        className="fixed top-0 left-0 w-full mix-blend-difference"
        style={{ zIndex: Z_INDEX.nav }}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-8 lg:px-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-lg tracking-tight text-white"
          >
            Womensworld
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={cn(
                  'font-body text-sm tracking-wide text-white transition-opacity duration-200 hover:opacity-80',
                  isActiveLink(link.href) && 'font-semibold'
                )}
              >
                {t(link.key)}
              </Link>
            ))}

            {/* CTA Reservar - isolated from mix-blend-mode */}
            <Link
              href="/reservas"
              className="isolate rounded-full bg-primary px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-primary-hover"
            >
              {t('booking')}
            </Link>

            {/* Language switcher */}
            <div className="flex items-center gap-1 text-sm text-white">
              {LOCALES.map((loc, index) => (
                <span key={loc} className="flex items-center">
                  {index > 0 && (
                    <span className="mx-1 opacity-50" aria-hidden="true">|</span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleLocaleSwitch(loc)}
                    className={cn(
                      'uppercase transition-opacity duration-200 hover:opacity-80',
                      locale === loc ? 'font-bold' : 'font-normal'
                    )}
                    aria-label={`Switch to ${loc.toUpperCase()}`}
                    aria-current={locale === loc ? 'true' : undefined}
                  >
                    {loc}
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Mobile: CTA + Hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Mobile CTA Reservar */}
            <Link
              href="/reservas"
              className="isolate rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-primary-hover"
            >
              {t('booking')}
            </Link>

            {/* Hamburger button */}
            <button
              ref={hamburgerRef}
              type="button"
              onClick={toggleMenu}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center text-white"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <HamburgerIcon isOpen={isMenuOpen} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile fullscreen menu overlay */}
      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          'fixed inset-0 flex flex-col items-center justify-center bg-inverse transition-all duration-[400ms] ease-in-out lg:hidden',
          isMenuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        )}
        style={{ zIndex: Z_INDEX.nav - 1 }}
      >
        <ul className="flex flex-col items-center gap-6">
          {NAV_LINKS.map((link, index) => (
            <li
              key={link.key}
              className={cn(
                'transition-all duration-500 ease-out',
                isMenuOpen
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0'
              )}
              style={{
                transitionDelay: isMenuOpen ? `${150 + index * 80}ms` : '0ms',
              }}
            >
              <Link
                href={link.href}
                className={cn(
                  'font-display text-display tracking-tight text-brand-cream transition-opacity duration-200 hover:opacity-70',
                  isActiveLink(link.href) && 'font-semibold'
                )}
                onClick={closeMenu}
              >
                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile CTA in overlay */}
        <Link
          href="/reservas"
          className={cn(
            'isolate mt-10 rounded-full bg-primary px-8 py-3 text-base font-medium text-white transition-all duration-500 ease-out hover:bg-primary-hover',
            isMenuOpen
              ? 'translate-y-0 opacity-100'
              : 'translate-y-4 opacity-0'
          )}
          style={{
            transitionDelay: isMenuOpen
              ? `${150 + NAV_LINKS.length * 80}ms`
              : '0ms',
          }}
          onClick={closeMenu}
        >
          {t('booking')}
        </Link>

        {/* Mobile language switcher */}
        <div
          className={cn(
            'mt-8 flex items-center gap-1 text-sm text-brand-cream transition-all duration-500 ease-out',
            isMenuOpen
              ? 'translate-y-0 opacity-100'
              : 'translate-y-4 opacity-0'
          )}
          style={{
            transitionDelay: isMenuOpen
              ? `${150 + (NAV_LINKS.length + 1) * 80}ms`
              : '0ms',
          }}
        >
          {LOCALES.map((loc, index) => (
            <span key={loc} className="flex items-center">
              {index > 0 && (
                <span className="mx-1 opacity-50" aria-hidden="true">|</span>
              )}
              <button
                type="button"
                onClick={() => handleLocaleSwitch(loc)}
                className={cn(
                  'uppercase transition-opacity duration-200 hover:opacity-70',
                  locale === loc ? 'font-bold' : 'font-normal'
                )}
                aria-label={`Switch to ${loc.toUpperCase()}`}
                aria-current={locale === loc ? 'true' : undefined}
              >
                {loc}
              </button>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
