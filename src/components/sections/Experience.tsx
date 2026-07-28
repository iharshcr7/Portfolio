import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { experiences } from '@/data/experience'
import { ScrollReveal } from '@/animations/scrollReveal'
import { staggerContainer, staggerItem } from '@/animations/variants'

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[120px]" />
      </div>

      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Academic & Technical Journey"
            subtitle="My project experience, hackathon participation, and continuous learning journey."
          />
        </ScrollReveal>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-[31px] top-0 bottom-0 w-px bg-border hidden md:block" />

          <motion.div
            className="space-y-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                variants={staggerItem}
                className="md:pl-20 relative"
              >
                <div className="hidden md:flex absolute left-0 top-0 w-14 h-14 rounded-full bg-surface border border-border items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                </div>

                <Card className="p-6 md:p-8 glow">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-heading font-semibold">{exp.title}</h3>
                      <p className="text-primary text-sm font-medium">{exp.subtitle}</p>
                    </div>
                    <span className="text-xs text-muted font-mono whitespace-nowrap px-3 py-1 rounded-full bg-surface-hover border border-border/50 self-start">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-muted text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3 text-sm text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
