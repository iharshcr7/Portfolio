import SEO from '@/components/ui/SEO'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import Experience from '@/components/sections/Experience'
import Certifications from '@/components/sections/Certifications'
import Achievements from '@/components/sections/Achievements'
import CodingProfiles from '@/components/sections/CodingProfiles'
import CoCurricular from '@/components/sections/CoCurricular'
import ExtraCurricular from '@/components/sections/ExtraCurricular'
import Interests from '@/components/sections/Interests'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <SEO />
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <Certifications />
      <Achievements />
      <CodingProfiles />
      <CoCurricular />
      <ExtraCurricular />
      <Interests />
      <Contact />
    </>
  )
}
