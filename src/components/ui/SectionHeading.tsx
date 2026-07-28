import { type HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

const SectionHeading = forwardRef<HTMLDivElement, SectionHeadingProps>(
  ({ className, title, subtitle, align = 'center', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'max-w-2xl mb-16',
          align === 'center' && 'mx-auto text-center',
          className
        )}
        {...props}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-lg text-muted leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    )
  }
)

SectionHeading.displayName = 'SectionHeading'

export { SectionHeading, type SectionHeadingProps }
