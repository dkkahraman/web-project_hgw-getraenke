import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Start', path: '/' },
  { label: 'Sortiment', path: '/sortiment' },
  { label: 'Über uns', path: '/ueber-uns' },
  { label: 'Kontakt', path: '/kontakt' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={{
          height: '72px',
          backgroundColor: scrolled ? 'rgba(11,15,44,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
      >
        <div className="mx-auto flex h-full max-w-container items-center justify-between px-6 lg:px-12">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="/hgw-logo.png"
              alt="HGW Getränke GmbH"
              className="h-9 w-auto"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative font-inter text-[0.9375rem] tracking-[0.01em] transition-colors duration-300 hover:text-warm-gold"
                style={{
                  color: location.pathname === link.path
                    ? '#C5A55A'
                    : '#F5F0EB',
                }}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-warm-gold" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="https://wa.me/491701234567"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-warm-gold px-7 py-3 font-inter text-sm font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy hover:text-white hover:shadow-lg lg:block"
            style={{ borderRadius: '50px', padding: '12px 28px' }}
          >
            Angebot anfragen
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center justify-center text-off-white lg:hidden"
            aria-label="Menü öffnen"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-navy transition-transform duration-300 lg:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <div className="flex h-16 items-center justify-between px-6">
          <Link to="/" className="flex items-center" onClick={() => setMobileOpen(false)}>
            <img
              src="/hgw-logo.png"
              alt="HGW Getränke GmbH"
              className="h-9 w-auto"
            />
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center text-off-white"
            aria-label="Menü schließen"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-8 pt-16">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="font-playfair text-2xl transition-colors duration-300 hover:text-warm-gold"
              style={{
                color: location.pathname === link.path
                  ? '#C5A55A'
                  : '#F5F0EB',
              }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/491701234567"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 rounded-full bg-warm-gold px-8 py-4 font-inter text-base font-semibold text-navy"
            style={{ borderRadius: '50px' }}
          >
            Angebot anfragen
          </a>
        </div>
      </div>
    </>
  )
}
