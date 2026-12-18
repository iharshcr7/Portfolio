import { useParams, Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, CheckCircle2, Lightbulb, AlertTriangle, BookOpen, Calendar, Users, User } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { projects } from '@/data/projects'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { staggerContainer, staggerItem } from '@/animations/variants'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="container-max section-padding text-center">
        <h1 className="text-4xl font-heading font-bold mb-4">Project Not Found</h1>
        <Link to="/projects">
          <Button variant="primary">
            <ArrowLeft size={16} />
            Back to Projects
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <motion.div
      className="container-max section-padding"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={staggerItem} className="mb-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft size={14} />
          Back to Projects
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant="primary">{project.category}</Badge>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-muted max-w-3xl leading-relaxed">
          {project.longDescription}
        </p>

        <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-muted">
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            {project.duration}
          </div>
          <div className="flex items-center gap-2">
            <Users size={14} />
            Team of {project.teamSize}
          </div>
          <div className="flex items-center gap-2">
            <User size={14} />
            {project.mentor}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-8">
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="lg">
              <FiGithub size={16} />
              Source Code
            </Button>
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg">
                <ExternalLink size={16} />
                Live Demo
              </Button>
            </a>
          )}
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="aspect-video rounded-2xl overflow-hidden relative bg-gradient-to-br from-surface-hover to-surface flex items-center justify-center mb-16">
        <span className="text-6xl font-heading font-bold text-primary/30">
          {project.title.charAt(0)}
        </span>
        {project.image && (
          <>
            <img
              src={project.image}
              alt={`${project.title} cover`}
              className="absolute inset-0 w-full h-full object-cover text-transparent"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </>
        )}
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 mb-16">
        <SectionCard
          icon={Lightbulb}
          title="Problem"
          content={project.problem}
        />
        <SectionCard
          icon={CheckCircle2}
          title="Solution"
          content={project.solution}
        />
      </div>

      <motion.div variants={staggerItem} className="mb-16">
        <h2 className="text-2xl font-heading font-bold mb-6">Architecture</h2>
        <Card className="p-8">
          <p className="text-muted leading-relaxed">{project.architecture}</p>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem} className="mb-16">
        <h2 className="text-2xl font-heading font-bold mb-6">Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-3 p-4 rounded-xl bg-surface/50 border border-border/50"
            >
              <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                <CheckCircle2 size={16} className="text-success" />
              </div>
              <span className="text-sm font-medium">{feature}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
              <AlertTriangle size={20} className="text-warning" />
            </div>
            <h2 className="text-2xl font-heading font-bold">Challenges</h2>
          </div>
          <div className="space-y-4">
            {project.challenges.map((challenge) => (
              <Card key={challenge} className="p-5">
                <p className="text-sm text-muted leading-relaxed">{challenge}</p>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <BookOpen size={20} className="text-primary" />
            </div>
            <h2 className="text-2xl font-heading font-bold">Learnings</h2>
          </div>
          <div className="space-y-4">
            {project.learnings.map((learning) => (
              <Card key={learning} className="p-5">
                <p className="text-sm text-muted leading-relaxed">{learning}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <motion.div variants={staggerItem}>
        <h2 className="text-2xl font-heading font-bold mb-6">Technologies</h2>
        <div className="flex flex-wrap gap-3">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-sm px-4 py-2">
              {tech}
            </Badge>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

function SectionCard({
  icon: Icon,
  title,
  content,
}: {
  icon: typeof CheckCircle2
  title: string
  content: string
}) {
  return (
    <motion.div variants={staggerItem} className="h-full">
      <Card className="p-8 h-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon size={20} className="text-primary" />
          </div>
          <h2 className="text-2xl font-heading font-bold">{title}</h2>
        </div>
        <p className="text-muted leading-relaxed">{content}</p>
      </Card>
    </motion.div>
  )
}
