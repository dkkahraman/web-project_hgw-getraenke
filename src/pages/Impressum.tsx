import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

/* ------------------------------------------------------------------ */
/*  Legal section data                                                 */
/* ------------------------------------------------------------------ */
const sections = [
  {
    title: 'Angaben gemäß § 5 TMG',
    content: ['HGW Getränke GmbH', 'Musterstraße 123', '20095 Hamburg'],
  },
  {
    title: 'Vertreten durch',
    content: ['Geschäftsführer: Max Mustermann'],
  },
  {
    title: 'Kontakt',
    content: [
      'Telefon: +49 170 1234567',
      'E-Mail: info@hgw-getraenke.de',
    ],
  },
  {
    title: 'Registereintrag',
    content: [
      'Eintragung im Handelsregister',
      'Registergericht: Amtsgericht Hamburg',
      'Handelsregisternummer: HRB 123456',
    ],
  },
  {
    title: 'Umsatzsteuer-ID',
    content: [
      'Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz: DE123456789',
    ],
  },
  {
    title: 'Streitschlichtung',
    content: [
      'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:',
    ],
    link: {
      text: 'https://ec.europa.eu/consumers/odr',
      href: 'https://ec.europa.eu/consumers/odr',
    },
    afterLink:
      'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
  },
]

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */
export default function Impressum() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      /* --- Header entrance --- */
      gsap.from('.imp-headline', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'expo.out',
        delay: 0.2,
      })

      /* --- Content block fade-up --- */
      gsap.from('.imp-content', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.imp-content',
          start: 'top 90%',
        },
      })
    },
    { scope: containerRef }
  )

  return (
    <div ref={containerRef}>
      {/* ============================================================ */}
      {/* SECTION 1 — Page Header                                       */}
      {/* ============================================================ */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          minHeight: '35vh',
          backgroundColor: '#0B0F2C',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 30%, rgba(107,26,46,0.15) 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 px-6 text-center" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
          <h1
            className="imp-headline font-playfair text-4xl font-bold sm:text-5xl"
            style={{
              color: '#F5F0EB',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            Impressum
          </h1>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2 — Legal Content                                     */}
      {/* ============================================================ */}
      <section
        style={{ backgroundColor: '#F5F0EB', padding: '120px 0 80px' }}
      >
        <div className="imp-content mx-auto max-w-[800px] px-6">
          {sections.map((section, idx) => (
            <div key={section.title}>
              {idx > 0 && (
                <div
                  className="my-8 w-full sm:my-10"
                  style={{
                    height: '1px',
                    backgroundColor: 'rgba(11,15,44,0.08)',
                  }}
                />
              )}
              <h2
                className="mb-4 font-playfair text-xl font-semibold sm:text-2xl"
                style={{
                  color: '#1A1A1A',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                }}
              >
                {section.title}
              </h2>
              <div className="flex flex-col gap-1">
                {section.content.map((line) => (
                  <p
                    key={line}
                    className="font-inter"
                    style={{ color: '#5C5C5C', lineHeight: 1.7 }}
                  >
                    {line}
                  </p>
                ))}
                {section.link && (
                  <p className="mt-1">
                    <a
                      href={section.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-inter underline transition-colors duration-200 hover:text-warm-gold"
                      style={{ color: '#0B0F2C' }}
                    >
                      {section.link.text}
                    </a>
                  </p>
                )}
                {section.afterLink && (
                  <p
                    className="mt-2 font-inter"
                    style={{ color: '#5C5C5C', lineHeight: 1.7 }}
                  >
                    {section.afterLink}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
