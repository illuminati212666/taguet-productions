import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

export const dynamic = 'force-dynamic'

const playlistPrices: Record<string, { name: string; priceId?: string; amount: number }> = {
  news: { name: 'Taguet News', amount: 900 },
  fadak: { name: 'Projet Fadak', amount: 900 },
  nour: { name: 'Projet Nour', amount: 900 },
  remix: { name: 'Remix Taguet 3', amount: 900 },
  louz: { name: 'Louz', amount: 900 },
  zgori: { name: 'Zgori 3', amount: 900 },
  chaih: { name: 'Chaihhhh', amount: 900 },
  demon: { name: 'Mix Demon 1', amount: 900 },
  multi: { name: 'Mixing Multi', amount: 900 },
  youston: { name: 'Série Youston 1', amount: 900 },
  tags: { name: 'Tags Waw', amount: 900 },
  abcd: { name: 'AB C D 2', amount: 900 },
  impo: { name: 'Impo 2 Pak', amount: 900 },
}

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2024-06-20' as any,
  })
}

export async function POST(request: NextRequest) {
  try {
    const { playlistId } = await request.json()

    const playlist = playlistPrices[playlistId]
    if (!playlist) {
      return NextResponse.json({ error: 'Playlist non trouvée' }, { status: 404 })
    }

    const stripe = getStripe()
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: playlist.name,
              description: 'Playlist complète à télécharger - Taguet Productions',
              metadata: { playlistId },
            },
            unit_amount: playlist.amount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/?success=true&playlist=${playlistId}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/?canceled=true`,
      metadata: { playlistId },
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json({ error: 'Erreur lors de la création de la session de paiement' }, { status: 500 })
  }
}
