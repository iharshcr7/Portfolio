import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router'
import { ArrowRight, BarChart3, BrainCircuit, Cpu, ExternalLink, Layers, Globe } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { Project } from '@/data/projects'
import { cn } from '@/utils/cn'
import { EASE } from '@/animations/motion'

interface ProjectCardProps {
  project: Project
  index?: number
  variant?: 'default' | 'wide' | 'large'
}

function categoryVisual(category: string) {
  const key = category.toLowerCase()
  if (key.includes('ai') || key.includes('ml')) {
    return {
      icon: BrainCircuit,
      tint: 'from-primary/25 via-primary/5 to-transparent',
      glow: 'bg-primary/25',
      ring: 'border-primary/25',
    }
  }
  if (key.includes('iot') || key.includes('hardware')) {
    return {
      icon: Cpu,
      tint: 'from-accent/20 via-accent/5 to-transparent',
      glow: 'bg-accent/20',
      ring: 'border-accent/25',
    }
  }
  if (key.includes('data') || key.includes('analytic')) {
    return {
      icon: BarChart3,
      tint: 'from-sky/20 via-sky/5 to-transparent',
      glow: 'bg-sky/20',
      ring: 'border-sky/25',
    }
  }
  if (key.includes('web') || key.includes('front')) {
    return {
      icon: Globe,
      tint: 'from-secondary/20 via-secondary/5 to-transparent',
      glow: 'bg-secondary/20',
      ring: 'border-secondary/25',
    }
  }
  return {
    icon: Layers,
    tint: 'from-primary/20 via-secondary/10 to-transparent',
    glow: 'bg-primary/20',
    ring: 'border-primary/25',
  }
}

export default function ProjectCard({ project, index = 0, variant = 'default' }: ProjectCardProps) {
  const horizontal = variant !== 'default'
  const reversed = variant === 'wide'
  const visual = categoryVisual(project.category)
  const Icon = visual.icon
  const cardRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start 0.45'],
  })
  const revealScale = useTransform(scrollYProgress, [0, 1], [1.08, 1])
  const revealOpacity = useTransform(scrollYProgress, [0, 0.6], [0.5, 1])

  return (
    <motion.div
      ref={cardRef}
      initial={reduced ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: Math.min(index * 0.08, 0.24), duration: 0.7, ease: EASE }}
      className="h-full"
    >
      <Card
        className={cn(
          'group relative flex h-full overflow-hidden transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(167,139,250,0.45)]',
          horizontal ? 'flex-col md:flex-row' : 'flex-col',
        )}
      >
        {/* media: an abstract composition from the project's own category and stack */}
        <motion.div
          style={reduced ? undefined : { scale: revealScale, opacity: revealOpacity }}
          className={cn(
            'relative overflow-hidden border-b border-border/50 bg-surface',
            horizontal ? 'md:w-1/2 md:border-b-0 md:border-r aspect-[16/10] md:aspect-auto md:min-h-[320px]' : 'aspect-[16/10]',
            reversed && 'md:order-2 md:border-r-0 md:border-l',
          )}
        >
          <div className={cn('absolute inset-0 bg-gradient-to-br', visual.tint)} />
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:18px_18px] opacity-60" />
          <div className={cn('absolute -right-12 -top-12 h-48 w-48 rounded-full blur-3xl', visual.glow)} />
          <div className={cn('absolute -bottom-16 -left-10 h-40 w-40 rounded-full blur-3xl', visual.glow)} />

          <span
            aria-hidden="true"
            className="absolute left-5 top-4 font-heading text-[72px] font-bold leading-none text-foreground/10 transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-105"
          >
            {project.title.charAt(0)}
          </span>

          <div className={cn('absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border bg-background/40 text-foreground/80 backdrop-blur-sm', visual.ring)}>
            <Icon size={17} aria-hidden="true" />
          </div>

          {/* floating stack chips, staggered on hover */}
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 3).map((tech, i) => (
              <span
                key={tech}
                style={{ transitionDelay: `${i * 60}ms` }}
                className="rounded-md border border-white/10 bg-background/55 px-2 py-1 text-[11px] font-medium text-foreground/85 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        <div className={cn('flex flex-col p-6', horizontal && 'md:w-1/2 md:justify-center md:p-8')}>
          <div className="mb-3 flex items-center gap-2">
            <Badge variant="primary">{project.category}</Badge>
            {variant !== 'default' && <Badge>{project.duration}</Badge>}
          </div>

          <h3
            className={cn(
              'mb-2 font-heading font-semibold transition-colors duration-200 group-hover:text-primary',
              variant === 'large' ? 'text-2xl md:text-3xl' : 'text-xl',
            )}
          >
            {project.title}
          </h3>

          <p className={cn('mb-4 text-sm leading-relaxed text-muted', variant === 'default' ? 'line-clamp-2' : 'max-w-xl')}>
            {project.description}
          </p>

          <div className="mb-6 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, variant === 'default' ? 4 : 6).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            {project.technologies.length > (variant === 'default' ? 4 : 6) && (
              <Badge>+{project.technologies.length - (variant === 'default' ? 4 : 6)}</Badge>
            )}
          </div>

          <div className="mt-auto flex items-center gap-3 border-t border-border/60 pt-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-muted transition-all duration-200 hover:bg-surface-hover hover:text-foreground"
                aria-label={`${project.title} GitHub`}
              >
                <FiGithub size={18} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-muted transition-all duration-200 hover:bg-surface-hover hover:text-foreground"
                aria-label={`${project.title} Live Demo`}
              >
                <ExternalLink size={18} />
              </a>
            )}
            <Link
              to={`/projects/${project.id}`}
              className="ml-auto inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors duration-200 hover:text-primary/80"
            >
              Case Study
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
