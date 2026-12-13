import { site } from './site'
import { t } from '../i18n'

const dayNames: Record<string, string> = {
  Montag: 'Monday',
  Dienstag: 'Tuesday',
  Mittwoch: 'Wednesday',
  Donnerstag: 'Thursday',
  Freitag: 'Friday',
  Samstag: 'Saturday',
  Sonntag: 'Sunday',
}

function openingHours() {
  return site.hours.flatMap((entry) => {
    const day = dayNames[entry.days]

    if (!day || entry.time.toLowerCase().includes('geschlossen')) {
      return []
    }

    const [opens, closes] = entry.time.split('–').map((part) => part.trim())

    return [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${day}`,
        opens,
        closes,
      },
    ]
  })
}

function serviceCatalog() {
  const services = t('services.items')

  return {
    '@type': 'OfferCatalog',
    name: 'Physiotherapie-Leistungen',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
      },
    })),
  }
}

function physiotherapy() {
  const team = t('team.members')

  return {
    '@type': 'Physiotherapy',
    '@id': `${site.url}/#physiotherapy`,
    name: `${site.name} Physiotherapie`,
    alternateName: site.name,
    url: site.url,
    image: `${site.url}/og-image.png`,
    logo: `${site.url}/logo.png`,
    telephone: site.contact.phoneDisplay,
    email: site.contact.email,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Barzahlung, EC-Karte',
    medicalSpecialty: 'Physiotherapy',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contact.street,
      postalCode: site.contact.postalCode,
      addressLocality: site.contact.city,
      addressCountry: 'DE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    founder: {
      '@type': 'Person',
      name: team[0].name,
      jobTitle: team[0].role,
    },
    employee: team.map((person) => ({
      '@type': 'Person',
      name: person.name,
      jobTitle: person.role,
    })),
    areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
    sameAs: [site.social.instagram.url],
    openingHoursSpecification: openingHours(),
    hasOfferCatalog: serviceCatalog(),
  }
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: 'de-DE',
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.png`,
    },
  }
}

export function buildStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [physiotherapy(), website()],
  }
}
