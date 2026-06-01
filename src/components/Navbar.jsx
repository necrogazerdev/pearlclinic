import { useEffect, useState } from 'react'
import Logo from './Logo'

const links = [
  { href: '#about', label: 'Tentang Kami' },
  { href: '#kenapa', label: 'Keunggulan' },
  { href: '#dokter', label: 'Tim Dokter' },
  { href: '#booking', label: 'Booking' },
  { href: '#faq', label: 'FAQ' }
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar" aria-label="Main navigation">
        <Logo />

        <button
          className={`menu-toggle ${isOpen ? 'active' : ''}`}
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-panel ${isOpen ? 'open' : ''}`}>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a href="#booking" className="nav-cta" onClick={closeMenu}>Buat Janji</a>
        </div>
      </nav>
    </header>
  )
}
