import { type HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: 'div' | 'section' | 'article'
}

const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, as: Component = 'section', children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn('container-max section-padding', className)}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Container.displayName = 'Container'

export { Container, type ContainerProps }
