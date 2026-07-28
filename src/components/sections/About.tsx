import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { personalInfo } from '@/data/personal'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants'
import { ScrollReveal } from '@/animations/scrollReveal'
import { GraduationCap, Award, BookOpen, Target } from 'lucide-react'

const factIcons = [GraduationCap, Award, BookOpen, Target]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]" />
      </div>

      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="About Me"
            subtitle="A brief introduction about who I am and what I do."
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <motion.div
            className="lg:col-span-3 space-y-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <motion.p
              variants={staggerItem}
              className="text-lg text-muted leading-relaxed"
            >
              {personalInfo.careerObjective}
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="grid grid-cols-2 gap-4 pt-4"
            >
              {personalInfo.quickFacts.map((fact, i) => {
                const Icon = factIcons[i]
                return (
                  <div key={fact.label} className="flex items-center gap-3 p-4 rounded-xl bg-surface/50 border border-border/50">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted">{fact.label}</p>
                      <p className="font-semibold text-foreground">{fact.value}</p>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-2"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <Card className="aspect-[4/5] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mx-auto mb-6 flex items-center justify-center">
                  <img
                    src="//assets/profile/profile.jpg"
                    alt={personalInfo.name}
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-2">{personalInfo.name}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  B.Tech CSE | CGPA: 7.46/10<br />
                  Navrachana University (2023-2027)
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          className="mt-20"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <h3 className="text-2xl font-heading font-bold mb-10 text-center">Education</h3>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />
            <div className="space-y-12">
              {personalInfo.education.map((item, i) => (
                <motion.div
                  key={item.degree}
                  className="relative pl-14"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                >
                  <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                  </div>
                  <span className="text-xs text-primary font-mono font-medium">{item.period}</span>
                  <h4 className="text-lg font-heading font-semibold mt-1">{item.degree}</h4>
                  <p className="text-sm text-muted">{item.institution}</p>
                  <p className="text-sm text-muted/70 mt-1">{item.score}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
