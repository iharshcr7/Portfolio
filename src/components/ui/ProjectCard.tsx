import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { Project } from '@/data/projects'

interface ProjectCardProps {
  project: Project
  index?: number
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Card className="group overflow-hidden h-full glow">
        <div className="aspect-video bg-gradient-to-br from-surface-hover to-surface flex items-center justify-center overflow-hidden">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <span className="text-2xl font-heading font-bold text-primary">
              {project.title.charAt(0)}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="primary">{project.category}</Badge>
          </div>

          <h3 className="text-xl font-heading font-semibold mb-2 group-hover:text-primary transition-colors duration-200">
            {project.title}
          </h3>

          <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.slice(0, 4).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            {project.technologies.length > 4 && (
              <Badge>+{project.technologies.length - 4}</Badge>
            )}
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-border/50">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface-hover transition-all duration-200"
              aria-label={`${project.title} GitHub`}
            >
              <FiGithub size={18} />
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface-hover transition-all duration-200"
              aria-label={`${project.title} Live Demo`}
            >
              <ExternalLink size={18} />
            </a>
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
