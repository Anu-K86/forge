import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container">
        <nav className="navbar" role="navigation" aria-label="Main navigation">
          <Link to="/" className="logo" onClick={closeMenu}>
            <span className="logo-text">Forge</span>
          </Link>

          <button
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            aria-controls="main-menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul
            id="main-menu"
            className={`nav-menu ${isMenuOpen ? 'active' : ''}`}
          >
            <li>
              <Link
                to="/"
                className={isActive('/') ? 'active' : ''}
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/company"
                className={isActive('/company') ? 'active' : ''}
                onClick={closeMenu}
              >
                Company
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={isActive('/contact') ? 'active' : ''}
                onClick={closeMenu}
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/client/login"
                className="nav-cta"
                onClick={closeMenu}
              >
                Client Login
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header

