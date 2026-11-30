import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/components/providers/LanguageContext';
import { BookingProvider } from '@/components/providers/BookingContext';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { MobileThumbBar } from '@/components/layout/MobileThumbBar';
import { BookingDrawer } from '@/components/modules/BookingDrawer';
import { EmergencyModal } from '@/components/modules/EmergencyModal';
import { JsonLd } from '@/components/ui/JsonLd';
import { BRANCHES } from '@/lib/data/branches';

export const metadata: Metadata = {
  title: 'Alba Dental Studio – Perawatan Gigi Estetika & Bebas Cemas Jakarta',
  description:
    'Studio perawatan gigi estetika, ortodonti, dan preventif berstandar rumah sakit di Senopati, Pondok Indah, Menteng, dan BSD City dengan sterilisasi Class-B.',
  openGraph: {
    title: 'Alba Dental Studio – Calm, Pain-Free Aesthetic & Preventive Dentistry',
    description:
      'Hospital-grade Class-B sterilization, transparent IDR rates, and specialist dentists across Senopati, Pondok Indah, Menteng, and BSD City.',
    type: 'website',
    siteName: 'Alba Dental Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alba Dental Studio – Perawatan Gigi Modern, Tenang & Bebas Cemas',
    description:
      'Scaling AirFlow, Veneer E.max, Aligner 3D, Saluran Akar Mikroskopik & Dokter Gigi Anak di 4 cabang Jakarta & BSD.',
  },
};

const clinicSchema = {
  '@context': 'https://schema.org',
  '@type': ['Dentist', 'MedicalClinic'],
  name: 'Alba Dental Studio',
  legalName: 'PT Alba Medika Estetika',
  description:
    'Hospital-grade aesthetic, orthodontic, and preventive dental studio across Jakarta and BSD City with EN 13060 Class-B vacuum sterilization and transparent pricing.',
  telephone: '+62-21-5091-8820',
  priceRange: 'Rp 350.000 - Rp 38.000.000',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '3420',
  },
  department: BRANCHES.map((b) => ({
    '@type': 'Dentist',
    name: b.name,
    telephone: b.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.address,
      addressLocality: b.city,
      addressCountry: 'ID',
    },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#16211E]">
        <JsonLd data={clinicSchema} />
        <LanguageProvider>
          <BookingProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <MobileThumbBar />
            <BookingDrawer />
            <EmergencyModal />
          </BookingProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
