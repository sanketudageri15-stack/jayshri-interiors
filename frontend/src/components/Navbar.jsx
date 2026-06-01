import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, Menu } from 'lucide-react'

const links = [
  { to: '/',                 label: 'Home' },
  { to: '/about',            label: 'About' },
  { to: '/portfolio',        label: 'Portfolio' },
  { to: '/contact',          label: 'Contact' },
  { to: '/book-consultation', label: 'Book Now' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  const transparent = isHome && !scrolled
  const logoClass   = transparent ? 'navbar-logo navbar-logo-light' : 'navbar-logo'
  const linkClass   = transparent ? 'nav-link nav-link-light' : 'nav-link'
  const hamClass    = transparent ? 'hamburger hamburger-light' : 'hamburger'

  return (
    <>
      <nav className={`navbar ${scrolled || !isHome ? 'navbar-scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-inner">
            <Link to="/" className={logoClass}>
              Jayshri <span>Interiors</span>
            </Link>

            <div className="nav-links">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`${linkClass} ${location.pathname === l.to ? 'active' : ''}`}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <button
              className={hamClass}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <X size={28} />
        </button>
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`mobile-nav-link ${location.pathname === l.to ? 'active' : ''}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </>
  )
}
