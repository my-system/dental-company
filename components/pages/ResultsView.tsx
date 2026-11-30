'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { CLINICAL_CASES, PATIENT_STORIES } from '@/lib/data/cases';
import { getDoctorBySlug } from '@/lib/data/doctors';
import { getTreatmentOrDefault } from '@/lib/data/treatments';
import { TreatmentSlug } from '@/lib/schemas';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BeforeAfterSlider } from '@/components/modules/BeforeAfterSlider';

type CaseTreatmentFilter = 'all' | TreatmentSlug;
type ConcernFilter = 'all' | 'gaps' | 'crowding' | 'discoloration' | 'worn-teeth';

export function ResultsView() {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer } = useBooking();
  const [featuredCaseId, setFeaturedCaseId] = useState<string>(CLINICAL_CASES[0].id);
  const [treatmentFilter, setTreatmentFilter] = useState<CaseTreatmentFilter>('all');
  const [concernFilter, setConcernFilter] = useState<ConcernFilter>('all');

  const featuredCase =
    CLINICAL_CASES.find((c) => c.id === featuredCaseId) ?? CLINICAL_CASES[0];
  const featuredDoctor = getDoctorBySlug(featuredCase.doctorSlug);
  const featuredTreatment = getTreatmentOrDefault(featuredCase.treatmentSlug);

  const filtered = useMemo(() => {
    return CLINICAL_CASES.filter((c) => {
      if (treatmentFilter !== 'all' && c.treatmentSlug !== treatmentFilter) return false;
      if (concernFilter !== 'all' && c.concernTag !== concernFilter) return false;
      return true;
    });
  }, [treatmentFilter, concernFilter]);

  return (
    <div className="pt-24 md:pt-28 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <Breadcrumbs
            items={[
              { label: locale === 'id' ? 'Beranda' : 'Home', href: '/' },
              { label: copy.nav.results },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#7D5E2A] mb-2">
              {locale === 'id' ? 'Galeri Kasus Klinis Terverifikasi' : 'Verified Clinical Case Archive'}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#16211E]">
              {locale === 'id'
                ? 'Hasil Sebelum & Sesudah dalam Pencahayaan Klinis Asli'
                : 'Before & After Outcomes Under Unedited Clinical Lighting'}
            </h1>
            <p className="mt-4 text-base text-[#43504B] leading-relaxed">
              {locale === 'id'
                ? 'Geser pembatas vertikal secara langsung atau gunakan tombol panah keyboard untuk membandingkan foto klinis awal dan hasil akhir perawatan.'
                : 'Drag the vertical handle smoothly or use your keyboard arrow keys to compare baseline and post-treatment clinical photography.'}
            </p>
          </div>
        </div>

        {/* FEATURED INTERACTIVE BEFORE & AFTER COMPARISON STUDIO */}
        <section
          aria-labelledby="featured-comparison-heading"
          className="bg-white border border-[#DFDBD2] rounded-2xl overflow-hidden"
        >
          {/* Case Selector Strip */}
          <div className="px-5 sm:px-7 py-4 bg-[#FAF9F6] border-b border-[#DFDBD2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7D5E2A]">
                {locale === 'id'
                  ? 'Studio Perbandingan Interaktif'
                  : 'Interactive Comparison Studio'}
              </p>
              <h2
                id="featured-comparison-heading"
                className="font-editorial text-2xl text-[#16211E] leading-tight"
              >
                {locale === 'id'
                  ? 'Bandingkan Prosedur Pilihan Secara Detail'
                  : 'Inspect Signature Clinical Transformations'}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={
                locale === 'id' ? 'Pilih kasus untuk dibandingkan' : 'Select case to compare'
              }
              className="flex flex-wrap gap-1.5"
            >
              {CLINICAL_CASES.map((item) => {
                const tr = getTreatmentOrDefault(item.treatmentSlug);
                const active = item.id === featuredCase.id;
                const shortLabel =
                  item.id === 'case-veneer-diastema'
                    ? locale === 'id'
                      ? 'Veneer · Celah'
                      : 'Veneers · Gaps'
                    : item.id === 'case-aligner-crowding'
                      ? locale === 'id'
                        ? 'Aligner 3D'
                        : 'Clear Aligners'
                      : item.id === 'case-whitening-stain'
                        ? 'Laser Whitening'
                        : locale === 'id'
                          ? 'Veneer · Tepi Aus'
                          : 'Veneers · Worn';
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    title={t(tr.name)}
                    onClick={() => setFeaturedCaseId(item.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium min-h-[40px] whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#1E4D44] text-[#FAF9F6]'
                        : 'bg-white border border-[#DFDBD2] text-[#43504B] hover:border-[#969086] hover:text-[#16211E]'
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 7:5 Split Stage: Large Interactive Drag Slider + Clinical Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#DFDBD2]">
              <BeforeAfterSlider
                key={featuredCase.id}
                clinicalCase={featuredCase}
                variant="stage"
                priority
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#7D5E2A]">
                    {t(featuredTreatment.name)}
                  </span>
                  <span className="tabular-data text-[#5C6662]">
                    {featuredCase.consentCode}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-3xl text-[#16211E] leading-[1.12]">
                    {t(featuredCase.title)}
                  </h3>
                  <p className="mt-3 text-sm text-[#43504B] leading-relaxed">
                    {t(featuredCase.protocolSummary)}
                  </p>
                </div>

                {/* 3-Column Clinical Case Spec Strip */}
                <div className="grid grid-cols-3 rounded-xl bg-[#FAF9F6] border border-[#DFDBD2] divide-x divide-[#DFDBD2]">
                  <div className="px-3 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C6662]">
                      {locale === 'id' ? 'Durasi' : 'Duration'}
                    </p>
                    <p className="tabular-data text-xs sm:text-sm font-semibold text-[#16211E] mt-1">
                      {t(featuredCase.durationLabel)}
                    </p>
                  </div>
                  <div className="px-3 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C6662]">
                      {locale === 'id' ? 'Kunjungan' : 'Visits'}
                    </p>
                    <p className="tabular-data text-xs sm:text-sm font-semibold text-[#16211E] mt-1">
                      {t(featuredCase.visitsLabel)}
                    </p>
                  </div>
                  <div className="px-3 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C6662]">
                      {locale === 'id' ? 'Spesialis' : 'Specialist'}
                    </p>
                    <p className="text-xs font-semibold text-[#16211E] mt-1 leading-snug">
                      {featuredDoctor ? featuredDoctor.name : featuredTreatment.specialistRole}
                    </p>
                  </div>
                </div>

                {/* Informed Consent Verification Callout */}
                <div className="rounded-xl bg-[#EAF1EE] border border-[#1E4D44]/15 px-4 py-3 flex items-start gap-2.5 text-xs text-[#16211E]">
                  <ShieldCheck
                    className="w-4 h-4 text-[#1E4D44] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">
                    {locale === 'id'
                      ? 'Dokumentasi foto klinis asli dengan persetujuan tertulis pasien (Informed Consent Medis) tanpa retouching warna.'
                      : 'Authentic clinical photography with written patient Informed Consent and zero digital shade retouching.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 border-t border-[#DFDBD2]">
                <button
                  type="button"
                  onClick={() =>
                    openBookingDrawer({
                      treatmentSlug: featuredCase.treatmentSlug,
                      doctorSlug: featuredCase.doctorSlug,
                      initialStep: 1,
                    })
                  }
                  className="flex-1 min-h-[48px] px-4 py-2.5 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {locale === 'id'
                      ? 'Konsultasi Kasus Serupa'
                      : 'Book Similar Consultation'}
                  </span>
                </button>
                <Link
                  href={`/treatments/${featuredCase.treatmentSlug}`}
                  className="sm:flex-none min-h-[48px] px-4 py-2.5 rounded-lg border border-[#DFDBD2] bg-white text-[#16211E] hover:border-[#1E4D44] hover:text-[#1E4D44] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>{locale === 'id' ? 'Detail Prosedur' : 'Procedure'}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Ethical Clinical Informed Consent Notice */}
        <div className="p-5 rounded-xl bg-[#EDF4F2] border border-[#1E4D44]/20 flex items-start gap-3 text-sm text-[#16211E]">
          <ShieldCheck className="w-5 h-5 text-[#1E4D44] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            {locale === 'id'
              ? 'Seluruh dokumentasi foto klinis dipublikasikan berdasarkan persetujuan tertulis pasien (Informed Consent Medis) tanpa manipulasi warna digital. Hasil dapat bervariasi bergantung pada kondisi email, gusi, dan kepatuhan perawatan masing-masing individu.'
              : 'All clinical photographs are published with explicit written patient Informed Consent under consistent clinical lighting without digital shade manipulation. Individual outcomes vary by oral biology.'}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white border border-[#DFDBD2] rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="group"
            aria-label={locale === 'id' ? 'Filter berdasarkan perawatan' : 'Filter by treatment'}
            className="flex flex-wrap gap-1.5"
          >
            {[
              { id: 'all' as const, label: { id: 'Semua Kasus', en: 'All Cases' } },
              { id: 'porcelain-veneers' as const, label: { id: 'Veneer Porselen', en: 'Porcelain Veneers' } },
              { id: 'clear-aligners' as const, label: { id: 'Aligner 3D', en: 'Clear Aligners' } },
              { id: 'laser-whitening' as const, label: { id: 'Laser Whitening', en: 'Laser Whitening' } },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={treatmentFilter === item.id}
                onClick={() => setTreatmentFilter(item.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium min-h-[42px] transition-colors whitespace-nowrap ${
                  treatmentFilter === item.id
                    ? 'bg-[#1E4D44] text-[#FAF9F6]'
                    : 'bg-[#FAF9F6] border border-[#DFDBD2] text-[#43504B]'
                }`}
              >
                {t(item.label)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="concern-filter" className="text-xs font-medium text-[#5C6662]">
              {locale === 'id' ? 'Keluhan:' : 'Concern:'}
            </label>
            <select
              id="concern-filter"
              value={concernFilter}
              onChange={(e) => setConcernFilter(e.target.value as ConcernFilter)}
              className="min-h-[44px] px-3.5 rounded-lg border border-[#DFDBD2] bg-[#FAF9F6] text-sm text-[#16211E]"
            >
              <option value="all">{locale === 'id' ? 'Semua Keluhan' : 'All Concerns'}</option>
              <option value="gaps">{locale === 'id' ? 'Celah Gigi (Diastema)' : 'Gaps (Diastema)'}</option>
              <option value="crowding">{locale === 'id' ? 'Gigi Berjejal' : 'Crowding'}</option>
              <option value="discoloration">{locale === 'id' ? 'Perubahan Warna' : 'Discoloration'}</option>
              <option value="worn-teeth">{locale === 'id' ? 'Tepi Gigi Aus' : 'Worn Edges'}</option>
            </select>
          </div>
        </div>

        {/* Before–After Case Grid */}
        {filtered.length === 0 ? (
          <div className="p-10 rounded-xl bg-white border border-[#DFDBD2] text-center space-y-3">
            <p className="text-sm text-[#43504B]">
              {locale === 'id'
                ? 'Tidak ada kasus yang cocok dengan filter tersebut.'
                : 'No documented cases match those filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setTreatmentFilter('all');
                setConcernFilter('all');
              }}
              className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1E4D44] text-white text-sm font-medium"
            >
              {locale === 'id' ? 'Tampilkan Semua Kasus' : 'Show All Cases'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filtered.map((c) => (
              <BeforeAfterSlider key={c.id} clinicalCase={c} />
            ))}
          </div>
        )}

        {/* Empathetic Patient Stories */}
        <section className="pt-8 border-t border-[#DFDBD2] space-y-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7D5E2A] mb-2">
              {locale === 'id' ? 'Cerita Pasien Bebas Cemas' : 'Verified Patient Stories'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#16211E]">
              {locale === 'id'
                ? 'Dari Rasa Cemas Menuju Kunjungan yang Tenang'
                : 'From Dental Anxiety to Calm Confidence'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PATIENT_STORIES.map((story) => (
              <article
                key={story.id}
                className="bg-white border border-[#DFDBD2] rounded-xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#1E4D44]">
                    {t(story.outcomeMetric)}
                  </p>
                  <p className="text-sm text-[#16211E] leading-relaxed">
                    &ldquo;{t(story.quote)}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-[#DFDBD2] text-xs space-y-0.5">
                  <p className="font-semibold text-[#16211E]">{story.patientName}</p>
                  <p className="text-[#5C6662]">{t(story.roleOrContext)}</p>
                  <p className="text-[#7D5E2A]">
                    {story.branchName} · {t(story.treatmentLabel)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
