import { motion } from 'framer-motion'
import { Download, Printer } from 'lucide-react'
import SEO from '@/components/ui/SEO'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { personalInfo } from '@/data/personal'
import { experiences } from '@/data/experience'
import { skillCategories } from '@/data/skills'
import { achievements } from '@/data/achievements'
import { certifications } from '@/data/certifications'
import { siteConfig } from '@/data/siteConfig'
import { staggerContainer, staggerItem } from '@/animations/variants'

export default function Resume() {
  return (
    <motion.div
      className="container-max section-padding pt-28"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <SEO title="Resume" path="/resume" />

      <motion.div variants={staggerItem} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-16">
        <div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight">
            Resume
          </h1>
          <p className="text-muted mt-2">{personalInfo.name} | {personalInfo.title}</p>
        </div>
        <div className="flex gap-3">
          <a href={siteConfig.resumePath} download>
            <Button variant="primary" size="lg">
              <Download size={16} />
              Download PDF
            </Button>
          </a>
          <Button variant="secondary" size="lg" onClick={() => {
            const iframe = document.createElement('iframe')
            iframe.style.position = 'absolute'
            iframe.style.width = '0'
            iframe.style.height = '0'
            iframe.style.border = 'none'
            iframe.src = siteConfig.resumePath
            document.body.appendChild(iframe)
            iframe.onload = () => {
              setTimeout(() => {
                iframe.contentWindow?.print()
                setTimeout(() => document.body.removeChild(iframe), 1000)
              }, 500)
            }
          }}>
            <Printer size={16} />
            Print
          </Button>
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="mb-12 rounded-2xl overflow-hidden border border-border/50">
        <div className="aspect-[8.5/11] w-full max-w-4xl mx-auto bg-surface/30">
          <object
            data={siteConfig.resumePath}
            type="application/pdf"
            className="w-full h-full"
            title="Resume Preview"
          >
            <div className="flex items-center justify-center h-full text-muted">
              Resume PDF preview unavailable. Click Download to view.
            </div>
          </object>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8 mb-16">
        <motion.div variants={staggerItem} className="lg:col-span-2">
          <h2 className="text-2xl font-heading font-bold mb-6">Academic & Technical Journey</h2>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <Card key={exp.id} className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-heading font-semibold">{exp.title}</h3>
                    <p className="text-sm text-primary">{exp.subtitle}</p>
                  </div>
                  <span className="text-xs text-muted font-mono whitespace-nowrap">{exp.period}</span>
                </div>
                <p className="text-sm text-muted mb-3">{exp.description}</p>
                <ul className="space-y-1.5 mb-4">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-muted">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div variants={staggerItem} className="space-y-8">
          <div>
            <h2 className="text-2xl font-heading font-bold mb-4">Education</h2>
            <div className="space-y-4">
              {personalInfo.education.map((edu) => (
                <Card key={edu.degree} className="p-4">
                  <h4 className="text-sm font-semibold">{edu.degree}</h4>
                  <p className="text-xs text-muted mt-1">{edu.institution}</p>
                  <p className="text-xs text-muted/70 mt-1">{edu.period} | {edu.score}</p>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-heading font-bold mb-4">Skills</h2>
            <div className="space-y-4">
              {skillCategories.map((cat) => (
                <div key={cat.title}>
                  <h3 className="text-xs font-semibold text-muted mb-2">{cat.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <Badge key={skill.name}>{skill.name}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-heading font-bold mb-4">Certifications</h2>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <Card key={cert.id} className="p-4">
                  <h4 className="text-sm font-semibold">{cert.title}</h4>
                  <p className="text-xs text-primary mt-1">{cert.provider}</p>
                  <p className="text-xs text-muted mt-1">{cert.aggregate}</p>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-heading font-bold mb-4">Achievements</h2>
            <div className="space-y-4">
              {achievements.map((a) => (
                <Card key={a.id} className="p-4">
                  <h4 className="text-sm font-semibold">{a.title}</h4>
                  <p className="text-xs text-muted mt-1">{a.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
