import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ExternalLink, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { staggerContainer, staggerItem } from '@/animations/variants'
import { personalInfo } from '@/data/personal'
import { siteConfig } from '@/data/siteConfig'

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-500"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
        }}
      />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        className="container-max px-4 sm:px-6 lg:px-8 text-center relative z-10"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={staggerItem} className="mb-6">
          <div className="inline-flex items-center justify-center">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 p-[3px]">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                <img
                  src="//assets/profile/profile.jpg"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                    const parent = (e.target as HTMLImageElement).parentElement
                    if (parent) {
                      parent.innerHTML = '<span style="font-size: 2.5rem; font-weight: 700; background: linear-gradient(to right, #3B82F6, #06B6D4); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">H</span>'
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={staggerItem} className="mb-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary font-medium">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Computer Science & Engineering Student
          </span>
        </motion.div>

        <motion.h1
          variants={staggerItem}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tight leading-[1.1]"
        >
          <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
          <br />
          {personalInfo.name.split(' ').slice(1).join(' ')}
        </motion.h1>

        <motion.p
          variants={staggerItem}
          className="mt-6 text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed"
        >
          Motivated Computer Science student with expertise in AI/ML, full-stack development, and IoT. Passionate about building innovative software solutions.
        </motion.p>

        <motion.div
          variants={staggerItem}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            <ExternalLink size={16} />
            View Projects
          </Button>
          <a href={siteConfig.resumePath} download>
            <Button variant="secondary" size="lg">
              <Download size={16} />
              Download Resume
            </Button>
          </a>
          <Button variant="ghost" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Contact Me
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={20} className="text-muted" />
        </motion.div>
      </motion.div>
    </section>
  )
}
