import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/react'
import VisitTracker from './VisitTracker'
import './globals.css'

export const metadata: Metadata = {
  title: 'Taguet Productions — DJ Mariages, Anniversaires & Événements',
  description: 'DJ, sonorisation et éclairage pour mariages, anniversaires, soirées privées et événements professionnels. House, afro house, R&B, funk, soul, latino. Devis rapide sur WhatsApp.',
  openGraph: {
    title: 'Taguet Productions — DJ, son et lumière',
    description: 'Mariages, anniversaires, soirées privées et événements professionnels. Demandez votre devis sur WhatsApp.',
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: 'index, follow',
}

export const viewport: Viewport = {
  themeColor: '#07061a',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Analytics />
        <VisitTracker />
      </body>
    </html>
  )
}