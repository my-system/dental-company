'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { TREATMENTS } from '@/lib/data/treatments';
import { formatIdrRange } from '@/lib/format';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ClinicalImage } from '@/components/ui/ClinicalImage';
import { SymptomTriageExplorer } from '@/components/modules/SymptomTriageExplorer';

type FilterGroup = 'all' | 'preventive' | 'aesthetic-ortho' | 'pain-urgent' | 'pediatric';

export function TreatmentsView() {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer } = useBooking();
  const [filter, setFilter] = useState<FilterGroup>('all');

  const items = useMemo(() => {
    if (filter === 'all') return TREATMENTS;
    return TREATMENTS.filter((tr) => tr.personaGroup === filter);
  }, [filter]);

  return (
    <div className="pt-24 md:pt-28 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Breadcrumbs
          items={[
            { label: locale === 'id' ? 'Beranda' : 'Home', href: '/' },
            { label: copy.nav.treatments },
          ]}
        />

        <div className="max-w-3xl mb-10">
          <p className="text-sm font-medium text-[#7D5E2A] mb-2">
            {locale === 'id' ? '8 Prosedur Klinis Utama' : '8 Core Clinical Procedures'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#16211E]">
            {locale === 'id'
              ? 'Perawatan Gigi Spesialis dengan Kisaran Biaya Transparan'
              : 'Specialist Dental Procedures with Honest Upfront Pricing'}
          </h1>
          <p className="mt-4 text-base text-[#43504B] leading-relaxed">
            {locale === 'id'
              ? 'Setiap tindakan diawali pemetaan digital yang tenang, protokol minim ngilu, serta jeda sterilisasi Class-B 15 menit.'
              : 'Every procedure starts with calm digital diagnostics, gentle comfort protocols, and a 15-minute Class-B room sterilization buffer.'}
          </p>
        </div>

        {/* Persona Filter Tabs */}
        <div
          role="group"
          aria-label={locale === 'id' ? 'Filter kategori perawatan' : 'Treatment category filter'}
          className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-lg bg-[#F2EFE9] border border-[#DFDBD2] mb-10"
        >
          {[
            { id: 'all' as const, label: { id: 'Semua Perawatan (8)', en: 'All Treatments (8)' } },
            { id: 'preventive' as const, label: { id: 'Preventif', en: 'Preventive' } },
            { id: 'aesthetic-ortho' as const, label: { id: 'Estetika & Ortodonti', en: 'Aesthetic & Ortho' } },
            { id: 'pain-urgent' as const, label: { id: 'Nyeri & Darurat', en: 'Pain & Urgent' } },
            { id: 'pediatric' as const, label: { id: 'Gigi Anak', en: 'Pediatric' } },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors min-h-[44px] whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-[#16211E] shadow-xs'
                  : 'text-[#43504B] hover:text-[#16211E]'
              }`}
            >
              {t(tab.label)}
            </button>
          ))}
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((tr) => (
            <article
              key={tr.slug}
              className="bg-white border border-[#DFDBD2] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/treatments/${tr.slug}`}
                  className="block relative aspect-[16/9] bg-[#F2EFE9]"
                >
                  <ClinicalImage
                    src={tr.image}
                    alt={t(tr.name)}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </Link>
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5C6662]">
                    <span className="text-[#7D5E2A] font-medium">{tr.specialistRole}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-data">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {tr.durationMinutes} min
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t(tr.painComfortLabel)}</span>
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#16211E] mt-2 leading-snug">
                    <Link
                      href={`/treatments/${tr.slug}`}
                      className="hover:text-[#1E4D44] transition-colors"
                    >
                      {t(tr.name)}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#43504B] mt-2.5 leading-relaxed">
                    {t(tr.shortSummary)}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#DFDBD2] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="tabular-data text-base font-semibold text-[#16211E]">
                    {formatIdrRange(tr.priceMinIdr, tr.priceMaxIdr)}
                  </p>
                  <p className="text-xs text-[#5C6662]">
                    {t(tr.unitLabel)} · {t(tr.visitsLabel)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/treatments/${tr.slug}`}
                    className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#1E4D44] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>{locale === 'id' ? 'Pelajari Prosedur' : 'Explore Procedure'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openBookingDrawer({
                        treatmentSlug: tr.slug,
                        initialStep: 1,
                      })
                    }
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.nav.bookVisit}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Embedded Symptom Triage Explorer */}
      <SymptomTriageExplorer />
    </div>
  );
}
