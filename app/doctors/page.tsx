import React from 'react';
import type { Metadata } from 'next';
import { DoctorsView } from '@/components/pages/DoctorsView';

export const metadata: Metadata = {
  title: 'Tim Dokter Gigi Spesialis | Alba Dental Studio',
  description:
    'Temui 6 dokter gigi spesialis berizin STR & SIP aktif di Alba Dental Studio: Sp.Pros, Sp.Ort, Sp.KG, Sp.B.M.M., Sp.KGA, dan Sp.Perio.',
};

export default function DoctorsPage() {
  return <DoctorsView />;
}
