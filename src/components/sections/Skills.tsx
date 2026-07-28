import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { skillCategories } from '@/data/skills'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { fadeInUp, staggerItem } from '@/animations/variants'

const categoryIcons = [
  '⚡', '🖥', '💻', '🤖', '🗄', '🔧'
]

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
            {skillCategories.map((category, i) => (
              <motion.div key={category.title} variants={staggerItem}>
                <Card className="p-6 h-full glow group">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-xl">{categoryIcons[i]}</span>
                    <h3 className="text-lg font-heading font-semibold">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-3 py-1.5 rounded-lg bg-surface-hover text-sm text-muted border border-border/50 transition-colors duration-200 hover:border-primary/30 hover:text-foreground"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </StaggerReveal>
      </div>
    </section>
  )
}
