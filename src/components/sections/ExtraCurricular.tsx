import { motion } from 'framer-motion'
import { Code2 } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'

const activities = [
  {
    title: 'Hackathon Participation',
    description: 'Participated in multiple inter-college and national hackathons, developing innovative software solutions and presenting project prototypes in competitive environments.',
  },
]

export default function ExtraCurricular() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Extra Curricular"
            subtitle="Activities and events beyond academics."
          />
        </ScrollReveal>

        <StaggerReveal>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {activities.map((activity) => (
              <motion.div key={activity.title} variants={staggerItem}>
                <Card className="p-6 h-full glow group sm:col-span-2">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Code2 size={22} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold mb-2">{activity.title}</h3>
                      <p className="text-sm text-muted leading-relaxed">{activity.description}</p>
                    </div>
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
