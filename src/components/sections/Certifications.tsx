import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { certifications } from '@/data/certifications'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'

export default function Certifications() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Certifications"
            subtitle="Professional certifications and assessments."
          />
        </ScrollReveal>

        <StaggerReveal>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert) => (
              <motion.div key={cert.id} variants={staggerItem}>
                <Card className="p-6 h-full glow group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Award size={22} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold">{cert.title}</h3>
                      <p className="text-sm text-primary">{cert.provider}</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted leading-relaxed mb-3">
                    {cert.description}
                  </p>

                  <div className="mb-4">
                    <span className="text-xs text-muted font-mono">Aggregate: {cert.aggregate}</span>
                    <span className="text-xs text-muted font-mono ml-4">{cert.hours} hours</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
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
