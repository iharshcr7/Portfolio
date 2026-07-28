import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import ProjectCard from '@/components/ui/ProjectCard'
import { projects } from '@/data/projects'
import { staggerContainer, staggerItem } from '@/animations/variants'

export default function Projects() {
  return (
    <div className="container-max section-padding pt-28">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={staggerItem}>
          <SectionHeading
            title="All Projects"
            subtitle="A comprehensive collection of projects I've built and contributed to."
          />
        </motion.div>

        <motion.div
          variants={staggerItem}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
