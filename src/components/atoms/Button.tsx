'use client'

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'

import { Slot } from '@radix-ui/react-slot'

import { Spinner } from '@/components/atoms/Spinner'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant */
  variant?: 'primary' | 'secondary' | 'ghost'
  /** Button size */
  size?: 'sm' | 'md' | 'lg'
  /** Show loading spinner and disable interaction */
  loading?: boolean
  /** Render as child element (e.g., Next.js Link) via Radix Slot */
  asChild?: boolean
  /** Button content */
  children: ReactNode
}

const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: [
    'bg-primary text-white',
    'hover:bg-primary-hover hover:-translate-y-px',
    'active:translate-y-0',
    'rounded-full',
  ].join(' '),
  secondary: [
    'border border-subtle text-heading',
    'hover:border-primary hover:text-primary',
    'rounded-full',
  ].join(' '),
  ghost: [
    'text-heading',
    'hover:text-primary',
  ].join(' '),
}

const sizeStyles: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-4 py-2 text-small gap-1.5',
  md: 'px-6 py-2.5 text-body-fluid gap-2',
  lg: 'px-8 py-3 text-body-fluid gap-2.5',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      asChild = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading
    const Component = asChild ? Slot : 'button'

    return (
      <Component
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center',
          'font-body font-medium',
          'transition-all duration-200 ease-out',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
          'disabled:pointer-events-none disabled:opacity-50',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? (
          <>
            <Spinner
              size={size === 'lg' ? 'md' : 'sm'}
              className="shrink-0"
            />
            {children}
          </>
        ) : (
          children
        )}
      </Component>
    )
  }
)

Button.displayName = 'Button'

export { Button }
export type { ButtonProps }
