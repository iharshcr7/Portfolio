import { Mail } from 'lucide-react'
import { FiGithub, FiLinkedin, FiCode } from 'react-icons/fi'
import { personalInfo } from '@/data/personal'
import { socialLinks } from '@/data/socials'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  code: FiCode,
  mail: Mail,
}

export default function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} {personalInfo.name}. Built with React & Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon]
              if (!Icon) return null
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground transition-colors duration-200"
                  aria-label={link.label}
                >
                  <Icon size={18} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
