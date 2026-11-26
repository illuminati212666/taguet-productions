'use client'

import { MessageSquare, Calendar, Music, CheckCircle, Sparkles, Truck } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  {
    number: '01',
    title: 'Premier contact',
    description: 'Échange WhatsApp / appel 15 min. Date, lieu, nombre d\'invités, ambiance souhaitée, budget.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Devis & Réservation',
    description: 'Proposition détaillée sous 24h. Acompte 30% pour bloquer la date. Contrat simple, sans surprise.',
    icon: Calendar,
  },
  {
    number: '03',
    title: 'Préparation musicale',
    description: 'Réunion playlist (visio ou présentiel). Vos coups de cœur, interdits, demandes invités, moments clés.',
    icon: Music,
  },
  {
    number: '04',
    title: 'Validation technique',
    description: 'Visite lieu si besoin. Plan implantation, puissances, accès, horaires. Validation finale J-7.',
    icon: CheckCircle,
  },
  {
    number: '05',
    title: 'Jour J — Installation',
    description: 'Arrivée 4-6h avant. Montage, balances, calage lumière, tests. Prêt 1h avant les invités.',
    icon: Truck,
  },
  {
    number: '06',
    title: 'Soirée & Démontage',
    description: 'Mix live, gestion énergie, transitions, demandes. Démontage discret en fin de soirée. Vous ne gérez rien.',
    icon: Sparkles,
  },
]

export default function Processus() {
  return (
    <section id="processus" className="section" aria-labelledby="processus-title">
      <div className="wrap">
        <p className="eyebrow font-syne font-bold text-pink tracking-widest mb-4">Comment ça marche</p>
        <h2 id="processus-title" className="font-syne font-extrabold text-4xl lg:text-5xl mb-6">Processus en 6 étapes</h2>
        <p className="intro text-xl text-mute max-w-2xl mb-12">
          Simple, transparent, sans stress. Vous profitez, on gère le reste.
        </p>

        <ol className="steps space-y-8" role="list" aria-label="Étapes du processus">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={cn(
                'relative flex gap-6 pb-12',
                'before:absolute before:left-[22px] before:top-[3.5rem] before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-pink before:to-blue',
                'last:before:hidden'
              )}
              role="listitem"
            >
              <div className="relative flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-pink to-blue flex items-center justify-center z-10 font-syne font-extrabold text-ink text-lg">
                {step.number}
              </div>

              <div className="flex-1 pt-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink/20 to-blue/20 flex items-center justify-center text-pink">
                    <step.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-syne font-bold text-xl">{step.title}</h3>
                </div>
                <p className="text-mute leading-relaxed ml-13">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}