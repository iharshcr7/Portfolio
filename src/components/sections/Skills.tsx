import { motion } from 'framer-motion'
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Eye,
  Layers,
  Layout,
  Network,
  Server,
  Sparkles,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { TechIcon } from '@/components/ui/TechIcon'
import { skillCategories } from '@/data/skills'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'
import { TiltCard } from '@/animations/motion'

function iconFor(title: string): LucideIcon {
  const t = title.toLowerCase()
  if (t.includes('programming') || t.includes('language')) return Code2
  if (t.includes('front')) return Layout
  if (t.includes('back')) return Server
  if (t.includes('vision')) return Eye
  if (t.includes('big')) return Network
  if (t.includes('cloud')) return Cloud
  if (t.includes('ai') || t.includes('ml') || t.includes('machine')) return BrainCircuit
  if (t.includes('data')) return Database
  if (t.includes('framework')) return Layers
  if (t.includes('tool')) return Wrench
  if (t.includes('soft')) return Users
  return Sparkles
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/3 rounded-full blur-[120px]" />
      </div>

      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Skills & Technologies"
            subtitle="Technologies I work with on a daily basis to build modern applications."
          />
        </ScrollReveal>

        <StaggerReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category) => {
              const Icon = iconFor(category.title)
              return (
                <motion.div key={category.title} variants={staggerItem}>
                  <TiltCard className="h-full">
                    <Card className="p-6 h-full glow group">
                      <div className="flex items-center gap-3 mb-5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <h3 className="text-lg font-heading font-semibold">
                          {category.title}
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface-hover text-sm text-muted border border-border/50 transition-all duration-200 hover:border-primary/30 hover:text-foreground hover:-translate-y-0.5"
                          >
                            <TechIcon name={skill.name} />
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </TiltCard>
                </motion.div>
              )
            })}
          </div>
        </StaggerReveal>
      </div>
    </section>
  )
}
