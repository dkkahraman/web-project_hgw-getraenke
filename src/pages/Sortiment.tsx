import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  Beer,
  GlassWater,
  Wine,
  Droplets,
  Zap,
  Coffee,
} from 'lucide-react'
import WhatsAppButton from '@/components/WhatsAppButton'

gsap.registerPlugin(ScrollTrigger)

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

interface Category {
  id: string
  title: string
  image: string
  Icon: React.ComponentType<{ className?: string; size?: number }>
  description: string
  brands: string[]
  ctaLabel: string
  whatsappMessage: string
  priority: boolean
}

const categories: Category[] = [
  {
    id: 'bier',
    title: 'Bier',
    image: '/sortiment-bier.jpg',
    Icon: Beer,
    description:
      'Das Herzstück jedes gastronomischen Sortiments. Wir führen regionale und nationale Biermarken — vom Fass bis zur Flasche, von Pils über Weizen bis Craft Beer.',
    brands: ['Astra', 'Holsten', 'Jever', "Beck's", 'Radeberger', 'Flensburger', 'Hasseröder'],
    ctaLabel: 'Bier-Angebot anfragen',
    whatsappMessage:
      'Hallo HGW Getränke, ich möchte ein Angebot für Bier anfragen für mein Lokal in Hamburg.',
    priority: true,
  },
  {
    id: 'softdrinks',
    title: 'Softdrinks',
    image: '/sortiment-softdrinks.jpg',
    Icon: GlassWater,
    description:
      'Limonaden, Cola, Orangen- und Zitronengetränke — alles was Ihre Gäste an alkoholfreien Klassikern erwarten. Auch in PET- und Glasflaschen.',
    brands: ['Coca-Cola', 'Fanta', 'Sprite', 'Mezzo Mix', 'Afri-Cola', 'Fritz-Kola', 'Bionade'],
    ctaLabel: 'Softdrink-Angebot anfragen',
    whatsappMessage:
      'Hallo HGW Getränke, ich möchte ein Angebot für Softdrinks anfragen für mein Lokal in Hamburg.',
    priority: true,
  },
  {
    id: 'spirituosen',
    title: 'Spirituosen',
    image: '/sortiment-spirituosen.jpg',
    Icon: Wine,
    description:
      'Whiskey, Vodka, Gin, Rum und mehr für Ihre Bar. Wir beliefern Hotels, Bars und Restaurants mit den Standards und Highlights der Spirituosenwelt.',
    brands: ["Jack Daniel's", 'Jim Beam', 'Absolut', 'Grey Goose', 'Bacardi', 'Havana Club', 'Gordons'],
    ctaLabel: 'Spirituosen-Angebot anfragen',
    whatsappMessage:
      'Hallo HGW Getränke, ich möchte ein Angebot für Spirituosen anfragen für mein Lokal in Hamburg.',
    priority: true,
  },
  {
    id: 'wasser',
    title: 'Wasser',
    image: '/sortiment-wasser.jpg',
    Icon: Droplets,
    description:
      'Mineralwasser — still, medium und sprudelnd. In Glas und PET, als Einzelflasche oder Kiste. Frisch und zuverlässig geliefert.',
    brands: ['Vio', 'Apollinaris', 'Gerolsteiner', 'Glashäger', 'Laudenbach', 'Aquintos'],
    ctaLabel: 'Wasser-Angebot anfragen',
    whatsappMessage:
      'Hallo HGW Getränke, ich möchte ein Angebot für Mineralwasser anfragen für mein Lokal in Hamburg.',
    priority: false,
  },
  {
    id: 'energy',
    title: 'Energy Drinks',
    image: '/sortiment-energy.jpg',
    Icon: Zap,
    description:
      'Energy Drinks für Ihre junge Zielgruppe. Die bekanntesten Marken sowie regionale Alternativen — immer frisch und vollsortiert.',
    brands: ['Red Bull', 'Monster', 'Rockstar', 'Relentless'],
    ctaLabel: 'Energy-Angebot anfragen',
    whatsappMessage:
      'Hallo HGW Getränke, ich möchte ein Angebot für Energy Drinks anfragen für mein Lokal in Hamburg.',
    priority: false,
  },
  {
    id: 'eistee',
    title: 'Eistee',
    image: '/sortiment-eistee.jpg',
    Icon: Coffee,
    description:
      'Erfrischender Eistee für den Sommer und darüber hinaus. Verschiedene Geschmacksrichtungen und Marken für Ihr Getränkeangebot.',
    brands: ['Lipton', 'Pfanner', 'Arizona', 'Eistee Zitrone', 'Eistee Pfirsich'],
    ctaLabel: 'Eistee-Angebot anfragen',
    whatsappMessage:
      'Hallo HGW Getränke, ich möchte ein Angebot für Eistee anfragen für mein Lokal in Hamburg.',
    priority: false,
  },
]

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export default function Sortiment() {
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  /* Page load header animation */
  useGSAP(() => {
    if (!headerRef.current) return
    const tl = gsap.timeline({ defaults: { ease: 'cubic-bezier(0.16, 1, 0.3, 1)' } })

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

  /* Staggered card reveal */
  useGSAP(() => {
    if (!gridRef.current) return
    const cards = gridRef.current!.querySelectorAll('.category-card')

    gsap.from(cards, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: gridRef.current,
        start: 'top 85%',
        once: true,
      },
    })
  }, { scope: gridRef })

  /* CTA section reveal */
  useGSAP(() => {
    if (!ctaRef.current) return

    gsap.from(ctaRef.current!.querySelectorAll('.cta-content'), {
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: ctaRef.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, { scope: ctaRef })

  /* Deep-link hash scroll with highlight */
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash) {
      const el = document.getElementById(hash)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
          el.classList.add('ring-2', 'ring-warm-gold', 'ring-offset-2')
          setTimeout(() => {
            el.classList.remove('ring-2', 'ring-warm-gold', 'ring-offset-2')
          }, 2000)
        }, 500)
      }
    }
  }, [])

  return (
    <>
      {/* ========== SECTION 1: PAGE HEADER ========== */}
      <section
        ref={headerRef}
        className="relative flex items-center justify-center bg-navy"
        style={{
          minHeight: '50vh',
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(107,26,46,0.2) 0%, transparent 60%), #0B0F2C',
        }}
      >
        <div className="mx-auto max-w-container px-6 py-32 text-center lg:px-12">
          <p
            className="header-eyebrow mb-6 font-inter text-xs font-medium uppercase tracking-[0.08em]"
            style={{ color: '#C5A55A' }}
          >
            HGW GETRÄNKE GMBH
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
            Unser Sortiment
          </h1>
          <p
            className="header-subtext mx-auto max-w-[640px] font-inter"
            style={{
              fontSize: '1.125rem',
              lineHeight: 1.6,
              color: 'rgba(245,240,235,0.8)',
            }}
          >
            Von Bier über Softdrinks bis Spirituosen — wir führen alle gängigen
            Marken für die Hamburger Gastronomie. Auf Anfrage beschaffen wir
            auch Spezialprodukte.
          </p>
        </div>
      </section>

      {/* ========== SECTION 2: CATEGORY GRID ========== */}
      <section className="bg-off-white" style={{ padding: '120px 0' }}>
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {categories.map((cat) => (
              <article
                key={cat.id}
                id={cat.id}
                className="category-card group relative overflow-hidden bg-white transition-all duration-300"
                style={{
                  borderRadius: '20px',
                  border: cat.priority
                    ? '1px solid rgba(197,165,90,0.5)'
                    : '1px solid rgba(11,15,44,0.08)',
                }}
              >
                {/* Image area */}
                <div className="relative overflow-hidden" style={{ height: '200px' }}>
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-105"
                    style={{ transitionDuration: '0.4s' }}
                    loading="lazy"
                  />

                  {/* Priority badge */}
                  {cat.priority && (
                    <span
                      className="absolute top-4 right-4 px-3 py-1 font-inter text-xs font-medium uppercase tracking-[0.08em]"
                      style={{
                        backgroundColor: '#C5A55A',
                        color: '#0B0F2C',
                        borderRadius: '50px',
                      }}
                    >
                      TOP-KATEGORIE
                    </span>
                  )}

                  {/* Icon circle overlay */}
                  <div
                    className="absolute -bottom-7 left-6 flex h-14 w-14 items-center justify-center"
                    style={{
                      borderRadius: '50%',
                      background:
                        'linear-gradient(135deg, #0B0F2C, #6B1A2E)',
                    }}
                  >
                    <cat.Icon className="text-white" size={24} />
                  </div>
                </div>

                {/* Content area */}
                <div className="p-8 pt-10">
                  <h3
                    className="mb-3 font-playfair text-2xl font-semibold"
                    style={{ color: '#1A1A1A', letterSpacing: '-0.02em' }}
                  >
                    {cat.title}
                  </h3>

                  <p
                    className="mb-5 font-inter"
                    style={{
                      fontSize: '0.875rem',
                      lineHeight: 1.5,
                      color: '#5C5C5C',
                    }}
                  >
                    {cat.description}
                  </p>

                  {/* Brand tags */}
                  <p
                    className="mb-2 font-inter text-xs font-medium uppercase tracking-[0.08em]"
                    style={{ color: '#5C5C5C' }}
                  >
                    Marken-Highlights
                  </p>
                  <div className="mb-6 flex flex-wrap gap-2">
                    {cat.brands.map((brand) => (
                      <span
                        key={brand}
                        className="px-3 py-1 font-inter text-sm transition-colors duration-200"
                        style={{
                          borderRadius: '50px',
                          backgroundColor: 'rgba(11,15,44,0.06)',
                          color: '#5C5C5C',
                          fontSize: '0.875rem',
                          lineHeight: 1.5,
                        }}
                      >
                        {brand}
                      </span>
                    ))}
                  </div>

                  {/* WhatsApp CTA */}
                  <WhatsAppButton
                    message={cat.whatsappMessage}
                    size="default"
                    className="w-full justify-center"
                  >
                    {cat.ctaLabel}
                  </WhatsAppButton>
                </div>

                {/* Hover lift + shadow — applied via Tailwind classes + inline for border */}
                <style>{`
                  .category-card {
                    transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1),
                                box-shadow 0.3s cubic-bezier(0.25, 1, 0.5, 1),
                                border-color 0.3s cubic-bezier(0.25, 1, 0.5, 1);
                  }
                  .category-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 24px 48px rgba(11,15,44,0.08);
                    border-color: #C5A55A !important;
                  }
                  .category-card:hover .brand-tag {
                    background-color: rgba(197,165,90,0.15);
                    color: #0B0F2C;
                  }
                `}</style>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION 3: CUSTOM REQUEST CTA ========== */}
      <section
        ref={ctaRef}
        className="relative bg-navy"
        style={{ padding: '120px 0 80px' }}
      >
        <div className="cta-content mx-auto max-w-container px-6 text-center lg:px-12">
          <h2
            className="mb-6 font-playfair font-semibold"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: '#F5F0EB',
            }}
          >
            Nicht das Richtige dabei?
          </h2>
          <p
            className="mx-auto mb-10 max-w-[560px] font-inter"
            style={{
              fontSize: '1.125rem',
              lineHeight: 1.6,
              color: 'rgba(245,240,235,0.8)',
            }}
          >
            Wir beschaffen auf Anfrage auch Produkte, die nicht in unserem
            Standardsortiment gelistet sind. Sprechen Sie uns an — wir finden
            eine Lösung.
          </p>
          <WhatsAppButton
            message="Hallo HGW Getränke, ich habe eine individuelle Anfrage für ein Produkt, das ich in Ihrem Sortiment nicht gefunden habe. Können Sie mir helfen?"
            size="large"
          >
            Individuelle Anfrage stellen
          </WhatsAppButton>
        </div>
      </section>
    </>
  )
}
