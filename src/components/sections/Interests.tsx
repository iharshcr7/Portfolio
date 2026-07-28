import { motion } from 'framer-motion'
import { Trophy, HeartHandshake, Cpu, BookOpen } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'

const iconMap: Record<string, typeof Trophy> = {
  football: Trophy,
  cricket: HeartHandshake,
  tech: Cpu,
  book: BookOpen,
}

const interests = [
  {
    title: 'Football',
    description: 'Love watching and following football matches and tournaments.',
    icon: 'football',
  },
  {
    title: 'Cricket',
    description: 'Passionate about watching cricket and following major series and events.',
    icon: 'cricket',
  },
  {
    title: 'Technology',
    description: 'Continuously exploring emerging technologies, frameworks, and development tools.',
    icon: 'tech',
  },
  {
    title: 'Self Learning',
    description: 'Enthusiastic about self-directed learning through online courses, documentation, and educational content.',
    icon: 'book',
  },
]

export default function Interests() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Personal Interests"
            subtitle="What I enjoy outside of coding."
          />
        </ScrollReveal>

        <StaggerReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {interests.map((item) => {
              const Icon = iconMap[item.icon] || BookOpen
              return (
                <motion.div key={item.title} variants={staggerItem}>
                  <Card className="p-6 h-full glow group text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={22} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{item.description}</p>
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
