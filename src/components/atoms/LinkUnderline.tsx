import { type ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface LinkUnderlineProps {
  href: string
  children: ReactNode
  className?: string
  external?: boolean
}

export function LinkUnderline({
  href,
  children,
  className,
  external = false,
}: LinkUnderlineProps) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex items-center gap-2',
        'bg-[linear-gradient(currentColor,currentColor)]',
        'bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat',
        'transition-[background-size] duration-350 ease-out',
        'hover:bg-[length:100%_1px]',
        className
      )}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
