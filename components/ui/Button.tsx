import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'ghost-light'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center font-sans tracking-wide rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

    const variants = {
      primary:
        'bg-terracotta text-cream hover:bg-terracotta/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0',
      ghost:
        'border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream',
      'ghost-light':
        'border border-cream/60 text-cream hover:bg-cream hover:text-charcoal',
    }

    const sizes = {
      sm: 'text-xs px-4 py-2',
      md: 'text-sm px-6 py-3',
      lg: 'text-base px-8 py-4',
    }

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'ghost' | 'ghost-light'
  size?: 'sm' | 'md' | 'lg'
}

export function LinkButton({ className, variant = 'primary', size = 'md', children, ...props }: LinkButtonProps) {
  const base =
    'inline-flex items-center justify-center font-sans tracking-wide rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2'

  const variants = {
    primary:
      'bg-terracotta text-cream hover:bg-terracotta/90 hover:shadow-lg hover:-translate-y-0.5',
    ghost:
      'border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream',
    'ghost-light':
      'border border-cream/60 text-cream hover:bg-cream hover:text-charcoal',
  }

  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-6 py-3',
    lg: 'text-base px-8 py-4',
  }

  return (
    <a className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </a>
  )
}
