import { useRef, useEffect } from 'react'

interface Bubble {
  x: number
  y: number
  r: number
  speed: number
  opacity: number
  wobble: number
  wobbleSpeed: number
}

export default function BubbleOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const bubblesRef = useRef<Bubble[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let W = 0
    let H = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      W = rect.width
      H = rect.height
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Re-init bubbles based on size
      const count = Math.floor((W * H) / 12000)
      bubblesRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: H + Math.random() * H * 0.5,
        r: 1 + Math.random() * 3,
        speed: 0.3 + Math.random() * 0.8,
        opacity: 0.1 + Math.random() * 0.35,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.01 + Math.random() * 0.02,
      }))
    }

    resize()
    window.addEventListener('resize', resize)

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      for (const b of bubblesRef.current) {
        b.y -= b.speed
        b.wobble += b.wobbleSpeed
        const x = b.x + Math.sin(b.wobble) * 8

        if (b.y < -10) {
          b.y = H + 10
          b.x = Math.random() * W
        }

        // Bubble body
        ctx.beginPath()
        ctx.arc(x, b.y, b.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(197, 165, 90, ${b.opacity})`
        ctx.fill()

        // Highlight
        ctx.beginPath()
        ctx.arc(x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 240, 200, ${b.opacity * 0.6})`
        ctx.fill()
      }

      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[2]"
      style={{ width: '100%', height: '100%' }}
    />
  )
}
