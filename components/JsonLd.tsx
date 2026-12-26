export function JsonLd() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tortillasmontes.es'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: 'Café & Tortilla Montes',
    slogan: 'Sabor tradicional desde 2011',
    foundingDate: '2011',
    description: 'Cafetería, tortillería, panadería y catering desde 2011: desayunos en el local, tortillas de patata artesanales de 6 y 12 huevos, croquetas caseras, bocadillos y venta para llevar.',
    url: baseUrl,
    telephone: '+34633771163',
    priceRange: '€1 - €18,50',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card',
    servesCuisine: ['Española', 'Tortilla de patata', 'Desayunos', 'Café', 'Panadería'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'C/ Postas, 2',
      addressLocality: 'San Agustín del Guadalix',
      addressRegion: 'Madrid',
      postalCode: '28750',
      addressCountry: 'ES',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.6779209,
      longitude: -3.616233,
    },
    image: `${baseUrl}/tortillas/clasica-abierta.webp`,
    logo: `${baseUrl}/logo-montes.webp`,
    sameAs: [
      'https://www.instagram.com/cafeytortillamontes/',
      'https://www.google.com/maps/place/CAF%C3%89+Y+TORTILLA+MONTES/@40.6779209,-3.616233,17z/data=!4m6!3m5!1s0xd43d197e8f5f68f:0x48b5f64482687d4b',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '07:00',
        closes: '14:00',
      },
    ],
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Comer en el local', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Para llevar', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Servicio a domicilio', value: false },
    ],
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
