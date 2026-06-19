import { Link } from 'react-router'
import { Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy text-text-on-dark" style={{ padding: '80px 0 40px' }}>
      <div className="mx-auto max-w-container px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & Tagline */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center">
              <img
                src="/hgw-logo.png"
                alt="HGW Getränke GmbH"
                className="h-16 w-auto"
              />
            </Link>
            <p className="font-inter text-sm leading-relaxed text-off-white/70">
              Ihr zuverlässiger Getränkepartner in Hamburg
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="tel:+491701234567"
                className="text-off-white transition-colors duration-300 hover:text-warm-gold"
                aria-label="Anrufen"
              >
                <Phone size={20} />
              </a>
              <a
                href="https://wa.me/491701234567"
                target="_blank"
                rel="noopener noreferrer"
                className="text-off-white transition-colors duration-300 hover:text-warm-gold"
                aria-label="WhatsApp"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="mailto:info@hgw-getraenke.de"
                className="text-off-white transition-colors duration-300 hover:text-warm-gold"
                aria-label="E-Mail"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="mb-4 font-inter text-sm font-semibold uppercase tracking-wider text-warm-gold">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  to="/"
                  className="font-inter text-sm text-off-white/80 transition-colors duration-300 hover:text-warm-gold"
                >
                  Start
                </Link>
              </li>
              <li>
                <Link
                  to="/sortiment"
                  className="font-inter text-sm text-off-white/80 transition-colors duration-300 hover:text-warm-gold"
                >
                  Sortiment
                </Link>
              </li>
              <li>
                <Link
                  to="/ueber-uns"
                  className="font-inter text-sm text-off-white/80 transition-colors duration-300 hover:text-warm-gold"
                >
                  Über uns
                </Link>
              </li>
              <li>
                <Link
                  to="/kontakt"
                  className="font-inter text-sm text-off-white/80 transition-colors duration-300 hover:text-warm-gold"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="mb-4 font-inter text-sm font-semibold uppercase tracking-wider text-warm-gold">
              Rechtliches
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  to="/impressum"
                  className="font-inter text-sm text-off-white/80 transition-colors duration-300 hover:text-warm-gold"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  to="/datenschutz"
                  className="font-inter text-sm text-off-white/80 transition-colors duration-300 hover:text-warm-gold"
                >
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="mb-4 font-inter text-sm font-semibold uppercase tracking-wider text-warm-gold">
              Kontakt
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2 font-inter text-sm text-off-white/80">
                <Phone size={16} className="text-warm-gold" />
                <a
                  href="tel:+491701234567"
                  className="transition-colors duration-300 hover:text-warm-gold"
                >
                  +49 170 1234567
                </a>
              </li>
              <li className="flex items-center gap-2 font-inter text-sm text-off-white/80">
                <Mail size={16} className="text-warm-gold" />
                <a
                  href="mailto:info@hgw-getraenke.de"
                  className="transition-colors duration-300 hover:text-warm-gold"
                >
                  info@hgw-getraenke.de
                </a>
              </li>
              <li className="font-inter text-sm text-off-white/80">
                Hamburg
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 border-t border-border-dark pt-6 text-center"
          style={{ borderColor: 'rgba(245,240,235,0.12)' }}
        >
          <p className="font-inter text-xs text-off-white/50">
            © 2025 HGW Getränke GmbH. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  )
}
