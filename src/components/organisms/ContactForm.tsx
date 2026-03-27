'use client'

import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button } from '@/components/atoms/Button'
import { Link } from '@/i18n/navigation'

const MIN_MESSAGE_LENGTH = 10

function useContactSchema() {
  const tErrors = useTranslations('errors')

  return z.object({
    name: z.string().min(1, tErrors('required')),
    email: z.string().min(1, tErrors('required')).email(tErrors('invalidEmail')),
    phone: z.string().optional(),
    service: z.string().optional(),
    message: z.string().min(1, tErrors('required')).min(MIN_MESSAGE_LENGTH, tErrors('minLength', { min: MIN_MESSAGE_LENGTH })),
    consent: z.boolean().refine((val) => val === true, { message: tErrors('required') }),
  })
}

type ContactFormValues = z.infer<ReturnType<typeof useContactSchema>>

export function ContactForm() {
  const t = useTranslations('contact.form')
  const schema = useContactSchema()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
      consent: false,
    },
  })

  async function onSubmit(data: ContactFormValues) {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone || undefined,
          service: data.service || undefined,
          message: data.message,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to send')
      }

      toast.success(t('success'))
      reset()
    } catch {
      toast.error(t('error'))
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-heading">
          {t('name')}
        </label>
        <input
          id="contact-name"
          type="text"
          {...register('name')}
          className="w-full rounded-sm border border-subtle bg-white px-4 py-2.5 text-sm text-heading outline-none transition-colors focus:border-primary"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-[#C45B5D]">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-heading">
          {t('email')}
        </label>
        <input
          id="contact-email"
          type="email"
          {...register('email')}
          className="w-full rounded-sm border border-subtle bg-white px-4 py-2.5 text-sm text-heading outline-none transition-colors focus:border-primary"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-[#C45B5D]">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-heading">
          {t('phone')}
        </label>
        <input
          id="contact-phone"
          type="tel"
          {...register('phone')}
          className="w-full rounded-sm border border-subtle bg-white px-4 py-2.5 text-sm text-heading outline-none transition-colors focus:border-primary"
        />
      </div>

      {/* Service select */}
      <div>
        <label htmlFor="contact-service" className="mb-1.5 block text-sm font-medium text-heading">
          {t('service')}
        </label>
        <select
          id="contact-service"
          {...register('service')}
          className="w-full rounded-sm border border-subtle bg-white px-4 py-2.5 text-sm text-heading outline-none transition-colors focus:border-primary"
        >
          <option value="" disabled />
          <option value="bridal">{t('serviceOptions.bridal')}</option>
          <option value="photography">{t('serviceOptions.photography')}</option>
          <option value="hotel">{t('serviceOptions.hotel')}</option>
          <option value="led">{t('serviceOptions.led')}</option>
          <option value="other">{t('serviceOptions.other')}</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-heading">
          {t('message')}
        </label>
        <textarea
          id="contact-message"
          rows={5}
          {...register('message')}
          className="w-full resize-none rounded-sm border border-subtle bg-white px-4 py-2.5 text-sm text-heading outline-none transition-colors focus:border-primary"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#C45B5D]">{errors.message.message}</p>
        )}
      </div>

      {/* Consent checkbox */}
      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            {...register('consent')}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-subtle accent-primary"
          />
          <span>
            {t('consent')}{' '}
            <Link
              href="/legal/privacidad"
              className="font-medium text-primary transition-colors hover:text-primary-hover"
            >
              {t('privacyPolicy')}
            </Link>
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-xs text-[#C45B5D]">{errors.consent.message}</p>
        )}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        loading={isSubmitting}
        disabled={!isValid}
        className="w-full"
      >
        {isSubmitting ? t('sending') : t('submit')}
      </Button>
    </form>
  )
}
