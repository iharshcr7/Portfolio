import { type HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'gradient'
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'glass', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border border-border/50 overflow-hidden transition-all duration-300',
          variant === 'glass' && 'bg-surface/50 backdrop-blur-xl',
          variant === 'default' && 'bg-surface',
          variant === 'gradient' && 'bg-gradient-to-br from-surface via-surface to-surface/50',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export { Card, type CardProps }
