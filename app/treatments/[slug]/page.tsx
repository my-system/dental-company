import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { TREATMENTS, getTreatmentBySlug } from '@/lib/data/treatments';
import { TreatmentDetailView } from '@/components/pages/TreatmentDetailView';
import { JsonLd } from '@/components/ui/JsonLd';

export function generateStaticParams() {
  return TREATMENTS.map((tr) => ({ slug: tr.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) return { title: 'Perawatan Tidak Ditemukan | Alba Dental Studio' };
  return {
    title: `${treatment.name.id} | Alba Dental Studio`,
    description: treatment.shortSummary.id,
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) notFound();

  const procedureJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: treatment.name.en,
    alternateName: treatment.name.id,
    description: treatment.anxietyFreeIntro.en,
    procedureType: treatment.category,
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: treatment.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q.id,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a.id,
      },
    })),
  };

  return (
    <>
      <JsonLd data={procedureJsonLd} />
      <JsonLd data={faqJsonLd} />
      <TreatmentDetailView treatment={treatment} />
    </>
  );
}
