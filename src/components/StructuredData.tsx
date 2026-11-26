export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'EntertainmentBusiness',
    name: 'Taguet Productions',
    description: 'DJ, sonorisation et éclairage pour mariages, anniversaires, soirées privées et événements professionnels.',
    url: 'https://taguet-productions.fr',
    telephone: '+33630152716',
    email: 'contact@taguet-productions.fr',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'FR',
      addressRegion: 'Île-de-France',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 48.8566,
      longitude: 2.3522,
    },
    priceRange: '€€€',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '23:00',
      },
    ],
    sameAs: [
      'https://instagram.com/taguetproductions',
      'https://facebook.com/taguetproductions',
      'https://youtube.com/@taguetproductions',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services DJ & Événementiels',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'DJ & Animation',
            description: 'Mix live, transitions fluides, lecture vinyle & numérique.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sonorisation Pro',
            description: 'Systèmes L-Acoustics, dB Technologies, RCF.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Éclairage Scénique',
            description: 'Moving heads, washes, lasers, pixels, CO2, étincelles froides.',
          },
        },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}