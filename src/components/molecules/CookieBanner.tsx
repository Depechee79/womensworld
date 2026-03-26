'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import { useCookieConsent } from '@/components/providers/CookieConsentProvider'
import { cn } from '@/lib/utils'
import { Z_INDEX } from '@/lib/constants'

export function CookieBanner() {
  const t = useTranslations('cookie')
  const { hasResponded, acceptAll, acceptNecessary } = useCookieConsent()
  const [visible, setVisible] = useState(false)
  const [animatingOut, setAnimatingOut] = useState(false)

  useEffect(() => {
    if (!hasResponded) {
      const timer = setTimeout(() => setVisible(true), 100)
      return () => clearTimeout(timer)
    }
  }, [hasResponded])

  function handleAcceptAll() {
    setAnimatingOut(true)
    setTimeout(() => {
      acceptAll()
      setVisible(false)
      setAnimatingOut(false)
    }, 200)
  }

  function handleAcceptNecessary() {
    setAnimatingOut(true)
    setTimeout(() => {
      acceptNecessary()
      setVisible(false)
      setAnimatingOut(false)
    }, 200)
  }

  if (hasResponded || !visible) {
    return null
  }

  return (
    <div
      role="dialog"
      aria-label={t('title')}
      className={cn(
        'fixed bottom-0 left-0 right-0 bg-surface shadow-lg',
        'transition-transform duration-300 ease-out',
        animatingOut
          ? 'translate-y-full duration-200'
          : 'translate-y-0'
      )}
      style={{ zIndex: Z_INDEX.overlay }}
    >
      <div className="mx-auto max-w-4xl px-6 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-small text-primary">
              {t('description')}
            </p>
            <Link
              href="/legal/cookies"
              className="text-micro text-accent underline underline-offset-2 hover:text-rose-dark transition-colors duration-150"
            >
              {t('title')}
            </Link>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={handleAcceptNecessary}
              className={cn(
                'rounded-full border border-subtle px-4 py-2',
                'text-small font-medium text-primary',
                'hover:bg-highlight transition-colors duration-150',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose'
              )}
            >
              {t('onlyNecessary')}
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className={cn(
                'rounded-full bg-primary px-4 py-2',
                'text-small font-medium text-inverse',
                'hover:bg-rose-dark transition-colors duration-150',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose'
              )}
            >
              {t('acceptAll')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
