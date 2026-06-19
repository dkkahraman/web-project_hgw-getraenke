import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  Truck,
  Package,
  Heart,
  Utensils,
  Wine,
  Hotel,
  Coffee,
  Store,
  Beer,
  GlassWater,
  ListFilter,
  MessageCircle,
  Zap,
  MapPin,
  Clock,
  ArrowRight,
  Plus,
  Minus,
} from 'lucide-react'
import BubbleOverlay from '@/components/BubbleOverlay'
import WhatsAppButton from '@/components/WhatsAppButton'
import ScrollReveal from '@/components/ScrollReveal'

gsap.registerPlugin(ScrollTrigger)

/* ───────────────────────── FAQ data ───────────────────────── */
const faqData = [
  {
    question: 'Gibt es einen Mindestbestellwert?',
    answer:
      'Ja, unser Mindestbestellwert beträgt 150 € netto. Darunter fallen keine Lieferkosten an — der Mindestbestellwert ist kostenlos im Preis inbegriffen.',
  },
  {
    question: 'Welches Liefergebiet decken Sie ab?',
    answer:
      'Wir liefern in ganz Hamburg und den umliegenden Landkreisen (Pinneberg, Stormarn, Herzogtum Lauenburg, Harburg). Fragen Sie uns gerne an, wenn Sie unsicher sind — wir finden eine Lösung.',
  },
  {
    question: 'Wie schnell ist die Lieferung?',
    answer:
      'Bei Standardbestellungen liefern wir innerhalb von 24–48 Stunden. Bei dringenden Anfragen rufen Sie uns an — wir prüfen, was möglich ist.',
  },
  {
    question: 'Welche Zahlungsmöglichkeiten gibt es?',
    answer:
      'Wir bieten Rechnung mit Zahlungsziel (14 Tage), Vorkasse und Lastschrift. Für Stammkunden besprechen wir gerne individuelle Konditionen.',
  },
  {
    question: 'Beliefern Sie auch private Kunden?',
    answer:
      'Unser Fokus liegt auf der Gastronomie und dem Gewerbe. Bei privaten Anfragen prüfen wir diese gerne im Einzelfall — schreiben Sie uns einfach.',
  },
]

/* ───────────────────────── FAQ Item ───────────────────────── */
function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  const answerRef = useRef<HTMLDivElement>(null)

  return (
    <div
      className="border-t"
      style={{ borderColor: 'rgba(11,15,44,0.08)' }}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-6 text-left"
      >
        <span className="font-inter text-lg font-medium text-text-primary pr-4">
          {question}
        </span>
        <span className="flex-shrink-0 text-navy transition-transform duration-300">
          {isOpen ? <Minus size={24} /> : <Plus size={24} />}
        </span>
      </button>
      <div
        ref={answerRef}
        className="overflow-hidden transition-all duration-400"
        style={{
          maxHeight: isOpen ? '300px' : '0',
          opacity: isOpen ? 1 : 0,
          transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)',
        }}
      >
        <p
          className="pb-6 font-inter text-base leading-relaxed text-text-secondary"
          style={{ maxWidth: '85%' }}
        >
          {answer}
        </p>
      </div>
    </div>
  )
}

/* ───────────────────────── HOME PAGE ───────────────────────── */
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const trustBarRef = useRef<HTMLDivElement>(null)
  const stepsLineRef = useRef<HTMLDivElement>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  /* Hero entrance animations */
  useGSAP(() => {
    if (!heroRef.current) return

    const tl = gsap.timeline({ defaults: { ease: 'cubic-bezier(0.16, 1, 0.3, 1)' } })

    tl.from('.hero-overline', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      delay: 0.3,
    })
      .from(
        '.hero-headline',
        { y: 40, opacity: 0, duration: 0.8 },
        '-=0.65'
      )
      .from(
        '.hero-subheadline',
        { y: 40, opacity: 0, duration: 0.8 },
        '-=0.65'
      )
      .from(
        '.hero-cta',
        { y: 40, opacity: 0, duration: 0.8 },
        '-=0.65'
      )
      .from(
        '.hero-wheel',
        { scale: 0.8, opacity: 0, duration: 1.2 },
        0.5
      )
  }, { scope: heroRef })

  /* Trust bar entrance */
  useGSAP(() => {
    if (!trustBarRef.current) return
    gsap.from(trustBarRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      delay: 1.4,
    })
  }, { scope: trustBarRef })

  /* Steps connecting line */
  useGSAP(() => {
    if (!stepsLineRef.current) return
    gsap.from(stepsLineRef.current, {
      scaleX: 0,
      duration: 0.8,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: stepsLineRef.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, { scope: stepsLineRef })

  /* Structured data for SEO */
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'HGW Getränke GmbH',
      description:
        'Ihr zuverlässiger Getränke-Großhandel in Hamburg. Bier, Softdrinks, Spirituosen, Wasser und mehr.',
      url: 'https://hgw-getraenke.de',
      telephone: '+49-170-1234567',
      email: 'info@hgw-getraenke.de',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hamburg',
        addressCountry: 'DE',
      },
      paymentAccepted: ['Rechnung', 'Vorkasse', 'Lastschrift'],
      currenciesAccepted: 'EUR',
      priceRange: '$$',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '18:00',
        },
      ],
    })
    document.head.appendChild(script)

    const faqScript = document.createElement('script')
    faqScript.type = 'application/ld+json'
    faqScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqData.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    })
    document.head.appendChild(faqScript)

    return () => {
      document.head.removeChild(script)
      document.head.removeChild(faqScript)
    }
  }, [])

  return (
    <div>
      {/* ═══════════════ SECTION 1: BEVERAGE HERO ═══════════════ */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100dvh] items-center overflow-hidden bg-navy"
      >
        {/* Background image with Ken Burns slow zoom */}
        <div className="absolute inset-0 z-[1] overflow-hidden">
          <img
            src="/hero-beer-macro.jpg"
            alt="Frisch gezapftes Bier — Getränke für Hamburgs Gastronomie"
            className="hero-bg-img h-full w-full object-cover"
            style={{
              animation: 'kenBurns 20s ease-in-out infinite alternate',
              transformOrigin: '60% 40%',
            }}
          />
        </div>

        {/* Rising bubble animation overlay */}
        <BubbleOverlay />

        {/* Gradient overlay for text readability */}
        <div
          className="pointer-events-none absolute inset-0 z-[3]"
          style={{
            background:
              'linear-gradient(to right, rgba(11,15,44,0.88) 0%, rgba(11,15,44,0.6) 45%, rgba(11,15,44,0.25) 70%, transparent 100%)',
          }}
        />
        {/* Bottom fade into next section */}
        <div
          className="absolute bottom-0 left-0 right-0 z-[3] h-32"
          style={{
            background: 'linear-gradient(to top, #0B0F2C, transparent)',
          }}
        />

        {/* Content */}
        <div className="relative z-[4] mx-auto flex w-full max-w-container flex-col items-center px-6 py-32 lg:px-12 lg:py-0">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="hero-overline mb-6 font-inter text-xs font-medium uppercase tracking-[0.12em] text-warm-gold">
              HGW Getränke GmbH
            </span>

            <h1
              className="hero-headline font-playfair text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-off-white"
              style={{ maxWidth: '600px' }}
            >
              Ihr zuverlässiger Getränkepartner in Hamburg
            </h1>

            <p
              className="hero-subheadline mt-8 font-inter text-lg leading-relaxed text-off-white/80"
              style={{ maxWidth: '480px' }}
            >
              Getränke-Großhandel für Restaurants, Bars, Hotels und Cafés in
              Hamburg und Umgebung. Schnelle Lieferung. Große Auswahl.
              Persönlicher Service.
            </p>

            <div className="hero-cta mt-12 flex flex-col items-center gap-3">
              <WhatsAppButton size="default" />
              <span className="font-inter text-sm text-off-white/50">
                oder rufen Sie an:{''}
                <a
                  href="tel:+491701234567"
                  className="ml-1 text-warm-gold underline underline-offset-2 transition-colors hover:text-white"
                >
                  +49 170 1234567
                </a>
              </span>
            </div>
          </div>
        </div>

        {/* Ken Burns CSS */}
        <style>{`
          @keyframes kenBurns {
            0% { transform: scale(1) translate(0, 0); }
            100% { transform: scale(1.08) translate(-1%, -1%); }
          }
        `}</style>
      </section>

      {/* ═══════════════ TRUST BAR ═══════════════ */}
      <section
        ref={trustBarRef}
        className="bg-burgundy"
        style={{ padding: '32px 0' }}
      >
        <div className="mx-auto flex max-w-container flex-col items-center justify-around gap-6 px-6 sm:flex-row lg:px-12">
          <div className="flex flex-col items-center gap-2">
            <Truck size={24} className="text-warm-gold" />
            <span className="font-inter text-base font-medium text-off-white">
              Schnelle Lieferung
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Package size={24} className="text-warm-gold" />
            <span className="font-inter text-base font-medium text-off-white">
              Große Auswahl
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Heart size={24} className="text-warm-gold" />
            <span className="font-inter text-base font-medium text-off-white">
              Persönlicher Service
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 2: FOR WHOM ═══════════════ */}
      <section
        className="bg-off-white"
        style={{ padding: 'clamp(80px, 10vw, 120px) 0' }}
      >
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <ScrollReveal>
            <p className="mb-6 text-center font-inter text-xs font-medium uppercase tracking-[0.08em] text-warm-gold">
              Für wen wir liefern
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mb-4 text-center font-playfair text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-text-primary">
              Bewirtung ist unsere Stärke
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mx-auto mb-16 text-center font-inter text-lg leading-relaxed text-text-secondary" style={{ maxWidth: '560px' }}>
              Wir beliefern gastronomische Betriebe in ganz Hamburg und Umgebung
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { icon: Utensils, label: 'Restaurant' },
              { icon: Wine, label: 'Bar' },
              { icon: Hotel, label: 'Hotel' },
              { icon: Coffee, label: 'Café' },
              { icon: Store, label: 'Imbiss' },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={0.12 * i}>
                <div className="flex flex-col items-center gap-3">
                  <div
                    className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 transition-colors duration-300 hover:border-warm-gold"
                    style={{ borderColor: 'rgba(11,15,44,0.08)' }}
                  >
                    <item.icon
                      size={28}
                      className="text-navy transition-colors duration-300 group-hover:text-warm-gold"
                    />
                  </div>
                  <span className="font-inter text-sm font-medium text-text-primary">
                    {item.label}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 3: SORTIMENT PREVIEW ═══════════════ */}
      <section
        className="bg-navy"
        style={{ padding: 'clamp(80px, 10vw, 120px) 0' }}
      >
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <ScrollReveal>
            <p className="mb-6 text-center font-inter text-xs font-medium uppercase tracking-[0.08em] text-warm-gold">
              Unsere Kategorien
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mb-4 text-center font-playfair text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-off-white">
              Alles aus einer Hand
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mx-auto mb-16 text-center font-inter text-lg leading-relaxed text-off-white/70" style={{ maxWidth: '560px' }}>
              Von Bier und Softdrinks über Spirituosen bis Wasser — wir haben Ihr Sortiment
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                icon: Beer,
                title: 'Bier',
                description:
                  'Regionale und nationale Biermarken für Ihre Gäste — vom Fass bis zur Flasche',
                image: '/sortiment-bier.jpg',
                link: '/sortiment#bier',
              },
              {
                icon: GlassWater,
                title: 'Softdrinks',
                description:
                  'Klassische Limonaden, Cola, Orangen- und Zitronengetränke',
                image: '/sortiment-softdrinks.jpg',
                link: '/sortiment#softdrinks',
              },
              {
                icon: Wine,
                title: 'Spirituosen',
                description:
                  'Whiskey, Vodka, Gin, Rum und mehr für Ihre Bar',
                image: '/sortiment-spirituosen.jpg',
                link: '/sortiment#spirituosen',
              },
            ].map((cat, i) => (
              <ScrollReveal key={cat.title} delay={0.15 * i}>
                <div
                  className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:border-warm-gold"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    borderColor: 'rgba(245,240,235,0.12)',
                  }}
                >
                  {/* Card image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                  </div>

                  {/* Card content */}
                  <div className="p-8">
                    <div
                      className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
                      style={{
                        background:
                          'linear-gradient(135deg, #0B0F2C, #6B1A2E)',
                      }}
                    >
                      <cat.icon size={28} className="text-white" />
                    </div>
                    <h3 className="mb-2 font-playfair text-2xl font-semibold text-off-white">
                      {cat.title}
                    </h3>
                    <p className="mb-4 font-inter text-sm leading-relaxed text-off-white/70">
                      {cat.description}
                    </p>
                    <Link
                      to={cat.link}
                      className="inline-flex items-center gap-2 font-inter text-sm font-medium text-warm-gold transition-all duration-300 hover:underline hover:underline-offset-4"
                    >
                      Mehr erfahren
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* "Alle Kategorien" CTA */}
          <ScrollReveal delay={0.4}>
            <div className="mt-12 flex justify-center">
              <Link
                to="/sortiment"
                className="inline-flex items-center gap-2 rounded-full border-2 border-off-white px-8 py-4 font-inter text-sm font-semibold text-off-white transition-all duration-300 hover:bg-off-white hover:text-navy"
                style={{ borderRadius: '50px' }}
              >
                Alle 6 Kategorien entdecken
                <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════ SECTION 4: 3-STEP PROCESS ═══════════════ */}
      <section
        className="bg-off-white"
        style={{ padding: 'clamp(80px, 10vw, 120px) 0' }}
      >
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <ScrollReveal>
            <p className="mb-6 text-center font-inter text-xs font-medium uppercase tracking-[0.08em] text-warm-gold">
              So einfach geht's
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mb-16 text-center font-playfair text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-text-primary">
              Getränke bestellen in 3 Schritten
            </h2>
          </ScrollReveal>

          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Connecting line (desktop) */}
            <div
              ref={stepsLineRef}
              className="absolute left-0 right-0 top-6 hidden h-0.5 origin-left md:block"
              style={{
                borderTop: '2px dashed rgba(11,15,44,0.08)',
                zIndex: 0,
              }}
            />

            {[
              {
                step: '01',
                icon: ListFilter,
                title: 'Sortiment wählen',
                description:
                  'Stöbern Sie durch unsere Kategorien und wählen Sie die Getränke für Ihren Betrieb',
              },
              {
                step: '02',
                icon: MessageCircle,
                title: 'Angebot anfragen',
                description:
                  'Schreiben Sie uns per WhatsApp oder rufen Sie an — wir erstellen Ihr individuelles Angebot',
              },
              {
                step: '03',
                icon: Truck,
                title: 'Lieferung erhalten',
                description:
                  'Wir liefern schnell und zuverlässig direkt an Ihre Tür in Hamburg und Umgebung',
              },
            ].map((s, i) => (
              <ScrollReveal key={s.step} delay={0.2 * i}>
                <div
                  className="relative z-10 flex flex-col items-center rounded-[20px] border bg-white p-10 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                  style={{
                    borderColor: 'rgba(11,15,44,0.08)',
                    padding: '40px 32px',
                  }}
                >
                  {/* Step badge */}
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-warm-gold">
                    <span className="font-playfair text-xl font-bold text-navy">
                      {s.step}
                    </span>
                  </div>

                  <div
                    className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
                    style={{
                      background:
                        'linear-gradient(135deg, #0B0F2C, #6B1A2E)',
                    }}
                  >
                    <s.icon size={28} className="text-white" />
                  </div>

                  <h3 className="mb-2 font-playfair text-xl font-semibold text-text-primary">
                    {s.title}
                  </h3>
                  <p className="font-inter text-sm leading-relaxed text-text-secondary">
                    {s.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 5: TRUST / WHY HGW ═══════════════ */}
      <section
        className="bg-navy"
        style={{ padding: 'clamp(80px, 10vw, 120px) 0' }}
      >
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left column */}
            <ScrollReveal direction="left">
              <div>
                <p className="mb-6 font-inter text-xs font-medium uppercase tracking-[0.08em] text-warm-gold">
                  Warum HGW
                </p>
                <h2 className="mb-8 font-playfair text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-off-white">
                  Frisch gegründet.
                  <br />
                  Schnell geliefert.
                </h2>
                <p className="mb-6 font-inter text-lg leading-relaxed text-off-white/80">
                  HGW Getränke GmbH steht für modernen Großhandel mit
                  persönlichem Service. Seit 2023 beliefern wir Hamburgs
                  Gastronomen zuverlässig und schnell — ohne lange Wartezeiten,
                  ohne komplizierte Prozesse.
                </p>
                <p className="font-inter text-base leading-relaxed text-off-white/70">
                  Wir kennen den Hamburger Markt, arbeiten mit verlässlichen
                  Partnern und setzen auf direkte Kommunikation — per WhatsApp,
                  Telefon oder E-Mail.
                </p>
              </div>
            </ScrollReveal>

            {/* Right column: 2x2 benefit grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {[
                {
                  icon: Zap,
                  title: 'Schnelle Lieferung',
                  description: 'Lieferung innerhalb von 24-48h in Hamburg',
                },
                {
                  icon: Package,
                  title: 'Große Auswahl',
                  description: 'Über 500 Produkte across 6 Kategorien',
                },
                {
                  icon: MessageCircle,
                  title: 'Direkter Kontakt',
                  description:
                    'WhatsApp & Telefon — keine Warteschleifen',
                },
                {
                  icon: MapPin,
                  title: 'Hamburg & Umgebung',
                  description:
                    'Großraum Hamburg — wir kennen jeden Stadtteil',
                },
              ].map((b, i) => (
                <ScrollReveal key={b.title} direction="right" delay={0.12 * i}>
                  <div className="flex flex-col">
                    <b.icon
                      size={24}
                      className="mb-3 text-warm-gold"
                    />
                    <h4 className="mb-1 font-inter text-base font-semibold text-off-white">
                      {b.title}
                    </h4>
                    <p className="font-inter text-sm leading-relaxed text-off-white/60">
                      {b.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 6: FAQ ═══════════════ */}
      <section
        className="bg-off-white"
        style={{ padding: 'clamp(80px, 10vw, 120px) 0' }}
      >
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <ScrollReveal>
            <p className="mb-6 text-center font-inter text-xs font-medium uppercase tracking-[0.08em] text-warm-gold">
              Häufig gefragt
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mb-12 text-center font-playfair text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-text-primary">
              Fragen & Antworten
            </h2>
          </ScrollReveal>

          <div className="mx-auto" style={{ maxWidth: '800px' }}>
            {faqData.map((faq, i) => (
              <ScrollReveal key={i} delay={0.1 * i}>
                <FAQItem
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFaq === i}
                  onToggle={() =>
                    setOpenFaq(openFaq === i ? null : i)
                  }
                />
              </ScrollReveal>
            ))}
            {/* Bottom border */}
            <div
              className="border-b"
              style={{ borderColor: 'rgba(11,15,44,0.08)' }}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 7: WHATSAPP CTA BANNER ═══════════════ */}
      <section
        className="relative bg-burgundy"
        style={{
          padding: 'clamp(48px, 6vw, 80px) 0',
          backgroundImage:
            'radial-gradient(ellipse at center, rgba(197,165,90,0.08) 0%, transparent 70%)',
        }}
      >
        <div className="mx-auto flex max-w-container flex-col items-center px-6 text-center lg:px-12">
          <ScrollReveal>
            <h2 className="mb-6 font-playfair text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-off-white">
              Bereit für Ihr individuelles Angebot?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p
              className="mb-10 font-inter text-lg leading-relaxed text-off-white/80"
              style={{ maxWidth: '520px' }}
            >
              Schreiben Sie uns per WhatsApp — wir antworten schnell und
              erstellen Ihnen ein maßgeschneidertes Angebot.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <WhatsAppButton size="large">
              Jetzt Angebot anfragen
            </WhatsAppButton>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="mt-5 flex items-center gap-2 text-off-white/50">
              <Clock size={16} />
              <span className="font-inter text-sm">
                Antwort innerhalb von 2 Stunden
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
