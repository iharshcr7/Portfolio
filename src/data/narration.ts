import type { Gesture } from '@/components/three/avatar/poses'

export interface SectionNarration {
  /** Matches the section's DOM id on the home page. */
  id: string
  label: string
  text: string
  gesture: Gesture
}

/**
 * Narrated tour of the real home-page sections, in DOM order.
 * Keep each text to what the section actually shows.
 */
export const narrations: SectionNarration[] = [
  {
    id: 'hero',
    label: 'Welcome',
    text: "Hey there! Welcome to my portfolio. I'm Harsh, a Computer Science and Engineering student passionate about AI, machine learning and software development. Glad to have you here!",
    gesture: 'greeting',
  },
  {
    id: 'projects',
    label: 'Projects',
    text: "Here's where the interesting stuff happens! Explore some of my projects, including AI-powered applications, machine learning systems and full-stack solutions.",
    gesture: 'presenting',
  },
  {
    id: 'skills',
    label: 'Skills',
    text: 'These are the technologies and tools I work with, covering frontend development, backend engineering and AI and machine learning.',
    gesture: 'presenting',
  },
  {
    id: 'experience',
    label: 'Experience',
    text: 'My learning journey has helped me develop technical skills and gain practical experience through academic work and projects.',
    gesture: 'introducing',
  },
  {
    id: 'certifications',
    label: 'Certifications',
    text: "And these are the certifications I've collected along the way, backing up the tools and technologies I use.",
    gesture: 'presenting',
  },
  {
    id: 'about',
    label: 'About',
    text: "Let me introduce myself. I'm Harsh, and I enjoy exploring new technologies, solving problems and building meaningful applications.",
    gesture: 'introducing',
  },
  {
    id: 'contact',
    label: 'Contact',
    text: "Thanks for exploring my portfolio! If you'd like to collaborate or discuss an opportunity, feel free to get in touch.",
    gesture: 'waving',
  },
]
