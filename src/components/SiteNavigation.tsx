import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import BrandMark from './BrandMark'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Our process' },
  { href: '#contact', label: 'Contact' },
]

function SiteNavigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-is-open' : ''}`}
    >
      <div className="nav-inner">
        <a
          aria-label="Native Solutions home"
          className="brand-lockup"
          href="#top"
          onClick={closeMenu}
        >
          <BrandMark className="brand-mark" />
          <span className="brand-name">
            <span>Native</span>
            <span>Solutions</span>
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          {links.map(({ href, label }) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a
            className="nav-project-mobile"
            href="#contact"
            onClick={closeMenu}
          >
            Start a project <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </nav>

        <a className="nav-project magnetic" data-magnetic href="#contact">
          Start a project <ArrowUpRight aria-hidden="true" size={16} />
        </a>
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  )
}

export default SiteNavigation
