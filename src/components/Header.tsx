'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Music, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#presentation', label: 'Présentation' },
    { href: '#services', label: 'Services' },
    { href: '#styles', label: 'Styles' },
    { href: '#processus', label: 'Processus' },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled ? 'bg-bg/95 backdrop-blur-md border-b border-line' : 'bg-transparent'
    )}>
      <nav className="wrap flex items-center justify-between h-20 lg:h-24" aria-label="Navigation principale">
        <a href="#" className="flex items-center gap-2 text-ink" aria-label="Taguet Productions - Accueil">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-r from-pink to-blue">
            <Music className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="font-syne font-bold text-xl lg:text-2xl tracking-tight">Taguet Productions</span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-mute hover:text-ink transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-pink after:to-blue hover:after:w-full transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/33630152716?text=Bonjour%20Taguet%20Productions%2C%20je%20souhaite%20un%20devis%20pour%20mon%20%C3%A9v%C3%A9nement."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-pink to-blue rounded-full text-sm font-semibold text-ink shadow-lg shadow-pink/30 hover:shadow-xl hover:shadow-pink/40 transition-all duration-300 group"
          >
            <Zap className="w-4 h-4 group-hover:animate-pulse" aria-hidden="true" />
            Devis WhatsApp
          </a>
        </div>

        <button
          className="lg:hidden p-2 text-ink"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-line bg-bg',
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
        role="navigation"
        aria-label="Menu mobile"
      >
        <div className="py-6 space-y-4 px-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 text-lg font-medium text-mute hover:text-ink transition-colors border-b border-line/50"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/33630152716?text=Bonjour%20Taguet%20Productions%2C%20je%20souhaite%20un%20devis%20pour%20mon%20%C3%A9v%C3%A9nement."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-gradient-to-r from-pink to-blue rounded-full text-base font-semibold text-ink shadow-lg shadow-pink/30 mt-4"
          >
            <Zap className="w-5 h-5" aria-hidden="true" />
            Demander un devis WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}