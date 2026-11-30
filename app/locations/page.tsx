import React from 'react';
import type { Metadata } from 'next';
import { LocationsView } from '@/components/pages/LocationsView';

export const metadata: Metadata = {
  title: '4 Lokasi Studio Jakarta & BSD | Alba Dental Studio',
  description:
    'Kunjungi Alba Dental Studio di Senopati Flagship, Pondok Indah, Menteng Heritage, dan The Breeze BSD City. Dilengkapi CBCT 3D, iTero 5D, dan Kids Sensory Room.',
};

export default function LocationsPage() {
  return <LocationsView />;
}
