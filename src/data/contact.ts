// Single source for contact details and social links.
export const contactInfo = {
  email: 'harsh.k.chauhan@nuv.ac.in',
  altEmail: 'haxshcr7@gmail.com',
  phone: '+91-9624212534',
  location: 'Vadodara, Gujarat, India',
  availability: 'Open to opportunities',
}

export interface SocialLink {
  label: string
  href: string
  icon: string
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/iharshcr7', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harsh-chauhan-96b0ba2b4/', icon: 'linkedin' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Harshscr7/', icon: 'code' },
  { label: 'Email', href: 'mailto:harsh.k.chauhan@nuv.ac.in', icon: 'mail' },
]
