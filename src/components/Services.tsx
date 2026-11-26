'use client'

import { Music, Volume2, Sparkles, Truck, Shield, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

const services = [
  {
    icon: Music,
    title: 'DJ & Animation',
    description: 'Mix live, transitions fluides, lecture vinyle & numérique. Adaptation temps réel à l\'énergie de la piste.',
  },
  {
    icon: Volume2,
    title: 'Sonorisation Pro',
    description: 'Systèmes L-Acoustics, dB Technologies, RCF. Couverture homogène, SPL maîtrisé, zéro larsen.',
  },
  {
    icon: Sparkles,
    title: 'Éclairage Scénique',
    description: 'Moving heads, washes, lasers, pixels, CO2, étincelles froides. Design lumière sur mesure.',
  },
  {
    icon: Truck,
    title: 'Livraison & Installation',
    description: 'Montage, balances, calage, exploitation, démontage. Vous profitez, on gère la technique.',
  },
  {
    icon: Shield,
    title: 'Assurance & Conformité',
    description: 'RC Pro, habilitation électrique, registre sécurité, conformité ERP. Zéro stress administratif.',
  },
  {
    icon: Heart,
    title: 'Playlist Sur Mesure',
    description: 'Réunion prépa, vos coups de cœur, vos interdits, demandes invités. La bande-son de votre soirée.',
  },
]

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <p className="eyebrow font-syne font-bold text-pink tracking-widest mb-4">Ce qu'on fait</p>
        <h2 id="services-title" className="font-syne font-extrabold text-4xl lg:text-5xl mb-6">Services</h2>
        <p className="intro text-xl text-mute max-w-2xl mb-12">
          Technique, artistique, logistique — on s'occupe de tout pour que vous n'ayez qu'à danser.
        </p>

        <div className="services grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={cn(
                'relative overflow-hidden p-8 rounded-2xl bg-bg2 border border-line',
                'transition-all duration-300 hover:border-pink/50 hover:shadow-xl hover:shadow-pink/10',
                'group'
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink/5 via-transparent to-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-pink to-blue" aria-hidden="true" />

              <div className="relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br from-pink/20 to-blue/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-pink group-hover:text-white transition-colors" aria-hidden="true" />
              </div>

              <h3 className="font-syne font-bold text-xl mb-3">{service.title}</h3>
              <p className="text-mute leading-relaxed">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}