'use client'

import { useState } from 'react'
import { CreditCard, Loader2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getStripe } from '@/lib/stripe'

interface StripeCheckoutButtonProps {
  playlistId: string
  playlistName: string
  className?: string
}

export default function StripeCheckoutButton({ playlistId, playlistName, className }: StripeCheckoutButtonProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleClick = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playlistId }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors du paiement')
      }

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('URL de paiement non reçue')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur inconnue')
      setLoading(false)
    }
  }

  const fallbackToWhatsApp = () => {
    const message = encodeURIComponent(`Bonjour, je souhaite acheter la playlist « ${playlistName} » (9 €).`)
    window.open(`https://wa.me/33630152716?text=${message}`, '_blank')
  }

  if (error) {
    return (
      <div className={cn('w-full space-y-2', className)}>
        <p className="text-sm text-red-400 text-center">{error}</p>
        <button
          onClick={fallbackToWhatsApp}
          className={cn(
            'btn wa w-full inline-flex items-center justify-center gap-2',
            'bg-gradient-to-r from-pink to-blue',
            'rounded-full py-3 text-base font-semibold text-ink',
            'shadow-xl shadow-pink/30',
            'hover:shadow-2xl hover:shadow-pink/40',
            'transition-all duration-300',
            'focus:outline-none focus-visible:ring-4 focus-visible:ring-pink/50'
          )}
        >
          <CreditCard className="w-4 h-4" aria-hidden="true" />
          Payer par WhatsApp (9 €)
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={cn(
        'btn wa w-full inline-flex items-center justify-center gap-2',
        'bg-gradient-to-r from-pink to-blue',
        'rounded-full py-3 text-base font-semibold text-ink',
        'shadow-xl shadow-pink/30',
        'hover:shadow-2xl hover:shadow-pink/40',
        'transition-all duration-300',
        'hover:scale-[1.02]',
        'focus:outline-none focus-visible:ring-4 focus-visible:ring-pink/50',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          Redirection vers Stripe...
        </>
      ) : (
        <>
          <CreditCard className="w-4 h-4" aria-hidden="true" />
          Acheter et télécharger · 9 €
        </>
      )}
    </button>
  )
}