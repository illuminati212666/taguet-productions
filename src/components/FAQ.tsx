'use client'

import { useState } from 'react'
import { ChevronDown, Zap, Music, Volume2, Sparkles, Shield, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'Quels types d\'événements couvrez-vous ?',
    answer: 'Mariages, anniversaires, soirées privées, événements d\'entreprise, lancements produits, galas, afterworks. De 50 à 500+ invités.',
    icon: Sparkles,
  },
  {
    question: 'Quels styles musicaux proposez-vous ?',
    answer: 'House, afro house, tech house, melodic house, deep house, R&B, funk, soul, disco, latino, commercial, open format. Playlist 100% sur mesure après réunion de préparation.',
    icon: Music,
  },
  {
    question: 'Quel matériel utilisez-vous ?',
    answer: 'Sonorisation : L-Acoustics, dB Technologies, RCF (enceintes line array, subs, retours). Éclairage : moving heads Claypaky/Robe, washes, lasers KVANT, pixels, CO2, étincelles froides. Tout est entretenu, testé, conforme ERP.',
    icon: Volume2,
  },
  {
    question: 'Combien de temps à l\'avance faut-il réserver ?',
    answer: 'Idéalement 6-12 mois pour les mariages (juin-septembre), 3-6 mois pour les autres événements. Dernière minute possible selon dispo — contactez-nous.',
    icon: Calendar,
  },
  {
    question: 'Comment se passe le paiement ?',
    answer: 'Acompte 30% à la signature du contrat (virement/espèces). Solde 7 jours avant l\'événement. Facture fournie. TVA non applicable (franchise de base).',
    icon: Shield,
  },
  {
    question: 'Avez-vous une assurance ?',
    answer: 'Oui, RC Pro événementielle (Hiscox), habilitation électrique BR/BC, registre sécurité à jour. Conformité ERP, habilitation travail en hauteur si structure. Zéro risque pour vous.',
    icon: Shield,
  },
  {
    question: 'Pouvez-vous gérer les demandes des invités ?',
    answer: 'Oui, dans la limite du style défini ensemble. Filtre : on passe ce qui colle, on refuse poliment ce qui casse l\'énergie. Vous avez le veto final.',
    icon: Music,
  },
  {
    question: 'Que se passe-t-il en cas d\'imprévu (maladie, panne) ?',
    answer: 'Réseau de DJs de secours qualifiés (même niveau, même matériel). Clause de remplacement dans le contrat. Matériel de secours sur site pour les événements >200 pers.',
    icon: Zap,
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section bg-bg2/50" aria-labelledby="faq-title">
      <div className="wrap">
        <p className="eyebrow font-syne font-bold text-pink tracking-widest mb-4">Questions fréquentes</p>
        <h2 id="faq-title" className="font-syne font-extrabold text-4xl lg:text-5xl mb-6">FAQ</h2>
        <p className="intro text-xl text-mute max-w-2xl mb-12">
          Tout ce qu'il faut savoir avant de réserver. Autre question ? <a href="https://wa.me/33630152716?text=Bonjour%20Taguet%20Productions%2C%20j%27ai%20une%20question%20..." target="_blank" rel="noopener noreferrer" className="text-pink hover:underline">WhatsApp</a>
        </p>

        <div className="faq max-w-3xl">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group border-b border-line"
              open={openIndex === index}
              onToggle={() => toggle(index)}
            >
              <summary className="flex items-center justify-between gap-4 py-6 cursor-pointer list-none focus:outline-none focus-visible:ring-2 focus-visible:ring-pink/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg2 rounded-lg -mx-4 px-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink/20 to-blue/20 flex items-center justify-center text-pink flex-shrink-0">
                    <faq.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-syne font-bold text-lg">{faq.question}</span>
                </div>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 text-mute transition-transform duration-300 flex-shrink-0',
                    openIndex === index && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-6 pl-14 pr-4 text-mute leading-relaxed animate-slide-down">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-down {
          animation: slide-down 0.3s ease-out forwards;
        }
        details summary::-webkit-details-marker { display: none; }
        details summary::marker { display: none; }
      `}</style>
    </section>
  )
}