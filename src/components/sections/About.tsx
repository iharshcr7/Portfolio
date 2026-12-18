import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { personalInfo } from '@/data/personal'
import { siteConfig } from '@/data/siteConfig'
import { projects } from '@/data/projects'
import { certifications } from '@/data/certifications'
import { interests } from '@/data/interests'
import { achievements } from '@/data/achievements'
import { coCurricular, extraCurricular } from '@/data/activities'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'
import { GraduationCap, Award, FolderGit2, BadgeCheck, MapPin } from 'lucide-react'

const facts = [
  { label: 'University', value: 'Navrachana University', icon: GraduationCap },
  { label: 'CGPA', value: '7.46 / 10', icon: Award },
  { label: 'Projects', value: String(projects.length), icon: FolderGit2 },
  { label: 'Certifications', value: String(certifications.length), icon: BadgeCheck },
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="About Me"
            subtitle="Who I am, what I enjoy, and what I have done outside the classroom."
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <motion.div
            className="lg:col-span-2"
            variants={staggerItem}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <Card className="p-8 flex flex-col items-center text-center">
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 p-[3px] mb-6">
                <div className="absolute inset-[3px] rounded-full bg-surface flex items-center justify-center text-3xl font-heading font-bold gradient-text">
                  HC
                </div>
                <img
                  src={siteConfig.profileImage}
                  alt={personalInfo.name}
                  className="relative w-full h-full object-cover rounded-full text-transparent"
                />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-1">{personalInfo.name}</h3>
              <p className="text-sm text-primary mb-3">{personalInfo.title}</p>
              <p className="inline-flex items-center gap-2 text-sm text-muted">
                <MapPin size={14} className="text-secondary" />
                {personalInfo.location}
              </p>
            </Card>
          </motion.div>

          <motion.div
            className="lg:col-span-3 space-y-6"
            variants={staggerItem}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="text-lg text-muted leading-relaxed">{personalInfo.bio}</p>

            <div className="grid grid-cols-2 gap-4">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-center gap-3 p-4 rounded-xl bg-surface/50 border border-border/60">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <fact.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted">{fact.label}</p>
                    <p className="font-semibold text-foreground">{fact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <StaggerReveal>
          <div className="grid md:grid-cols-2 gap-6 mt-16">
            <motion.div variants={staggerItem}>
              <Card className="p-6 h-full">
                <h3 className="text-lg font-heading font-semibold mb-4">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <Badge key={interest.title} variant="primary">{interest.title}</Badge>
                  ))}
                </div>
              </Card>
            </motion.div>

            <motion.div variants={staggerItem}>
              <Card className="p-6 h-full">
                <h3 className="text-lg font-heading font-semibold mb-4">Achievements</h3>
                <ul className="space-y-2">
                  {achievements.map((a) => (
                    <li key={a.id} className="flex items-start gap-3 text-sm text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                      <span><span className="text-foreground font-medium">{a.title}</span> - {a.description}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={staggerItem}>
              <Card className="p-6 h-full">
                <h3 className="text-lg font-heading font-semibold mb-4">Co-Curricular</h3>
                <ul className="space-y-2">
                  {coCurricular.map((a) => (
                    <li key={a.title} className="flex items-start gap-3 text-sm text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      <span><span className="text-foreground font-medium">{a.title}</span> - {a.description}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={staggerItem}>
              <Card className="p-6 h-full">
                <h3 className="text-lg font-heading font-semibold mb-4">Extra-Curricular</h3>
                <ul className="space-y-2">
                  {extraCurricular.map((a) => (
                    <li key={a.title} className="flex items-start gap-3 text-sm text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span><span className="text-foreground font-medium">{a.title}</span> - {a.description}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          </div>
        </StaggerReveal>
      </div>
    </section>
  )
}
