import React from 'react';
import type { Metadata } from 'next';
import { AboutView } from '@/components/pages/AboutView';

export const metadata: Metadata = {
  title: 'Tentang Kami, Teknologi 3D & Sterilisasi Class-B | Alba Dental Studio',
  description:
    'Pelajari filosofi bebas cemas Alba Dental Studio, teknologi CBCT 3D, iTero 5D, autoklaf vakum EN 13060 Class-B, serta kepatuhan Akreditasi Paripurna & UU PDP.',
};

export default function AboutPage() {
  return <AboutView />;
}
