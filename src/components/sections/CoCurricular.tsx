import { motion } from 'framer-motion'
import { Smartphone, Globe, Sigma, FlaskConical } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'

const activities = [
  {
    title: 'MIT App Inventor',
    description: 'Developed Android applications using MIT App Inventor, gaining practical experience in visual programming and mobile application development.',
    icon: Smartphone,
  },
  {
    title: 'Ionic React',
    description: 'Designed and developed cross-platform mobile applications using Ionic React, enhancing skills in React, UI development, and hybrid app development.',
    icon: Globe,
  },
  {
    title: 'GNU Octave',
    description: 'Learned and developed mathematical computing and numerical analysis projects using GNU Octave.',
    icon: Sigma,
  },
  {
    title: 'Flask Development',
    description: 'Acquired hands-on experience in backend web development using the Flask framework for building web applications.',
    icon: FlaskConical,
  },
]

export default function CoCurricular() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Co-Curricular Activities"
            subtitle="Technical activities and skills developed beyond the classroom."
          />
        </ScrollReveal>

        <StaggerReveal>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {activities.map((activity) => {
              const Icon = activity.icon
              return (
                <motion.div key={activity.title} variants={staggerItem}>
                  <Card className="p-6 h-full glow group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={22} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-semibold mb-2">{activity.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{activity.description}</p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </StaggerReveal>
      </div>
    </section>
  )
}
