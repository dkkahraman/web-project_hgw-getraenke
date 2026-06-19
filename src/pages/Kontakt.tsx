import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Phone, Mail } from 'lucide-react'
import WhatsAppButton from '@/components/WhatsAppButton'

gsap.registerPlugin(ScrollTrigger)

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const phoneNumber = '+49 170 1234567'
const phoneNumberLink = '+491701234567'
const emailAddress = 'info@hgw-getraenke.de'

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export default function Kontakt() {
  const headerRef = useRef<HTMLDivElement>(null)
  const methodsRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  const [formData, setFormData] = useState({
    name: '',
    betrieb: '',
    email: '',
    telefon: '',
    nachricht: '',
  })

  /* Page load header animation */
  useGSAP(() => {
    if (!headerRef.current) return
    const tl = gsap.timeline({
      defaults: { ease: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    })

    tl.from(headerRef.current!.querySelectorAll('.header-eyebrow'), {
      opacity: 0,
      duration: 0.4,
    })
      .from(
        headerRef.current!.querySelectorAll('.header-headline'),
        { opacity: 0, y: 30, duration: 0.6 },
        '-=0.1',
      )
      .from(
        headerRef.current!.querySelectorAll('.header-subtext'),
        { opacity: 0, y: 20, duration: 0.5 },
        '-=0.2',
      )
  }, { scope: headerRef })

  /* Contact methods staggered reveal */
  useGSAP(() => {
    if (!methodsRef.current) return

    const whatsappCard = methodsRef.current!.querySelector('.whatsapp-card')
    const otherCards = methodsRef.current!.querySelectorAll('.contact-card')

    if (whatsappCard) {
      gsap.from(whatsappCard, {
        scale: 0.95,
        opacity: 0,
        duration: 0.8,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        scrollTrigger: {
          trigger: methodsRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    }

    gsap.from(otherCards, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: methodsRef.current,
        start: 'top 85%',
        once: true,
      },
    })
  }, { scope: methodsRef })

  /* Form reveal */
  useGSAP(() => {
    if (!formRef.current) return

    gsap.from(formRef.current!.querySelectorAll('.form-content'), {
      y: 40,
      opacity: 0,
      duration: 0.7,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: formRef.current,
        start: 'top 80%',
        once: true,
      },
    })

    const fields = formRef.current!.querySelectorAll('.form-field')
    gsap.from(fields, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: formRef.current,
        start: 'top 75%',
        once: true,
      },
    })
  }, { scope: formRef })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  /* Shared input styles */
  const inputBaseStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(245,240,235,0.12)',
    borderRadius: '12px',
    padding: '14px 18px',
    color: '#F5F0EB',
    fontSize: '1rem',
    lineHeight: 1.6,
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    width: '100%',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#F5F0EB',
    marginBottom: '6px',
    display: 'block',
    fontFamily: 'Inter, system-ui, sans-serif',
  }

  return (
    <>
      {/* ========== SECTION 1: PAGE HEADER ========== */}
      <section
        ref={headerRef}
        className="relative flex items-center justify-center bg-navy"
        style={{
          minHeight: '45vh',
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(107,26,46,0.2) 0%, transparent 60%), #0B0F2C',
        }}
      >
        <div className="mx-auto max-w-container px-6 py-32 text-center lg:px-12">
          <p
            className="header-eyebrow mb-6 font-inter text-xs font-medium uppercase tracking-[0.08em]"
            style={{ color: '#C5A55A' }}
          >
            KONTAKT
          </p>
          <h1
            className="header-headline mb-6 font-playfair font-bold"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#F5F0EB',
            }}
          >
            Schreiben Sie uns
          </h1>
          <p
            className="header-subtext mx-auto max-w-[520px] font-inter"
            style={{
              fontSize: '1.125rem',
              lineHeight: 1.6,
              color: 'rgba(245,240,235,0.8)',
            }}
          >
            Per WhatsApp, Telefon oder E-Mail — wir sind für Sie da und
            antworten schnell.
          </p>
        </div>
      </section>

      {/* ========== SECTION 2: CONTACT METHODS ========== */}
      <section className="bg-off-white" style={{ padding: '120px 0' }}>
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <div
            ref={methodsRef}
            className="grid grid-cols-1 gap-8 lg:grid-cols-3"
          >
            {/* WhatsApp Card (Featured) */}
            <div
              className="whatsapp-card group relative flex flex-col lg:col-span-1"
              style={{
                background:
                  'linear-gradient(135deg, #0B0F2C 0%, #6B1A2E 100%)',
                borderRadius: '24px',
                padding: '64px 48px',
                border: '2px solid #C5A55A',
                transition:
                  'transform 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              {/* WhatsApp SVG icon */}
              <svg
                className="mb-6"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="white"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>

              <p
                className="mb-2 font-inter text-xs font-medium uppercase tracking-[0.08em]"
                style={{ color: '#C5A55A' }}
              >
                SCHNELLSTER WEG
              </p>

              <h3
                className="mb-2 font-playfair"
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  color: '#F5F0EB',
                  fontWeight: 600,
                }}
              >
                WhatsApp
              </h3>

              <p
                className="mb-8 font-inter"
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  color: 'rgba(245,240,235,0.8)',
                }}
              >
                Schreiben Sie uns direkt — wir antworten in der Regel innerhalb
                von 2 Stunden.
              </p>

              <div className="mt-auto">
                <WhatsAppButton
                  message="Hallo HGW Getränke, ich möchte ein Angebot anfragen für mein Lokal in Hamburg."
                  size="large"
                  className="w-full justify-center"
                >
                  WhatsApp-Nachricht senden
                </WhatsAppButton>
                <p
                  className="mt-3 text-center font-inter"
                  style={{
                    fontSize: '0.875rem',
                    color: 'rgba(245,240,235,0.5)',
                  }}
                >
                  Vorausgefüllt: Angebotsanfrage
                </p>
              </div>
            </div>

            {/* Telefon Card */}
            <div
              className="contact-card group bg-white"
              style={{
                borderRadius: '24px',
                border: '1px solid rgba(11,15,44,0.08)',
                padding: '64px 48px',
                transition:
                  'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
              }}
            >
              <div
                className="mb-6 flex h-10 w-10 items-center justify-center"
                style={{
                  borderRadius: '50%',
                  backgroundColor: '#0B0F2C',
                }}
              >
                <Phone size={20} className="text-white" />
              </div>

              <h3
                className="mb-2 font-playfair"
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  color: '#1A1A1A',
                  fontWeight: 600,
                }}
              >
                Telefon
              </h3>

              <p
                className="mb-6 font-inter"
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  color: '#5C5C5C',
                }}
              >
                Rufen Sie uns an — wir beraten Sie gerne persönlich.
              </p>

              <a
                href={`tel:${phoneNumberLink}`}
                className="mb-2 inline-block font-inter font-semibold"
                style={{
                  fontSize: '1.125rem',
                  color: '#0B0F2C',
                }}
              >
                {phoneNumber}
              </a>

              <p
                className="font-inter"
                style={{
                  fontSize: '0.875rem',
                  color: '#5C5C5C',
                  marginTop: '8px',
                }}
              >
                Mo–Fr: 08:00–18:00 Uhr
              </p>
            </div>

            {/* E-Mail Card */}
            <div
              className="contact-card group bg-white"
              style={{
                borderRadius: '24px',
                border: '1px solid rgba(11,15,44,0.08)',
                padding: '64px 48px',
                transition:
                  'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
              }}
            >
              <div
                className="mb-6 flex h-10 w-10 items-center justify-center"
                style={{
                  borderRadius: '50%',
                  backgroundColor: '#0B0F2C',
                }}
              >
                <Mail size={20} className="text-white" />
              </div>

              <h3
                className="mb-2 font-playfair"
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  color: '#1A1A1A',
                  fontWeight: 600,
                }}
              >
                E-Mail
              </h3>

              <p
                className="mb-6 font-inter"
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  color: '#5C5C5C',
                }}
              >
                Schreiben Sie uns — wir antworten werktags innerhalb von 24
                Stunden.
              </p>

              <a
                href={`mailto:${emailAddress}`}
                className="mb-2 inline-block break-all font-inter font-semibold"
                style={{
                  fontSize: '1.125rem',
                  color: '#0B0F2C',
                }}
              >
                {emailAddress}
              </a>

              <p
                className="font-inter"
                style={{
                  fontSize: '0.875rem',
                  color: '#5C5C5C',
                  marginTop: '8px',
                }}
              >
                Antwortzeit: &lt; 24h (werktags)
              </p>
            </div>
          </div>

          {/* Hover styles for contact cards */}
          <style>{`
            .contact-card:hover {
              transform: translateY(-8px);
              box-shadow: 0 24px 48px rgba(11,15,44,0.08);
              border-color: #C5A55A !important;
            }
            .whatsapp-card:hover {
              transform: translateY(-6px);
              box-shadow: 0 24px 48px rgba(11,15,44,0.2);
            }
          `}</style>
        </div>
      </section>

      {/* ========== SECTION 3: CONTACT FORM ========== */}
      <section
        ref={formRef}
        className="bg-navy"
        style={{ padding: '120px 0' }}
      >
        <div className="form-content mx-auto max-w-[640px] px-6 lg:px-12">
          {/* Header */}
          <p
            className="mb-6 text-center font-inter text-xs font-medium uppercase tracking-[0.08em]"
            style={{ color: '#C5A55A' }}
          >
            ODER SCHREIBEN SIE UNS
          </p>
          <h2
            className="mb-2 text-center font-playfair font-semibold"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.25rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: '#F5F0EB',
            }}
          >
            Kontaktformular
          </h2>
          <p
            className="mx-auto mb-12 max-w-[480px] text-center font-inter"
            style={{
              fontSize: '1.125rem',
              lineHeight: 1.6,
              color: 'rgba(245,240,235,0.7)',
            }}
          >
            Füllen Sie das Formular aus — wir melden uns bei Ihnen.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Name */}
            <div className="form-field">
              <label htmlFor="name" style={labelStyle}>
                Name <span style={{ color: '#C5A55A' }}>*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Ihr Name"
                value={formData.name}
                onChange={handleChange}
                className="focus:border-warm-gold focus:shadow-[0_0_0_3px_rgba(197,165,90,0.15)]"
                style={inputBaseStyle}
              />
            </div>

            {/* Betrieb */}
            <div className="form-field">
              <label htmlFor="betrieb" style={labelStyle}>
                Betriebsname
              </label>
              <input
                id="betrieb"
                name="betrieb"
                type="text"
                placeholder="Name Ihres Betriebs (Restaurant, Bar, Hotel...)"
                value={formData.betrieb}
                onChange={handleChange}
                className="focus:border-warm-gold focus:shadow-[0_0_0_3px_rgba(197,165,90,0.15)]"
                style={inputBaseStyle}
              />
            </div>

            {/* E-Mail & Telefon row */}
            <div className="form-field grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="email" style={labelStyle}>
                  E-Mail <span style={{ color: '#C5A55A' }}>*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="ihre@email.de"
                  value={formData.email}
                  onChange={handleChange}
                  className="focus:border-warm-gold focus:shadow-[0_0_0_3px_rgba(197,165,90,0.15)]"
                  style={inputBaseStyle}
                />
              </div>
              <div>
                <label htmlFor="telefon" style={labelStyle}>
                  Telefon
                </label>
                <input
                  id="telefon"
                  name="telefon"
                  type="tel"
                  placeholder="Ihre Telefonnummer"
                  value={formData.telefon}
                  onChange={handleChange}
                  className="focus:border-warm-gold focus:shadow-[0_0_0_3px_rgba(197,165,90,0.15)]"
                  style={inputBaseStyle}
                />
              </div>
            </div>

            {/* Nachricht */}
            <div className="form-field">
              <label htmlFor="nachricht" style={labelStyle}>
                Nachricht <span style={{ color: '#C5A55A' }}>*</span>
              </label>
              <textarea
                id="nachricht"
                name="nachricht"
                required
                placeholder="Ihre Nachricht — z.B. Welche Getränke benötigen Sie? Wie groß ist Ihr Betrieb?"
                value={formData.nachricht}
                onChange={handleChange}
                className="focus:border-warm-gold focus:shadow-[0_0_0_3px_rgba(197,165,90,0.15)] resize-y"
                style={{
                  ...inputBaseStyle,
                  minHeight: '140px',
                }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="form-field mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-warm-gold px-8 py-4 font-inter text-base font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy hover:text-white hover:shadow-lg"
              style={{ borderRadius: '50px', height: '60px' }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Nachricht senden
            </button>
          </form>

          {/* Privacy note */}
          <p
            className="mt-6 text-center font-inter"
            style={{
              fontSize: '0.875rem',
              color: 'rgba(245,240,235,0.5)',
            }}
          >
            Ihre Daten werden gemäß unserer{' '}
            <a
              href="/datenschutz"
              className="underline transition-colors duration-200 hover:no-underline"
              style={{ color: '#C5A55A' }}
            >
              Datenschutzerklärung
            </a>{' '}
            verarbeitet.
          </p>
        </div>

        {/* Focus styles for form inputs */}
        <style>{`
          input:focus, textarea:focus {
            border-color: #C5A55A !important;
            box-shadow: 0 0 0 3px rgba(197,165,90,0.15) !important;
          }
          input::placeholder, textarea::placeholder {
            color: rgba(245,240,235,0.4);
          }
        `}</style>
      </section>
    </>
  )
}
