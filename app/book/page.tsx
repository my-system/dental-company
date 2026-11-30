import React from 'react';
import type { Metadata } from 'next';
import { BookView } from '@/components/pages/BookView';

export const metadata: Metadata = {
  title: 'Buat Janji Kunjungan | Alba Dental Studio',
  description:
    'Jadwalkan kunjungan dokter gigi spesialis di Senopati, Pondok Indah, Menteng, atau BSD City dengan alokasi slot real-time dan jeda sterilisasi Class-B 15 menit.',
};

export default function BookPage() {
  return <BookView />;
}
