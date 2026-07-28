import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { FiGithub, FiCode } from 'react-icons/fi'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { codingProfiles, type CodingProfile } from '@/data/codingProfiles'
import { ScrollReveal, StaggerReveal } from '@/animations/scrollReveal'
import { staggerItem } from '@/animations/variants'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  github: FiGithub,
  code: FiCode,
}

export default function CodingProfiles() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[120px]" />
      </div>

      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Coding Profiles"
            subtitle="Where I solve problems, contribute, and compete."
          />
        </ScrollReveal>

        <StaggerReveal>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {codingProfiles.map((profile) => (
              <motion.div key={profile.platform} variants={staggerItem}>
                <ProfileCard profile={profile} />
              </motion.div>
            ))}
          </div>
        </StaggerReveal>
      </div>
    </section>
  )
}

function ProfileCard({ profile }: { profile: CodingProfile }) {
  const Icon = iconMap[profile.icon] || FiCode

  return (
    <a
      href={profile.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full"
    >
      <Card className="p-6 h-full glow group cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Icon size={22} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-heading font-semibold">{profile.platform}</h3>
              <p className="text-sm text-muted">{profile.username}</p>
            </div>
          </div>
          <ExternalLink size={16} className="text-muted group-hover:text-foreground transition-colors" />
        </div>

        <p className="text-sm text-muted leading-relaxed mb-4">
          {profile.description}
        </p>

        {profile.stats && (
          <div className="flex gap-4 pt-4 border-t border-border/50">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-sm font-semibold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </a>
  )
}
