import { useRef, type ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

/** One easing language for the whole site. */
export const EASE = [0.22, 1, 0.36, 1] as const
export const DURATION = { fast: 0.35, base: 0.6, slow: 0.9 } as const

/**
 * Scroll-linked parallax. Only transform is animated, and the surrounding
 * section should not hold the fixed guide UI (a transformed ancestor changes
 * what `position: fixed` is relative to).
 */
export function Parallax({
  children,
  speed = 40,
  className,
}: {
  children: ReactNode
  speed?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const raw = useTransform(scrollYProgress, [0, 1], [speed, -speed])
  const y = useSpring(raw, { stiffness: 120, damping: 24, mass: 0.4 })

  return (
    <motion.div ref={ref} style={reduced ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  )
}

/** Masked line reveal: the content slides up from behind a clipping edge. */
export function MaskReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  return (
    <span className={`block overflow-hidden ${className ?? ''}`}>
      <motion.span
        className="block"
        initial={reduced ? false : { y: '110%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: DURATION.slow, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * Pointer-driven 3D tilt for cards. Motion values keep the interaction off
 * React's render path entirely.
 */
export function TiltCard({
  children,
  className,
  max = 7,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22 })
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22 })

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * max * 2)
    rotateX.set(-((event.clientY - rect.top) / rect.height - 0.5) * max * 2)
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div className="[perspective:900px]">
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={reduced ? undefined : { rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  )
}
