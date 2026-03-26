'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'

interface CookieConsent {
  necessary: true
  analytics: boolean
}

interface CookieConsentContextValue {
  consent: CookieConsent | null
  acceptAll: () => void
  acceptNecessary: () => void
  updateConsent: (consent: CookieConsent) => void
  hasResponded: boolean
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null)

const STORAGE_KEY = 'ww-cookie-consent'

interface CookieConsentProviderProps {
  children: ReactNode
}

export function CookieConsentProvider({ children }: CookieConsentProviderProps) {
  const [consent, setConsent] = useState<CookieConsent | null>(null)
  const [hasResponded, setHasResponded] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setConsent(JSON.parse(stored) as CookieConsent)
        setHasResponded(true)
      } else {
        setHasResponded(false)
      }
    } catch {
      setHasResponded(false)
    }
  }, [])

  const saveConsent = useCallback((newConsent: CookieConsent) => {
    setConsent(newConsent)
    setHasResponded(true)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newConsent))
    } catch {
      // localStorage unavailable
    }
  }, [])

  const acceptAll = useCallback(() => {
    saveConsent({ necessary: true, analytics: true })
  }, [saveConsent])

  const acceptNecessary = useCallback(() => {
    saveConsent({ necessary: true, analytics: false })
  }, [saveConsent])

  return (
    <CookieConsentContext.Provider
      value={{ consent, acceptAll, acceptNecessary, updateConsent: saveConsent, hasResponded }}
    >
      {children}
    </CookieConsentContext.Provider>
  )
}

export function useCookieConsent(): CookieConsentContextValue {
  const context = useContext(CookieConsentContext)
  if (!context) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider')
  }
  return context
}
