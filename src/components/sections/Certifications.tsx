import { motion } from 'framer-motion'
import { Award, Clock } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { certifications } from '@/data/certifications'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'

export default function Certifications() {
  return (
    <section id="certifications" className="relative overflow-hidden">
      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Certifications"
            subtitle="Professional certifications and assessments."
          />
        </ScrollReveal>

        <StaggerReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <motion.div key={cert.id} variants={staggerItem}>
                <Card className="p-6 h-full glow group flex flex-col">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Award size={22} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold leading-snug">{cert.title}</h3>
                      <p className="text-sm text-primary">{cert.provider}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Badge variant="success">Score: {cert.aggregate}</Badge>
                    {cert.hours && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                        <Clock size={13} />
                        {cert.hours} hours
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-4">{cert.description}</p>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {cert.skills.slice(0, 5).map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                    {cert.skills.length > 5 && <Badge>+{cert.skills.length - 5}</Badge>}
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
