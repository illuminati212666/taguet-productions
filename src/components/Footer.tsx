'use client'

import { Music, MapPin, Phone, Mail, Instagram, Facebook, Youtube, MessageCircle, Zap, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-bg2 border-t border-line" role="contentinfo">
      <div className="wrap py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 text-ink mb-6" aria-label="Taguet Productions - Accueil">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-r from-pink to-blue">
                <Music className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-syne font-bold text-xl lg:text-2xl tracking-tight">Taguet Productions</span>
            </a>
            <p className="text-mute leading-relaxed mb-6 max-w-xs">
              DJ, sonorisation et éclairage pour mariages, anniversaires et événements professionnels.
              Basés en Île-de-France, nous intervenons partout en France.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-mute hover:text-pink transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-mute hover:text-pink transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-mute hover:text-pink transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-syne font-bold text-lg mb-6">Services</h3>
            <nav aria-label="Services">
              <ul className="space-y-3">
                <li><a href="#services" className="text-mute hover:text-pink transition-colors">DJ & Animation</a></li>
                <li><a href="#services" className="text-mute hover:text-pink transition-colors">Sonorisation Pro</a></li>
                <li><a href="#services" className="text-mute hover:text-pink transition-colors">Éclairage Scénique</a></li>
                <li><a href="#services" className="text-mute hover:text-pink transition-colors">Effets Spéciaux (CO2, Étincelles, Laser)</a></li>
                <li><a href="#services" className="text-mute hover:text-pink transition-colors">Playlist Sur Mesure</a></li>
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-syne font-bold text-lg mb-6">Événements</h3>
            <nav aria-label="Types d'événements">
              <ul className="space-y-3">
                <li><a href="#processus" className="text-mute hover:text-pink transition-colors">Mariages</a></li>
                <li><a href="#processus" className="text-mute hover:text-pink transition-colors">Anniversaires</a></li>
                <li><a href="#processus" className="text-mute hover:text-pink transition-colors">Soirées Privées</a></li>
                <li><a href="#processus" className="text-mute hover:text-pink transition-colors">Événements Entreprise</a></li>
                <li><a href="#processus" className="text-mute hover:text-pink transition-colors">Lancements Produits</a></li>
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-syne font-bold text-lg mb-6">Contact</h3>
            <address className="not-italic space-y-4">
              <a
                href="https://wa.me/33630152716?text=Bonjour%20Taguet%20Productions%2C%20je%20souhaite%20un%20devis%20pour%20mon%20%C3%A9v%C3%A9nement."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-mute hover:text-pink transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink/20 to-blue/20 flex items-center justify-center text-pink group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <span>WhatsApp :+33 6 30 15 27 16</span>
              </a>
              <div className="flex items-center gap-3 text-mute ml-13">
                <MapPin className="w-5 h-5" aria-hidden="true" />
                <span>Île-de-France & France entière</span>
              </div>
              <div className="flex items-center gap-3 text-mute ml-13">
                <Mail className="w-5 h-5" aria-hidden="true" />
                <span>contact@taguet-productions.fr</span>
              </div>
            </address>
          </div>
        </div>

        <div className="pt-8 border-t border-line flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-mute/70 text-center md:text-left">
            © {currentYear} Taguet Productions. Tous droits réservés.
          </p>

          <nav aria-label="Mentions légales" className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a href="#mentions" className="text-mute/70 hover:text-pink transition-colors">Mentions légales</a>
            <a href="#cgv" className="text-mute/70 hover:text-pink transition-colors">CGV</a>
            <a href="#confidentialite" className="text-mute/70 hover:text-pink transition-colors">Confidentialité</a>
            <a href="#cookies" className="text-mute/70 hover:text-pink transition-colors">Cookies</a>
          </nav>

          <a
            href="https://wa.me/33630152716?text=Bonjour%20Taguet%20Productions%2C%20je%20souhaite%20un%20devis%20pour%20mon%20%C3%A9v%C3%A9nement."
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center justify-center gap-2 px-6 py-3',
              'bg-gradient-to-r from-pink to-blue',
              'rounded-full text-sm font-semibold text-ink',
              'shadow-lg shadow-pink/30',
              'hover:shadow-xl hover:shadow-pink/40',
              'transition-all duration-300',
              'hover:scale-[1.02]'
            )}
          >
            <Zap className="w-4 h-4" aria-hidden="true" />
            <span>Devis WhatsApp</span>
            <Sparkles className="w-4 h-4 animate-pulse" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
