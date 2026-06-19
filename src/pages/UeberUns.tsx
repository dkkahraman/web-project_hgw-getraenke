import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Handshake, MessageCircle, TrendingUp } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ------------------------------------------------------------------ */
/*  Count-up helper                                                    */
/* ------------------------------------------------------------------ */
function animateCounter(
  el: HTMLElement,
  target: number,
  suffix: string,
  duration: number
) {
  const obj = { val: 0 }
  gsap.to(obj, {
    val: target,
    duration,
    ease: 'expo.out',
    onUpdate() {
      el.textContent = Math.round(obj.val) + suffix
    },
  })
}

/* ------------------------------------------------------------------ */
/*  Value-card data                                                    */
/* ------------------------------------------------------------------ */
const values = [
  {
    icon: Handshake,
    title: 'Zuverlässigkeit',
    description:
      'Wir halten unsere Versprechen. Termintreue, konstante Qualität und transparente Kommunikation stehen bei uns an erster Stelle.',
  },
  {
    icon: MessageCircle,
    title: 'Direktheit',
    description:
      'Keine Umwege, keine versteckten Kosten. Sie wissen immer, was Sie bei uns bekommen — fair, ehrlich, unkompliziert.',
  },
  {
    icon: TrendingUp,
    title: 'Modernität',
    description:
      'Frisch gegründet, frisch gedacht. WhatsApp-Bestellung, schnelle Lieferung, digitale Kommunikation — so arbeitet ein Großhandel im 21. Jahrhundert.',
  },
]

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */
export default function UeberUns() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      /* --- Header entrance animations --- */
      gsap.from('.uu-eyebrow', {
        y: 20,
        opacity: 0,
        duration: 0.4,
        ease: 'expo.out',
        delay: 0.2,
      })
      gsap.from('.uu-headline', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'expo.out',
        delay: 0.3,
      })
      gsap.from('.uu-subtext', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'expo.out',
        delay: 0.5,
      })

      /* --- Story section --- */
      gsap.from('.uu-story-img', {
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.uu-story-section',
          start: 'top 80%',
        },
      })
      gsap.from('.uu-story-text', {
        x: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        delay: 0.15,
        scrollTrigger: {
          trigger: '.uu-story-section',
          start: 'top 80%',
        },
      })
      gsap.from('.uu-quote', {
        opacity: 0,
        duration: 0.5,
        delay: 0.4,
        scrollTrigger: {
          trigger: '.uu-story-section',
          start: 'top 80%',
        },
      })

      /* --- Values cards stagger --- */
      gsap.from('.uu-value-card', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'expo.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.uu-values-section',
          start: 'top 75%',
        },
      })

      /* --- Hamburg roots section --- */
      gsap.from('.uu-roots-text', {
        x: -30,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.uu-roots-section',
          start: 'top 75%',
        },
      })

      /* --- Stats count-up --- */
      const statEls = gsap.utils.toArray<HTMLElement>('.uu-stat-number')
      statEls.forEach((el) => {
        const raw = el.dataset.target ?? '0'
        const hasPlus = raw.includes('+')
        const target = parseInt(raw.replace(/[^0-9]/g, ''), 10)
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => animateCounter(el, target, hasPlus ? '+' : '', 1.2),
        })
      })

      gsap.from('.uu-roots-visual', {
        x: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.uu-roots-section',
          start: 'top 75%',
        },
      })

      /* --- CTA banner --- */
      gsap.from('.uu-cta-content', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.uu-cta-section',
          start: 'top 80%',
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
          minHeight: '55vh',
          backgroundColor: '#0B0F2C',
        }}
      >
        {/* Background skyline */}
        <img
          src="/hamburg-skyline.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12]"
          style={{ objectPosition: 'bottom' }}
        />
        {/* Radial gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 40%, rgba(107,26,46,0.15) 0%, transparent 60%)',
          }}
        />
        {/* Content */}
        <div className="relative z-10 px-6 text-center" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
          <p
            className="uu-eyebrow mb-6 font-inter text-xs font-medium uppercase tracking-[0.08em]"
            style={{ color: '#C5A55A' }}
          >
            Über uns
          </p>
          <h1
            className="uu-headline mx-auto max-w-4xl font-playfair text-4xl font-bold sm:text-5xl lg:text-6xl"
            style={{
              color: '#F5F0EB',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            Hamburg ist unser Zuhause.
            <br />
            Gastronomie ist unsere Leidenschaft.
          </h1>
          <p
            className="uu-subtext mx-auto mt-8 max-w-lg font-inter text-lg"
            style={{ color: 'rgba(245,240,235,0.8)', lineHeight: 1.6 }}
          >
            Seit 2023 beliefern wir Hamburgs Gastronomen mit Getränken — schnell,
            zuverlässig und persönlich.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2 — Our Story                                         */}
      {/* ============================================================ */}
      <section
        className="uu-story-section"
        style={{ backgroundColor: '#F5F0EB', padding: '120px 0' }}
      >
        <div className="mx-auto flex max-w-container flex-col items-center gap-12 px-6 lg:flex-row lg:px-12">
          {/* Left — Image */}
          <div className="uu-story-img w-full lg:w-1/2">
            <img
              src="/delivery-truck.jpg"
              alt="HGW Getränke Lieferwagen"
              className="h-auto w-full object-cover"
              style={{
                borderRadius: '20px',
                aspectRatio: '4/3',
                boxShadow: '0 20px 60px rgba(11,15,44,0.08)',
              }}
            />
          </div>

          {/* Right — Text */}
          <div className="uu-story-text w-full lg:w-1/2">
            <p
              className="mb-6 font-inter text-xs font-medium uppercase tracking-[0.08em]"
              style={{ color: '#C5A55A' }}
            >
              Unsere Geschichte
            </p>
            <h2
              className="mb-8 font-playfair text-3xl font-semibold sm:text-4xl"
              style={{
                color: '#1A1A1A',
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
              }}
            >
              Frisch gegründet. Mit Erfahrung.
            </h2>
            <p
              className="mb-6 font-inter text-lg"
              style={{ color: '#1A1A1A', lineHeight: 1.6 }}
            >
              HGW Getränke GmbH wurde 2023 in Hamburg gegründet — aus der
              Überzeugung, dass der Getränkegroßhandel moderner und näher am
              Kunden sein kann. Wir kennen die Herausforderungen der Gastronomie,
              weil wir täglich mit Restaurantbesitzern, Bar-Managern und Hoteliers
              sprechen.
            </p>
            <p
              className="mb-8 font-inter"
              style={{ color: '#5C5C5C', lineHeight: 1.6 }}
            >
              Unser Anspruch ist einfach: Wir liefern, was Sie brauchen, wann Sie
              es brauchen — ohne komplizierte Prozesse, ohne Wartezeiten. Direkt,
              persönlich, zuverlässig.
            </p>

            {/* Quote block */}
            <div
              className="uu-quote"
              style={{
                borderLeft: '3px solid #C5A55A',
                paddingLeft: '32px',
              }}
            >
              <p
                className="font-playfair text-xl italic sm:text-2xl"
                style={{ color: '#1A1A1A', lineHeight: 1.15, letterSpacing: '-0.02em' }}
              >
                Zuverlässigkeit ist keine Zukunftsvision — sie entsteht bei jedem
                einzelnen Auftrag, den wir erfüllen.
              </p>
              <p
                className="mt-4 font-inter text-sm"
                style={{ color: '#5C5C5C' }}
              >
                — Das HGW Team
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3 — Values & Principles                               */}
      {/* ============================================================ */}
      <section
        className="uu-values-section"
        style={{ backgroundColor: '#0B0F2C', padding: '120px 0' }}
      >
        <div className="mx-auto max-w-container px-6 lg:px-12">
          {/* Header */}
          <div className="mb-16 text-center">
            <p
              className="mb-6 font-inter text-xs font-medium uppercase tracking-[0.08em]"
              style={{ color: '#C5A55A' }}
            >
              Unsere Werte
            </p>
            <h2
              className="font-playfair text-3xl font-semibold sm:text-4xl"
              style={{
                color: '#F5F0EB',
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
              }}
            >
              Das steht hinter HGW
            </h2>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div
                  key={v.title}
                  className="uu-value-card"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(245,240,235,0.12)',
                    borderRadius: '20px',
                    padding: '48px 32px',
                  }}
                >
                  <Icon
                    size={40}
                    style={{ color: '#C5A55A', marginBottom: '24px' }}
                    strokeWidth={1.5}
                  />
                  <h3
                    className="mb-4 font-playfair text-xl font-semibold sm:text-2xl"
                    style={{
                      color: '#F5F0EB',
                      lineHeight: 1.15,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {v.title}
                  </h3>
                  <p
                    className="font-inter"
                    style={{
                      color: 'rgba(245,240,235,0.7)',
                      lineHeight: 1.6,
                    }}
                  >
                    {v.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4 — Hamburg Roots                                     */}
      {/* ============================================================ */}
      <section
        className="uu-roots-section"
        style={{ backgroundColor: '#F5F0EB', padding: '120px 0' }}
      >
        <div className="mx-auto flex max-w-container flex-col items-center gap-12 px-6 lg:flex-row lg:px-12">
          {/* Left — Text */}
          <div className="uu-roots-text w-full lg:w-[55%]">
            <p
              className="mb-6 font-inter text-xs font-medium uppercase tracking-[0.08em]"
              style={{ color: '#C5A55A' }}
            >
              Unsere Heimat
            </p>
            <h2
              className="mb-8 font-playfair text-3xl font-semibold sm:text-4xl"
              style={{
                color: '#1A1A1A',
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
              }}
            >
              Hamburg verstehen wir
            </h2>
            <p
              className="mb-6 font-inter text-lg"
              style={{ color: '#1A1A1A', lineHeight: 1.6 }}
            >
              Hamburg ist mehr als unser Standort — es ist unsere DNA. Wir kennen
              die Stadt, ihre Stadtteile, ihre Gastronomieszene. Von der Schanze
              bis nach Blankenese, von der HafenCity bis nach Bergedorf — wir
              liefern in jeden Winkel Hamburgs und der umliegenden Region.
            </p>
            <p
              className="mb-10 font-inter"
              style={{ color: '#5C5C5C', lineHeight: 1.6 }}
            >
              Unser Logo trägt das Hamburger Wappen — nicht als Dekoration,
              sondern als Versprechen: Wir sind Teil dieser Stadt und engagieren
              uns für ihre Gastronomen.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <div className="text-center sm:text-left">
                <p
                  className="uu-stat-number font-playfair text-3xl font-bold sm:text-4xl"
                  data-target="2023"
                  style={{ color: '#0B0F2C', lineHeight: 1.15 }}
                >
                  0
                </p>
                <p className="mt-1 font-inter text-sm" style={{ color: '#5C5C5C' }}>
                  Gegründet in Hamburg
                </p>
              </div>

              <div
                className="hidden h-12 w-px sm:block"
                style={{ backgroundColor: 'rgba(11,15,44,0.08)' }}
              />

              <div className="text-center sm:text-left">
                <p
                  className="uu-stat-number font-playfair text-3xl font-bold sm:text-4xl"
                  data-target="6+"
                  style={{ color: '#0B0F2C', lineHeight: 1.15 }}
                >
                  0
                </p>
                <p className="mt-1 font-inter text-sm" style={{ color: '#5C5C5C' }}>
                  Produktkategorien
                </p>
              </div>

              <div
                className="hidden h-12 w-px sm:block"
                style={{ backgroundColor: 'rgba(11,15,44,0.08)' }}
              />

              <div className="text-center sm:text-left">
                <p
                  className="uu-stat-number font-playfair text-3xl font-bold sm:text-4xl"
                  data-target="500+"
                  style={{ color: '#0B0F2C', lineHeight: 1.15 }}
                >
                  0
                </p>
                <p className="mt-1 font-inter text-sm" style={{ color: '#5C5C5C' }}>
                  Produkte im Sortiment
                </p>
              </div>
            </div>
          </div>

          {/* Right — Visual */}
          <div className="uu-roots-visual w-full lg:w-[45%]">
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: '20px', aspectRatio: '4/3' }}
            >
              <img
                src="/hamburg-skyline.jpg"
                alt="Hamburg Skyline"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(11,15,44,0.5) 0%, rgba(107,26,46,0.3) 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5 — CTA Banner                                        */}
      {/* ============================================================ */}
      <section
        className="uu-cta-section"
        style={{ backgroundColor: '#6B1A2E', padding: '80px 0' }}
      >
        <div className="uu-cta-content mx-auto max-w-container px-6 text-center lg:px-12">
          <h2
            className="mx-auto mb-6 max-w-xl font-playfair text-2xl font-semibold sm:text-3xl"
            style={{ color: '#F5F0EB', lineHeight: 1.15, letterSpacing: '-0.02em' }}
          >
            Werden Sie Teil der HGW-Familie
          </h2>
          <p
            className="mx-auto mb-10 max-w-lg font-inter text-lg"
            style={{ color: 'rgba(245,240,235,0.8)', lineHeight: 1.6 }}
          >
            Ob Restaurant, Bar, Hotel oder Café — wir freuen uns darauf, Sie
            kennenzulernen und Ihnen zu zeigen, was moderner Getränkegroßhandel
            bedeutet.
          </p>
          <a
            href="https://wa.me/491701234567?text=Hallo%20HGW%20Getränke%2C%20ich%20möchte%20ein%20Angebot%20anfragen%20für%20mein%20Lokal%20in%20Hamburg."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full font-inter text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            style={{
              backgroundColor: '#C5A55A',
              color: '#0B0F2C',
              padding: '14px 32px',
              borderRadius: '50px',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Kostenloses Angebot anfragen
          </a>
        </div>
      </section>
    </div>
  )
}
