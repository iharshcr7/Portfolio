import { lazy, Suspense, useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, Download, ExternalLink } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { staggerContainer, staggerItem } from '@/animations/variants'
import { personalInfo } from '@/data/personal'
import { siteConfig } from '@/data/siteConfig'
import { SceneFallback } from '@/components/three/SceneFallback'
import { SpeechBubble } from '@/components/three/avatar/SpeechBubble'
import { VoiceGuide } from '@/components/three/avatar/VoiceGuide'
import { presentProjects, requestGreeting } from '@/components/three/avatar/avatarScript'

const HeroScene = lazy(() => import('@/components/three/HeroScene'))

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const avatarY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 110]), {
    stiffness: 120,
    damping: 26,
  })
  const avatarScale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const avatarOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45])

  // The avatar presents the projects once the section is actually explored.
  useEffect(() => {
    const section = document.getElementById('projects')
    if (!section) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          presentProjects()
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -40% 0px', threshold: 0 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 -right-32 w-[420px] h-[420px] bg-secondary/10 rounded-full blur-[120px]" />
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-6 items-center">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={staggerItem} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/70 border border-border text-sm text-primary font-medium">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              {personalInfo.availability}
            </span>
          </motion.div>

          <motion.div variants={staggerItem} className="flex flex-wrap items-end gap-4 sm:gap-5">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold tracking-tight leading-[1.05]">
              Harsh <span className="gradient-text">Chauhan</span>
            </h1>
          </motion.div>

          <motion.p variants={staggerItem} className="mt-5 text-lg md:text-xl text-muted max-w-xl leading-relaxed">
            Computer Science &amp; Engineering student building AI/ML, full-stack and IoT
            applications - from stock predictors to smart retail.
          </motion.p>

          <motion.div variants={staggerItem} className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/projects">
              <Button variant="primary" size="lg">
                <ExternalLink size={16} />
                View projects
              </Button>
            </Link>
            <a href={siteConfig.resumePath} download>
              <Button variant="secondary" size="lg">
                <Download size={16} />
                Download resume
              </Button>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
          className="relative h-[320px] sm:h-[400px] lg:h-[520px]"
        >
          <div
            role="button"
            tabIndex={0}
            aria-label="3D avatar of Harsh. Press Enter to greet."
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                requestGreeting()
              }
            }}
            className="absolute inset-0 h-full w-full rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary/70"
          >
            <motion.div
              style={reduced ? undefined : { y: avatarY, scale: avatarScale, opacity: avatarOpacity }}
              className="h-full w-full"
            >
              <Suspense fallback={<SceneFallback />}>
                <HeroScene />
              </Suspense>
            </motion.div>
          </div>
          <SpeechBubble />
          <VoiceGuide />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={20} className="text-muted" />
        </motion.div>
      </motion.div>
    </section>
  )
}
