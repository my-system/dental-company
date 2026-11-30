import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { DOCTORS, getDoctorBySlug } from '@/lib/data/doctors';
import { DoctorDetailView } from '@/components/pages/DoctorDetailView';
import { JsonLd } from '@/components/ui/JsonLd';

export function generateStaticParams() {
  return DOCTORS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) return { title: 'Dokter Tidak Ditemukan | Alba Dental Studio' };
  return {
    title: `${doctor.name} | Alba Dental Studio`,
    description: `${doctor.specialtyName.id} · STR ${doctor.strNumber} · ${doctor.education}`,
  };
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) notFound();

  const physicianJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.name,
    medicalSpecialty: doctor.specialtyName.en,
    alumniOf: doctor.education,
    identifier: doctor.strNumber,
    worksFor: {
      '@type': 'Dentist',
      name: 'Alba Dental Studio',
    },
  };

  return (
    <>
      <JsonLd data={physicianJsonLd} />
      <DoctorDetailView doctor={doctor} />
    </>
  );
}
