import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { experiences } from '@/data/experience'
import { personalInfo } from '@/data/personal'
import { ScrollReveal } from '@/animations/scrollReveal'
import { staggerContainer, staggerItem } from '@/animations/variants'
import { GraduationCap } from 'lucide-react'

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 0.75', 'end 0.55'] })
  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 26, mass: 0.5 })

  return (
    <section id="experience" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Experience & Education"
            subtitle="My project experience, hackathons, continuous learning and academic background."
          />
        </ScrollReveal>

        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          <div className="absolute left-[31px] top-0 bottom-0 w-px bg-border hidden md:block" />
          <motion.div
            style={reduced ? undefined : { scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute left-[31px] top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary hidden md:block"
          />

          <motion.div
            className="space-y-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {experiences.map((exp) => (
              <motion.div key={exp.id} variants={staggerItem} className="md:pl-20 relative">
                <div className="hidden md:flex absolute left-0 top-0 w-14 h-14 rounded-full bg-surface border border-border items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                </div>

                <Card className="p-6 md:p-8 glow">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-heading font-semibold">{exp.title}</h3>
                      <p className="text-primary text-sm font-medium">{exp.subtitle}</p>
                    </div>
                    <span className="text-xs text-muted font-mono whitespace-nowrap px-3 py-1 rounded-full bg-surface-hover border border-border/60 self-start">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-muted text-sm leading-relaxed mb-4">{exp.description}</p>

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

        <div className="max-w-4xl mx-auto mt-16">
          <motion.h3
            className="text-2xl font-heading font-bold mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Education
          </motion.h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {personalInfo.education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card className="p-5 h-full">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <GraduationCap size={17} className="text-primary" />
                  </div>
                  <h4 className="text-sm font-heading font-semibold leading-snug">{edu.degree}</h4>
                  <p className="text-xs text-muted mt-1">{edu.institution}</p>
                  <p className="text-xs text-muted/70 mt-1">{edu.period}</p>
                  <p className="text-xs text-primary mt-2">{edu.score}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
