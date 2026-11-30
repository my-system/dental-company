import React from 'react';
import type { Metadata } from 'next';
import { PricingView } from '@/components/pages/PricingView';

export const metadata: Metadata = {
  title: 'Biaya Perawatan, Cicilan 0% & Asuransi | Alba Dental Studio',
  description:
    'Hitung estimasi biaya perawatan gigi transparan, potongan paket 8%, cicilan 0% hingga 12 bulan, serta cek rekanan asuransi cashless AdMedika & Allianz.',
};

export default function PricingPage() {
  return <PricingView />;
}
