import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/ui/PageTransition';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.open-troc-latrinite.fr'),
  title: {
    default: 'Open Troc La Trinité | Dépôt-Vente Meubles & Décoration - Alpes-Maritimes',
    template: '%s | Open Troc La Trinité',
  },
  description:
    'Open Troc à La Trinité (06) : achat, vente et dépôt-vente de meubles, décoration, électroménager et objets d\'occasion. Note Google 4/5 ★ (500+ avis). Appelez le 04 93 27 96 34.',
  keywords: [
    'dépôt vente La Trinité',
    'meubles occasion Nice',
    'achat vente meubles Alpes-Maritimes',
    'dépôt vente 06',
    'meubles seconde main Nice',
    'vide grenier La Trinité',
    'antiquités Nice',
    'électroménager occasion Alpes-Maritimes',
    'Open Troc',
    'brocante La Trinité',
    'dépôt vente meubles 06340',
  ],
  authors: [{ name: 'Open Troc' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://www.open-troc-latrinite.fr',
    siteName: 'Open Troc La Trinité',
    title: 'Open Troc La Trinité | Dépôt-Vente Meubles & Décoration',
    description:
      'Achat, vente et dépôt-vente de meubles, décoration et objets d\'occasion à La Trinité (06). Plus de 500+ clients satisfaits !',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Open Troc La Trinité' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Open Troc La Trinité | Dépôt-Vente',
    description: 'Meubles, décoration et objets d\'occasion à La Trinité (06).',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: 'https://www.open-troc-latrinite.fr' },
};

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://www.open-troc-latrinite.fr',
  name: 'Open Troc',
  description: 'Dépôt-vente, achat et vente de meubles, décoration, électroménager et objets d\'occasion.',
  url: 'https://www.open-troc-latrinite.fr',
  telephone: '+33493279634',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '4 Boulevard de l\'Oli',
    addressLocality: 'La Trinité',
    postalCode: '06340',
    addressCountry: 'FR',
    addressRegion: 'Alpes-Maritimes',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 43.7358, longitude: 7.3147 },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.0', reviewCount: '500+', bestRating: '5' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '12:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '14:15', closes: '18:00' },
    
  ],
  priceRange: '€',
  image: 'https://www.open-troc-latrinite.fr/og-image.jpg',
  sameAs: ['https://www.google.com/maps/place/Open+Troc'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026') }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
