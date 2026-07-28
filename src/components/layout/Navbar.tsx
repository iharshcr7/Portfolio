import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { cn } from '@/utils/cn'
import { Menu, X } from 'lucide-react'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { personalInfo } from '@/data/personal'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#achievements', label: 'Achievements' },
  { href: '/#contact', label: 'Contact' },
  { href: '/resume', label: 'Resume' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const scrollProgress = useScrollProgress()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    if (href.startsWith('/#')) {
      const id = href.substring(2)
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'glass border-b border-border/50'
          : 'bg-transparent'
      )}
    >
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-border/50">
        <div
          className="h-full bg-gradient-to-r from-primary via-secondary to-primary transition-all duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      <nav className="container-max flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="font-heading text-xl font-bold tracking-tight"
          onClick={() => handleNavClick('/')}
        >
          <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => handleNavClick(link.href)}
              className={cn(
                'text-sm font-medium transition-colors duration-200',
                location.pathname === link.href
                  ? 'text-foreground'
                  : 'text-muted hover:text-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-muted hover:text-foreground transition-colors"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden glass border-t border-border/50">
          <div className="container-max px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => handleNavClick(link.href)}
                className={cn(
                  'px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200',
                  location.pathname === link.href
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted hover:text-foreground hover:bg-surface-hover'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
