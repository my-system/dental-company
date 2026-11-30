import React from 'react';
import type { Metadata } from 'next';
import { ResultsView } from '@/components/pages/ResultsView';

export const metadata: Metadata = {
  title: 'Hasil Klinis Sebelum & Sesudah | Alba Dental Studio',
  description:
    'Lihat dokumentasi sebelum dan sesudah veneer porselen E.max, aligner transparan 3D, dan bleaching cold-light dengan persetujuan klinis pasien.',
};

export default function ResultsPage() {
  return <ResultsView />;
}
