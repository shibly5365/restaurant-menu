import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { label: 'HOME', path: '/' },
    { label: 'MENU', path: '/menu' },
    { label: 'MAKE A RESERVATION', path: '#reservation' },
    { label: 'CONTACT US', path: '#contact' },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-deep">DEEP</span>
          <span className="logo-net">NET</span>
          <span className="logo-soft">SOFT</span>
        </Link>

        {/* Center Logo Icon */}
        <div className="navbar-center-logo">
          <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
            <polygon points="25,4 46,16 46,34 25,46 4,34 4,16" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
            <polygon points="25,10 40,19 40,31 25,40 10,31 10,19" fill="#c9a84c" opacity="0.15"/>
            <text x="25" y="30" textAnchor="middle" fill="#c9a84c" fontSize="14" fontFamily="Cinzel" fontWeight="700">D</text>
          </svg>
        </div>

        {/* Desktop Nav Links */}
        <div className="navbar-links">
          {navLinks.map(link => (
            <Link
              key={link.label}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={mobileOpen ? 'open' : ''} />
          <span className={mobileOpen ? 'open' : ''} />
          <span className={mobileOpen ? 'open' : ''} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          {navLinks.map(link => (
            <Link
              key={link.label}
              to={link.path}
              className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
