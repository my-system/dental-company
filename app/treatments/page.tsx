import React from 'react';
import type { Metadata } from 'next';
import { TreatmentsView } from '@/components/pages/TreatmentsView';

export const metadata: Metadata = {
  title: 'Perawatan Gigi Spesialis | Alba Dental Studio',
  description:
    'Jelajahi 8 prosedur klinis Alba Dental Studio: Scaling AirFlow, Veneer Porselen E.max, Aligner 3D, Saluran Akar Mikroskopik, Implan, Bleaching, Gigi Anak, & Gigi Bungsu.',
};

export default function TreatmentsPage() {
  return <TreatmentsView />;
}
