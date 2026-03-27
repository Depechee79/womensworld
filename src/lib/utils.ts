import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Extracts plain text from a Sanity field that might be a string or an i18n object {es, en, ca}.
 * Needed because seed data may have created fields as objects instead of plain strings.
 */
export function resolveText(value: unknown): string {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const obj = value as Record<string, unknown>
    const first = obj.es ?? obj.en ?? obj.ca ?? Object.values(obj)[0]
    return typeof first === 'string' ? first : ''
  }
  return ''
}

export function getWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '')
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
}
