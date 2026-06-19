import { useRef, useState, useCallback, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

/* ------------------------------------------------------------------ */
/*  Section data                                                       */
/* ------------------------------------------------------------------ */
interface PrivacySection {
  id: string
  title: string
  content: string[]
}

const privacySections: PrivacySection[] = [
  {
    id: 'einleitung',
    title: 'Einleitung',
    content: [
      'Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Wir verarbeiten Ihre Daten daher ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, TKG 2003).',
      'In dieser Datenschutzerklärung informieren wir Sie über die wichtigsten Aspekte der Datenverarbeitung im Rahmen unserer Website.',
    ],
  },
  {
    id: 'verantwortlicher',
    title: 'Verantwortlicher',
    content: [
      'HGW Getränke GmbH',
      'Musterstraße 123',
      '20095 Hamburg',
      '',
      'E-Mail: info@hgw-getraenke.de',
      'Telefon: +49 170 1234567',
    ],
  },
  {
    id: 'erhebung',
    title: 'Erhebung und Verarbeitung personenbezogener Daten',
    content: [
      'Wir erheben und verarbeiten personenbezogene Daten, die Sie uns aktiv mitteilen (z.B. über Kontaktformular, E-Mail, Telefon oder WhatsApp).',
      'Diese Daten umfassen insbesondere: Name, Kontaktdaten (E-Mail-Adresse, Telefonnummer), Inhalte Ihrer Anfrage sowie Metadaten der Kommunikation.',
    ],
  },
  {
    id: 'kontaktformular',
    title: 'Kontaktformular',
    content: [
      'Wenn Sie uns über das Kontaktformular kontaktieren, speichern wir Ihre Angaben zur Bearbeitung Ihrer Anfrage.',
      'Die im Kontaktformular erhobenen Daten werden ausschließlich für die Bearbeitung Ihrer konkreten Anfrage verwendet und nach deren Abschluss gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.',
    ],
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp-Kontakt',
    content: [
      'Bei Kontaktaufnahme über WhatsApp werden die übermittelten Daten zur Bearbeitung Ihrer Anfrage gespeichert.',
      'Bitte beachten Sie, dass WhatsApp ein Dienst von Meta Platforms Ireland Ltd. ist. Die Datenübertragung erfolgt gemäß den Datenschutzbestimmungen von WhatsApp.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies',
    content: [
      'Unsere Website verwendet nur technisch notwendige Cookies. Diese sind für den Betrieb der Website erforderlich.',
      'Technisch notwendige Cookies werden auf Basis unseres berechtigten Interesses gemäß Art. 6 Abs. 1 lit. f DSGVO gesetzt und ermöglichen grundlegende Funktionen der Website.',
    ],
  },
  {
    id: 'webanalyse',
    title: 'Web-Analyse',
    content: [
      'Wir verwenden keine Analyse-Tools von Drittanbietern. Es findet kein Tracking Ihres Nutzerverhaltens auf unserer Website statt.',
    ],
  },
  {
    id: 'rechte',
    title: 'Ihre Rechte',
    content: [
      'Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerruf und Widerspruch zu.',
      'Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt oder Ihre datenschutzrechtlichen Ansprüche sonst in einer Weise verletzt worden sind, können Sie sich bei der zuständigen Aufsichtsbehörde beschweren.',
    ],
  },
  {
    id: 'speicherung',
    title: 'Dauer der Datenspeicherung',
    content: [
      'Wir speichern Ihre Daten nur so lange, wie dies für die Bearbeitung Ihrer Anfrage erforderlich ist.',
      'Sobald der Zweck der Speicherung entfällt und keine gesetzlichen Aufbewahrungspflichten bestehen, werden Ihre Daten gelöscht.',
    ],
  },
  {
    id: 'sicherheit',
    title: 'Datensicherheit',
    content: [
      'Wir verwenden geeignete technische und organisatorische Sicherheitsmaßnahmen zum Schutz Ihrer Daten.',
      'Unsere Website nutzt SSL/TLS-Verschlüsselung, um die Übertragung Ihrer Daten sicher zu gestalten.',
    ],
  },
  {
    id: 'aenderungen',
    title: 'Änderungen der Datenschutzerklärung',
    content: [
      'Wir behalten uns vor, diese Datenschutzerklärung gelegentlich anzupassen, um sie an aktuelle rechtliche Anforderungen oder an Änderungen unserer Leistungen anzupassen.',
      'Die jeweils aktuelle Version gilt für Ihren Besuch.',
    ],
  },
]

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */
export default function Datenschutz() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<string>(privacySections[0].id)

  /* Scroll-spy: observe each section */
  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        setActiveId(entry.target.id)
        break
      }
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin: '-120px 0px -60% 0px',
      threshold: 0,
    })

    const ids = privacySections.map((s) => s.id)
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [handleIntersection])

  /* Smooth-scroll to section */
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 120
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  /* GSAP animations */
  useGSAP(
    () => {
      gsap.from('.ds-headline', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'expo.out',
        delay: 0.2,
      })
      gsap.from('.ds-subtext', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'expo.out',
        delay: 0.4,
      })
      gsap.from('.ds-sidebar', {
        x: -20,
        opacity: 0,
        duration: 0.5,
        ease: 'expo.out',
        delay: 0.2,
      })
      gsap.from('.ds-main-content', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'expo.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.ds-content-section',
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
            className="ds-headline font-playfair text-4xl font-bold sm:text-5xl"
            style={{
              color: '#F5F0EB',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            Datenschutz
          </h1>
          <p
            className="ds-subtext mx-auto mt-6 max-w-lg font-inter text-lg"
            style={{ color: 'rgba(245,240,235,0.7)', lineHeight: 1.6 }}
          >
            Datenschutzerklärung gemäß DSGVO
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2 — Content with Sidebar                              */}
      {/* ============================================================ */}
      <section
        className="ds-content-section"
        style={{ backgroundColor: '#F5F0EB', padding: '120px 0 80px' }}
      >
        <div className="mx-auto flex max-w-container flex-col gap-10 px-6 lg:flex-row lg:px-12">
          {/* --- Sticky Sidebar (Desktop) --- */}
          <aside className="ds-sidebar hidden lg:block lg:w-[280px] lg:flex-shrink-0">
            <div
              className="sticky"
              style={{ top: '100px' }}
            >
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(11,15,44,0.08)',
                  borderRadius: '16px',
                  padding: '24px',
                  boxShadow: '0 4px 20px rgba(11,15,44,0.04)',
                }}
              >
                <h3
                  className="mb-3 border-b pb-2 font-inter text-base font-semibold"
                  style={{
                    color: '#1A1A1A',
                    borderColor: 'rgba(11,15,44,0.08)',
                  }}
                >
                  Inhalt
                </h3>
                <nav className="flex flex-col">
                  {privacySections.map((section) => {
                    const isActive = activeId === section.id
                    return (
                      <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className="text-left font-inter text-sm transition-all duration-200"
                        style={{
                          padding: '8px 0',
                          paddingLeft: isActive ? '12px' : '0px',
                          color: isActive ? '#0B0F2C' : '#5C5C5C',
                          fontWeight: isActive ? 500 : 400,
                          borderLeft: isActive
                            ? '2px solid #C5A55A'
                            : '2px solid transparent',
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.color = '#0B0F2C'
                            e.currentTarget.style.paddingLeft = '8px'
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.color = '#5C5C5C'
                            e.currentTarget.style.paddingLeft = '0px'
                          }
                        }}
                      >
                        {section.title}
                      </button>
                    )
                  })}
                </nav>
              </div>
            </div>
          </aside>

          {/* --- Mobile TOC (collapsible placeholder — simple list) --- */}
          <div className="lg:hidden">
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(11,15,44,0.08)',
                borderRadius: '16px',
                padding: '20px',
              }}
            >
              <h3
                className="mb-2 font-inter text-base font-semibold"
                style={{ color: '#1A1A1A' }}
              >
                Inhalt
              </h3>
              <div className="flex flex-wrap gap-2">
                {privacySections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="rounded-full px-3 py-1 font-inter text-xs transition-colors duration-200"
                    style={{
                      backgroundColor:
                        activeId === section.id
                          ? '#0B0F2C'
                          : 'rgba(11,15,44,0.05)',
                      color:
                        activeId === section.id ? '#F5F0EB' : '#5C5C5C',
                    }}
                  >
                    {section.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* --- Main Content --- */}
          <div className="ds-main-content min-w-0 flex-1">
            <div className="mx-auto max-w-[720px]">
              {privacySections.map((section, idx) => (
                <article
                  key={section.id}
                  id={section.id}
                  style={{
                    scrollMarginTop: '120px',
                    marginTop: idx === 0 ? 0 : '48px',
                  }}
                >
                  <h2
                    className="mb-4 font-playfair text-xl font-semibold sm:text-2xl"
                    style={{
                      color: '#0B0F2C',
                      lineHeight: 1.15,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {idx + 1}. {section.title}
                  </h2>
                  <div className="flex flex-col gap-3">
                    {section.content.map((paragraph, pIdx) =>
                      paragraph === '' ? (
                        <div key={pIdx} className="h-2" />
                      ) : (
                        <p
                          key={pIdx}
                          className="font-inter"
                          style={{
                            color: '#5C5C5C',
                            lineHeight: 1.75,
                          }}
                        >
                          {paragraph}
                        </p>
                      )
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
