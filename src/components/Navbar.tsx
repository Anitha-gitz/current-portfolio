import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { profileMeta } from '../data/portfolio'

const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'web-developer', label: 'Web Developer', href: '#web-developer' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const updateActiveOnScroll = () => {
      const scrollPosition = window.scrollY + 130
      let current = sections[0].id

      for (const section of sections) {
        if (section.offsetTop <= scrollPosition) {
          current = section.id
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60
      if (nearBottom) {
        current = sections[sections.length - 1].id
      }

      setActiveSection(current)
    }

    updateActiveOnScroll()
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true })
    window.addEventListener('resize', updateActiveOnScroll)

    return () => {
      window.removeEventListener('scroll', updateActiveOnScroll)
      window.removeEventListener('resize', updateActiveOnScroll)
    }
  }, [])

  const scrollToSection = (id: string, isMobile: boolean) => {
    setActiveSection(id)
    if (isMobile) {
      setMenuOpen(false)
    }

    const doScroll = () => {
      const target = document.getElementById(id)
      if (!target) return
      const header = document.querySelector('.navbar') as HTMLElement | null
      const headerHeight = header ? header.offsetHeight : 68
      const top =
        id === 'home'
          ? 0
          : target.getBoundingClientRect().top + window.scrollY - headerHeight + 1

      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth',
      })
    }

    if (isMobile) {
      window.setTimeout(doScroll, 220)
    } else {
      doScroll()
    }
  }

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
    isMobile = false,
  ) => {
    event.preventDefault()
    scrollToSection(id, isMobile)
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand with wine dot emblem */}
        <a
          href="#home"
          className="brand"
          onClick={(e) => handleLinkClick(e, 'home', menuOpen)}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">
            {profileMeta.brand}<span>.</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={activeSection === link.id ? 'active' : ''}
              aria-current={activeSection === link.id ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="nav-cta"
          onClick={(e) => handleLinkClick(e, 'contact')}
        >
          Let's Talk <ArrowUpRight size={15} />
        </a>

        {/* Mobile / tablet hamburger */}
        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile / tablet navigation dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-menu-panel"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
          >
            <div className="mobile-menu-inner">
              {navLinks.map((link, index) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={activeSection === link.id ? 'active' : ''}
                  aria-current={activeSection === link.id ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.id, true)}
                >
                  <span className="mobile-link-number">
                    0{index + 1}
                  </span>

                  <span className="mobile-link-label">
                    {link.label}
                  </span>

                  <ArrowUpRight size={17} />
                </a>
              ))}

              <div className="mobile-menu-footer">
                <span>LET'S BUILD SOMETHING TOGETHER</span>
                <span>© 2026 {profileMeta.displayFullName.toUpperCase()}</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
