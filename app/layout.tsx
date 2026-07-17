import './globals.css';
import type { Metadata } from 'next';
import { Montserrat, Open_Sans, Playfair_Display } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'LEBES SARL - Construction & Aménagement Foncier au Cameroun',
  description: 'LEBES SARL, entreprise leader au Cameroun en construction BTP, aménagement foncier et urbanisme depuis 1998. Projets résidentiels, commerciaux et infrastructures à Yaoundé.',
  keywords: [
    'construction Cameroun',
    'BTP Cameroun',
    'aménagement foncier Yaoundé',
    'urbanisme Cameroun',
    'entreprise construction Yaoundé',
    'LEBES SARL',
    'lotissement Cameroun',
    'génie civil Cameroun',
    'projets immobiliers Yaoundé',
    'topographie Cameroun',
  ],
  authors: [{ name: 'LEBES SARL', url: 'https://lebessarl.com' }],
  creator: 'LEBES SARL',
  metadataBase: new URL('https://lebessarl.com'),
  alternates: {
    canonical: 'https://lebessarl.com',
  },
  verification: {
    google: 'H4TMS_Ts0C6BCNTt_k6rUFDwgWuONaryoiqKBgpeNos',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://lebessarl.com',
    siteName: 'LEBES SARL',
    title: 'LEBES SARL - Construction & Aménagement Foncier au Cameroun',
    description: 'Entreprise camerounaise spécialisée en construction BTP, aménagement foncier et urbanisme depuis 1998. Basée à Yaoundé.',
    images: [
      {
        url: 'https://lebessarl.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LEBES SARL - Construction au Cameroun',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LEBES SARL - Construction & Aménagement Foncier au Cameroun',
    description: 'Entreprise camerounaise en BTP et aménagement foncier depuis 1998. Yaoundé, Cameroun.',
    images: ['https://lebessarl.com/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${montserrat.variable} ${openSans.variable} ${playfair.variable} font-sans`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}