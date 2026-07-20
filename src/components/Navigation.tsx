import { useEffect, useState, type MouseEvent } from 'react'
import { motion, type Variants } from 'framer-motion'

const LINKS = [
  { label: 'Vision', href: '#vision' },
  { label: 'Current Study', href: '#current-study' },
  { label: 'Prototypes', href: '#prototypes' },
  { label: 'PhD Direction', href: '#phd-direction' },
  { label: 'Journey', href: '#journey' },
  { label: 'CV', href: '#cv', document: true },
  { label: 'Contact', href: '#contact' },
] as const

type NavigationProps = {
  reducedMotion: boolean
}

const navVariants: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.18 },
  },
}

function handleNavClick(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
  closeMenu?: () => void,
) {
  closeMenu?.()

  if (href === '#vision') {
    event.preventDefault()
    document.getElementById('vision')?.scrollIntoView({ behavior: 'smooth' })
    return
  }

  if (href === '#origin') {
    event.preventDefault()
    document.getElementById('origin')?.scrollIntoView({ behavior: 'smooth' })
    return
  }

  event.preventDefault()
}

export function Navigation({ reducedMotion }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const updateTheme = () => {
      const hero = document.getElementById('home')
      if (!hero) {
        setDark(window.scrollY > window.innerHeight * 0.7)
        return
      }
      const bottom = hero.getBoundingClientRect().bottom
      setDark(bottom < 96)
    }

    updateTheme()
    window.addEventListener('scroll', updateTheme, { passive: true })
    window.addEventListener('resize', updateTheme)
    return () => {
      window.removeEventListener('scroll', updateTheme)
      window.removeEventListener('resize', updateTheme)
    }
  }, [])

  return (
    <motion.header
      className={`hero-nav${dark ? ' hero-nav--dark' : ''}`}
      initial={reducedMotion ? false : 'hidden'}
      animate="visible"
      variants={reducedMotion ? undefined : navVariants}
    >
      <a
        className="hero-nav__brand"
        href="#home"
        onClick={(event) => {
          event.preventDefault()
          window.scrollTo({ top: 0, behavior: 'smooth' })
          setMenuOpen(false)
        }}
        aria-label="Lu Wei — PhD research portfolio home"
      >
        <span className="hero-nav__brand-name">Lu Wei</span>
        <span className="hero-nav__brand-role">
          HCI &amp; AI-Native Games Researcher
        </span>
      </a>

      <button
        type="button"
        className="hero-nav__toggle"
        aria-expanded={menuOpen}
        aria-controls="hero-nav-menu"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="hero-nav__toggle-icon" aria-hidden="true" />
      </button>

      <nav aria-label="Primary">
        <ul
          id="hero-nav-menu"
          className={`hero-nav__links${menuOpen ? ' is-open' : ''}`}
        >
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                className={
                  'document' in link && link.document
                    ? 'hero-nav__link hero-nav__link--cv'
                    : 'hero-nav__link'
                }
                href={link.href}
                onClick={(event) =>
                  handleNavClick(event, link.href, () => setMenuOpen(false))
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}
