import { cn } from '@/lib/utils'

interface HamburgerIconProps {
  isOpen: boolean
  className?: string
}

export function HamburgerIcon({ isOpen, className }: HamburgerIconProps) {
  return (
    <span
      className={cn('relative flex h-5 w-6 flex-col justify-center', className)}
      aria-hidden="true"
    >
      {/* Top line */}
      <span
        className={cn(
          'absolute left-0 h-[2px] w-6 bg-current transition-transform duration-300 ease-out',
          isOpen ? 'translate-y-0 rotate-45' : '-translate-y-[5px]'
        )}
      />
      {/* Bottom line */}
      <span
        className={cn(
          'absolute left-0 h-[2px] w-6 bg-current transition-transform duration-300 ease-out',
          isOpen ? 'translate-y-0 -rotate-45' : 'translate-y-[5px]'
        )}
      />
    </span>
  )
}
