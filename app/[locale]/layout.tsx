import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Instrument_Serif, Inter_Tight } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { contact, locales, siteUrl } from '@/content/site';
import type { Locale } from '@/content/types';
import { isLocale } from '@/lib/i18n';

const sans = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: '/favicon.svg' },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;

  // Données structurées : photographe professionnel
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    additionalType: 'https://schema.org/Photograph',
    name: 'Daguerzin',
    alternateName: 'Louis Pezin',
    description:
      locale === 'fr'
        ? 'Photographe basé à Paris, disponible à l’international. Mode, nightlife, événements corporate, sport, hospitality et intérieurs.'
        : 'Photographer based in Paris, available worldwide. Fashion, nightlife, corporate events, sport, hospitality and interiors.',
    url: `${siteUrl}/${locale}`,
    email: contact.email,
    image: `${siteUrl}/images/og/daguerzin-og.jpg`,
    sameAs: [contact.instagramUrl],
    address: { '@type': 'PostalAddress', addressLocality: 'Paris', addressCountry: 'FR' },
    areaServed: locale === 'fr' ? 'France et international' : 'France and worldwide',
    knowsLanguage: ['fr', 'en'],
  };

  return (
    <html lang={locale} className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}
        </a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
