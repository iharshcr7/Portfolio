import SEO from '@/components/ui/SEO'
import Hero from '@/components/sections/Hero'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import Skills from '@/components/sections/Skills'
import Experience from '@/components/sections/Experience'
import Certifications from '@/components/sections/Certifications'
import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <SEO />
      <Hero />
      <FeaturedProjects />
      <Skills />
      <Experience />
      <Certifications />
      <About />
      <Contact />
    </>
  )
}
