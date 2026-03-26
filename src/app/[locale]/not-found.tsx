import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('errors')

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-[length:var(--text-display)] text-heading">404</h1>
      <p className="mt-4 text-[length:var(--text-body-fluid)] text-muted">
        {t('notFoundDescription')}
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
      >
        {t('notFound')}
      </Link>
    </section>
  )
}
