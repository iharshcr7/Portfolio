import { useInView } from 'framer-motion'
import { useRef, type ComponentType, type PropsWithChildren } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from './variants'

export function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px', amount: threshold })
  return { ref, isInView }
}

interface ScrollRevealProps extends PropsWithChildren {
  className?: string
  threshold?: number
}

export function ScrollReveal({ children, className, threshold = 0.1 }: ScrollRevealProps) {
  const { ref, isInView } = useScrollReveal(threshold)

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerReveal({ children, className }: ScrollRevealProps) {
  const { ref, isInView } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function withScrollReveal<P extends object>(Component: ComponentType<P>, threshold = 0.1) {
  return function WrappedComponent(props: P) {
    const { ref, isInView } = useScrollReveal(threshold)
    return (
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={fadeInUp}
      >
        <Component {...props} />
      </motion.div>
    )
  }
}
