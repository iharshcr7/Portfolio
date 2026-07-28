import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { achievements, stats } from '@/data/achievements'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'
import { TrendingUp, Users, ShoppingCart, Map, Smile, Award } from 'lucide-react'

const iconMap: Record<string, typeof TrendingUp> = {
  trending: TrendingUp,
  users: Users,
  shopping: ShoppingCart,
  map: Map,
  smile: Smile,
  award: Award,
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-secondary/3 rounded-full blur-[150px]" />
      </div>

      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Achievements"
            subtitle="Projects, certifications, and technical milestones."
          />
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center p-6 rounded-2xl bg-surface/50 border border-border/50"
            >
              <p className="text-3xl md:text-4xl font-heading font-bold gradient-text">
                {stat.value}
              </p>
              <p className="text-sm text-muted mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <StaggerReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => {
              const Icon = iconMap[achievement.icon] || Award
              return (
                <motion.div key={achievement.id} variants={staggerItem}>
                  <Card className="p-6 h-full glow group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={22} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-semibold mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {achievement.description}
                    </p>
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
