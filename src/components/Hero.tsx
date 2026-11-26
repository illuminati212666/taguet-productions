'use client'

import { useEffect, useRef } from 'react'
import { Zap, ArrowDown, Music, Users, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const bars = 28
    const barWidth = 4
    const gap = 6
    const totalWidth = bars * (barWidth + gap) - gap
    let baseHeight = canvas.height
    const phaseOffsets = Array.from({ length: bars }, () => Math.random() * Math.PI * 2)
    const speeds = Array.from({ length: bars }, () => 0.8 + Math.random() * 0.6)
    const amplitudes = Array.from({ length: bars }, () => 0.3 + Math.random() * 0.7)

    function getCtx() {
      const c = canvasRef.current
      return c?.getContext('2d')
    }

    function resize() {
      const c = canvasRef.current
      if (!c) return
      const dpr = window.devicePixelRatio || 1
      c.width = c.offsetWidth * dpr
      c.height = c.offsetHeight * dpr
      baseHeight = c.height
      const ctx = getCtx()
      if (!ctx) return
      ctx.scale(dpr, dpr)
    }

    function draw(timestamp: number) {
      const ctx = getCtx()
      const c = canvasRef.current
      if (!ctx || !c) return
      const t = timestamp * 0.001
      ctx.clearRect(0, 0, c.width, c.height)

      const gradient = ctx.createLinearGradient(0, 0, totalWidth, 0)
      gradient.addColorStop(0, '#ff4fd8')
      gradient.addColorStop(1, '#2bb5ff')

      Array.from({ length: bars }).forEach((_, i) => {
        const h = Math.max(6, (Math.sin(t * speeds[i] + phaseOffsets[i]) * 0.5 + 0.5) * amplitudes[i] * baseHeight * 0.8)
        const centerX = c.width / 2
        const startX = centerX - totalWidth / 2
        const x = startX + i * (barWidth + gap)
        const y = baseHeight - h

        ctx.fillStyle = gradient
        ctx.fillRect(x, y, barWidth, h)

        const glow = ctx.createRadialGradient(x + barWidth / 2, y, 0, x + barWidth / 2, y, barWidth * 3)
        glow.addColorStop(0, 'rgba(255,79,216,0.4)')
        glow.addColorStop(1, 'rgba(255,79,216,0)')
        ctx.fillStyle = glow
        ctx.fillRect(x - barWidth * 2, y - barWidth * 2, barWidth * 5, h + barWidth * 4)
      })

      animationRef.current = requestAnimationFrame(draw)
    }

    resize()
    animationRef.current = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationRef.current!)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-24">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-60 pointer-events-none"
        aria-hidden="true"
        style={{ width: '100%', height: '100%' }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/50 to-bg/90" aria-hidden="true" />

      <div className="relative z-10 wrap px-6 py-20 lg:py-32 text-center">
        <p className="eyebrow font-syne font-bold text-pink tracking-widest mb-6 animate-fade-up">
          DJ • Sonorisation • Éclairage
        </p>

        <h1 className="font-syne font-extrabold text-5xl lg:text-7xl xl:text-8xl leading-[1.02] mb-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
          Taguet<span className="bg-gradient-to-r from-pink to-blue bg-clip-text text-transparent"> Productions</span>
        </h1>

        <p className="text-xl lg:text-2xl text-mute max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-up" style={{ animationDelay: '200ms' }}>
          Mariages, anniversaires, soirées privées & événements pros.<br />
          House, afro house, R&B, funk, soul, latino — playlist sur mesure.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up" style={{ animationDelay: '300ms' }}>
          <a
            href="https://wa.me/33630152716?text=Bonjour%20Taguet%20Productions%2C%20je%20souhaite%20un%20devis%20pour%20mon%20%C3%A9v%C3%A9nement."
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'group inline-flex items-center justify-center gap-3 px-8 py-4',
              'bg-gradient-to-r from-pink to-blue',
              'rounded-full text-base font-semibold text-ink',
              'shadow-xl shadow-pink/30',
              'hover:shadow-2xl hover:shadow-pink/40',
              'transition-all duration-300',
              'hover:scale-[1.02]',
              'focus:outline-none focus-visible:ring-4 focus-visible:ring-pink/50'
            )}
          >
            <Zap className="w-5 h-5 group-hover:animate-pulse" aria-hidden="true" />
            Demander un devis WhatsApp
            <ArrowDown className="w-5 h-5 -translate-y-0.5" aria-hidden="true" />
          </a>

          <a
            href="#presentation"
            className={cn(
              'inline-flex items-center justify-center gap-3 px-8 py-4',
              'bg-bg2 border border-line',
              'rounded-full text-base font-medium text-mute',
              'hover:border-pink/50 hover:text-ink',
              'transition-all duration-300',
              'hover:scale-[1.02]',
              'focus:outline-none focus-visible:ring-4 focus-visible:ring-pink/50'
            )}
          >
            <Music className="w-5 h-5" aria-hidden="true" />
            Découvrir l'univers
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-mute/70 animate-fade-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-pink" aria-hidden="true" />
            <span>100+ événements/an</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue" aria-hidden="true" />
            <span>Son & lumière pro</span>
          </div>
          <div className="flex items-center gap-2">
            <Music className="w-4 h-4 text-pink" aria-hidden="true" />
            <span>Playlist sur mesure</span>
          </div>
        </div>
      </div>

      <a
        href="#presentation"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-mute/50 hover:text-pink transition-colors"
        aria-label="Faire défiler vers la présentation"
      >
        <ArrowDown className="w-6 h-6" aria-hidden="true" />
      </a>

      <style jsx global>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fade-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </header>
  )
}