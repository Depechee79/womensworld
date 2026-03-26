import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Nav } from '@/components/molecules/Nav'
import { Footer } from '@/components/molecules/Footer'
import { CookieBanner } from '@/components/molecules/CookieBanner'
import { WhatsAppCTA } from '@/components/molecules/WhatsAppCTA'
import { LenisProvider } from '@/components/providers/LenisProvider'
import { CookieConsentProvider } from '@/components/providers/CookieConsentProvider'
import { AnalyticsProvider } from '@/components/providers/AnalyticsProvider'
import type { Locale } from '@/types'

interface LocaleLayoutProps {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params

  if (!routing.locales.includes(locale as Locale)) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      <CookieConsentProvider>
        <LenisProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
          >
            Saltar al contenido principal
          </a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppCTA />
          <CookieBanner />
          <AnalyticsProvider />
        </LenisProvider>
      </CookieConsentProvider>
    </NextIntlClientProvider>
  )
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}
