'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'

import { Spinner } from '@/components/atoms/Spinner'

interface CalEmbedProps {
  calUrl?: string
}

export function CalEmbed({ calUrl }: CalEmbedProps) {
  const t = useTranslations('booking')
  const [isLoading, setIsLoading] = useState(true)

  if (!calUrl) {
    return (
      <div className="flex min-h-[500px] items-center justify-center rounded-sm bg-surface">
        <p className="text-muted">{t('calendarPlaceholder')}</p>
      </div>
    )
  }

  return (
    <div className="relative min-h-[600px] w-full overflow-hidden rounded-sm">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface">
          <Spinner />
        </div>
      )}
      <iframe
        src={calUrl}
        title={t('title')}
        className="h-[700px] w-full border-0"
        loading="lazy"
        onLoad={() => setIsLoading(false)}
      />
    </div>
  )
}
