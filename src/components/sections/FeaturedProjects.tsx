import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import ProjectCard from '@/components/ui/ProjectCard'
import { projects } from '@/data/projects'
import { ScrollReveal } from '@/animations/scrollReveal'

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured)

  return (
    <section id="projects" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container-max section-padding">
        <ScrollReveal>
          <SectionHeading
            title="Featured Projects"
            subtitle="A selection of projects that showcase my skills and experience."
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {featured.map((project, i) => {
            // Alternate a hero-sized lead-in, paired cards, then a full-width reverse.
            const variant = i === 0 ? 'large' : i === featured.length - 1 ? 'wide' : 'default'
            const span = i === 0 || i === featured.length - 1 ? 'md:col-span-2' : ''
            return (
              <div key={project.id} className={span}>
                <ProjectCard project={project} index={i} variant={variant} />
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Link to="/projects">
            <Button variant="secondary" size="lg">
              View All Projects
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
