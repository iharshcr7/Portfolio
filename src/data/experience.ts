export interface ExperienceEntry {
  id: string
  title: string
  subtitle: string
  period: string
  description: string
  highlights: string[]
  tags: string[]
}

export const experiences: ExperienceEntry[] = [
  {
    id: 'academic-projects',
    title: 'Academic Projects',
    subtitle: 'B.Tech Computer Science & Engineering',
    period: '2023 - 2027',
    description: 'Developed 7+ major projects across AI/ML, Computer Vision, IoT, Mobile, and Desktop domains as part of B.Tech curriculum at Navrachana University.',
    highlights: [
      'Built NASDAQ AI Stock Predictor using Random Forest and LSTM with real-time data integration',
      'Developed MockMate - an AI interview platform with computer vision and NLP evaluation',
      'Created Smart Dropbox - vision-based retail automation system using YOLOv8',
      'Designed IoT Smart Traffic Management System with Arduino and Raspberry Pi',
    ],
    tags: ['AI/ML', 'Computer Vision', 'IoT', 'Mobile', 'Desktop'],
  },
  {
    id: 'hackathons',
    title: 'Hackathon Participation',
    subtitle: 'Inter-College & National Events',
    period: '2024 - 2026',
    description: 'Actively participated in multiple inter-college and national hackathons, developing innovative software solutions and presenting project prototypes in competitive environments.',
    highlights: [
      'Developed AI-powered solutions in time-constrained competitive settings',
      'Collaborated in teams of 3-4 members to build functional prototypes',
      'Presented project demonstrations to judges and industry professionals',
    ],
    tags: ['Hackathons', 'Team Collaboration', 'Rapid Prototyping'],
  },
  {
    id: 'technical-learning',
    title: 'Technical Learning Journey',
    subtitle: 'Self-Learning & Certifications',
    period: '2024 - 2026',
    description: 'Continuously enhanced technical knowledge through self-learning using online courses, technical documentation, and educational content. Completed AWS certifications in Machine Learning and Data Engineering.',
    highlights: [
      'AWS Academy Graduate - Machine Learning Foundations (90/100)',
      'AWS Academy Graduate - Data Engineering (90/100)',
      'Self-learned Android development, computer vision, and AI/ML technologies',
    ],
    tags: ['AWS', 'Machine Learning', 'Data Engineering', 'Self-Learning'],
  },
]
