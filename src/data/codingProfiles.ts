export interface CodingProfile {
  platform: string
  username: string
  url: string
  description: string
  stats?: { label: string; value: string }[]
  icon: string
}

export const codingProfiles: CodingProfile[] = [
  {
    platform: 'GitHub',
    username: 'iharshcr7',
    url: 'https://github.com/iharshcr7',
    description: 'Open source contributions, academic projects, and personal development work across AI/ML, mobile, and web domains.',
    icon: 'github',
    stats: [
      { label: 'Repositories', value: '12+' },
      { label: 'Projects', value: '7+' },
    ],
  },
  {
    platform: 'LinkedIn',
    username: 'Harsh Chauhan',
    url: 'https://www.linkedin.com/in/harsh-chauhan-96b0ba2b4/',
    description: 'Professional profile showcasing academic projects, certifications, and technical learning journey.',
    icon: 'linkedin',
    stats: [
      { label: 'Projects', value: '7+' },
      { label: 'Certifications', value: '2' },
    ],
  },
  {
    platform: 'LeetCode',
    username: 'Harshscr7',
    url: 'https://leetcode.com/u/Harshscr7/',
    description: 'Problem solving and algorithmic challenges.',
    icon: 'code',
    stats: [
      { label: 'Problems', value: 'Coming Soon' },
      { label: 'Rating', value: '-' },
    ],
  },
]
