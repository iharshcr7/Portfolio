import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { Project } from '@/data/projects'
import { cn } from '@/utils/cn'

interface ProjectCardProps {
  project: Project
  index?: number
  variant?: 'default' | 'wide' | 'large'
}

export default function ProjectCard({ project, index = 0, variant = 'default' }: ProjectCardProps) {
  const horizontal = variant !== 'default'
  const reversed = variant === 'wide'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="h-full"
    >
      <Card className={cn('group overflow-hidden h-full glow flex', horizontal ? 'flex-col md:flex-row' : 'flex-col')}>
        <div
          className={cn(
            'relative bg-gradient-to-br from-surface-hover to-surface flex items-center justify-center overflow-hidden',
            horizontal ? 'md:w-1/2 aspect-video md:aspect-auto' : 'aspect-video',
            reversed && 'md:order-2',
          )}
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <span className="text-2xl font-heading font-bold text-primary">{project.title.charAt(0)}</span>
          </div>
          {project.image && (
            <img
              src={project.image}
              alt={`${project.title} cover`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover text-transparent transition-transform duration-500 group-hover:scale-105"
            />
          )}
          {project.image && <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />}
        </div>

        <div className={cn('p-6 flex flex-col', horizontal && 'md:w-1/2 md:p-8 justify-center')}>
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="primary">{project.category}</Badge>
            {variant !== 'default' && <Badge>{project.duration}</Badge>}
          </div>

          <h3
            className={cn(
              'font-heading font-semibold mb-2 group-hover:text-primary transition-colors duration-200',
              variant === 'large' ? 'text-2xl md:text-3xl' : 'text-xl',
            )}
          >
            {project.title}
          </h3>

          <p className={cn('text-muted text-sm leading-relaxed mb-4', variant === 'default' ? 'line-clamp-2' : 'max-w-xl')}>
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.slice(0, variant === 'default' ? 4 : 6).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            {project.technologies.length > (variant === 'default' ? 4 : 6) && (
              <Badge>+{project.technologies.length - (variant === 'default' ? 4 : 6)}</Badge>
            )}
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-border/60 mt-auto">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface-hover transition-all duration-200"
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
                className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface-hover transition-all duration-200"
                aria-label={`${project.title} Live Demo`}
              >
                <ExternalLink size={18} />
              </a>
            )}
            <Link
              to={`/projects/${project.id}`}
              className="ml-auto inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200"
            >
              Case Study
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
