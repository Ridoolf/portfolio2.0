import { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import './Header.css'
import LogoBadge from '../LogoBadge/LogoBadge'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <div className={`nav-bubble ${menuOpen ? 'menu-open' : ''}`}>
          <LogoBadge />

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

          <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
            <a href="#sobre-mi" className="nav-link" onClick={closeMenu}>Sobre mí</a>
            <a href="#proyectos" className="nav-link" onClick={closeMenu}>Proyectos</a>
            <a href="#skills" className="nav-link" onClick={closeMenu}>Skills</a>
            <a href="#contacto" className="nav-link" onClick={closeMenu}>Contacto</a>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header