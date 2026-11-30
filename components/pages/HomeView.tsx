'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { ALBA_ASSETS } from '@/lib/data/assets';
import { BRANCHES } from '@/lib/data/branches';
import { TREATMENTS, getTreatmentOrDefault } from '@/lib/data/treatments';
import { DOCTORS } from '@/lib/data/doctors';
import { CLINICAL_CASES } from '@/lib/data/cases';
import { INSURANCE_PARTNERS } from '@/lib/data/insurance';
import {
  formatIdrRange,
  getBranchLiveStatus,
} from '@/lib/format';
import {
  generateAvailableSlots,
  getDeterministicBookedIntervals,
  getDoctorShiftForDate,
  getEligibleDoctors,
  getUpcomingDates,
} from '@/lib/scheduling';
import { BranchId, TreatmentSlug } from '@/lib/schemas';
import { ClinicalImage } from '@/components/ui/ClinicalImage';
import { SymptomTriageExplorer } from '@/components/modules/SymptomTriageExplorer';
import { SterilizationWalkthrough } from '@/components/modules/SterilizationWalkthrough';
import { BeforeAfterSlider } from '@/components/modules/BeforeAfterSlider';

const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function computeNextSlotSummary(
  heroBranch: BranchId,
  heroTreatment: TreatmentSlug,
  tomorrowSlotPrefix: string
) {
  const tomorrowIso = getUpcomingDates(3)[1];
  const eligible = getEligibleDoctors(heroBranch, heroTreatment);
  const treatment = getTreatmentOrDefault(heroTreatment);
  for (const doc of eligible) {
    const shiftInfo = getDoctorShiftForDate(doc, heroBranch, tomorrowIso);
    if (!shiftInfo) continue;
    const booked = getDeterministicBookedIntervals(
      doc.slug,
      heroBranch,
      tomorrowIso,
      shiftInfo.shift
    );
    const slots = generateAvailableSlots(
      shiftInfo.shift,
      treatment.durationMinutes,
      booked,
      undefined,
      shiftInfo.lunch
    );
    const firstAvail = slots.find((s) => s.status === 'available');
    if (firstAvail) {
      return {
        dateIso: tomorrowIso,
        startMin: firstAvail.startMin,
        doctorSlug: doc.slug,
        label: `${tomorrowSlotPrefix} ${firstAvail.label}`,
      };
    }
  }
  return {
    dateIso: tomorrowIso,
    startMin: 615,
    doctorSlug: eligible[0]?.slug ?? DOCTORS[0].slug,
    label: `${tomorrowSlotPrefix} 10:15 WIB`,
  };
}

export function HomeView() {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer, openEmergencyModal } = useBooking();

  // Hero Floating Frosted-Glass Quick-Booking Bar State
  const [heroBranch, setHeroBranch] = useState<BranchId>('senopati');
  const [heroTreatment, setHeroTreatment] = useState<TreatmentSlug>('airflow-scaling');
  const [bentoFilter, setBentoFilter] = useState<
    'all' | 'preventive' | 'aesthetic-ortho' | 'pain-urgent' | 'pediatric'
  >('all');

  const tomorrowSlotPrefix = copy.hero.tomorrowSlotPrefix;

  const nextSlotSummary = useMemo(
    () => computeNextSlotSummary(heroBranch, heroTreatment, tomorrowSlotPrefix),
    [heroBranch, heroTreatment, tomorrowSlotPrefix]
  );

  const filteredTreatments = useMemo(() => {
    if (bentoFilter === 'all') return TREATMENTS;
    return TREATMENTS.filter((tr) => tr.personaGroup === bentoFilter);
  }, [bentoFilter]);

  return (
    <div>
      {/* 1. 100vh FULL-BLEED ARCHITECTURAL SANCTUARY HERO */}
      <section className="relative min-h-svh md:h-svh md:min-h-[680px] md:max-h-[980px] w-full overflow-hidden flex flex-col justify-end bg-[#132924]">
        <div className="absolute inset-0">
          <ClinicalImage
            src={ALBA_ASSETS.heroStudioSenopati}
            alt="Sunlit travertine and warm oak sanctuary lounge at Alba Dental Studio Senopati"
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
          {/* Measured directional scrim for crisp WCAG AAA legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#132924]/88 via-[#132924]/30 to-[#132924]/50"
          />
        </div>

        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-24 sm:pb-24 md:pb-12 pt-24 md:pt-28 flex flex-col gap-7 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: CALM_EASE }}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-sm text-[#FAF9F6]/85 tracking-wide mb-3">
              {copy.hero.trustLine}
            </p>
            <h1 className="font-editorial text-[clamp(2.8rem,5.8vw,5.2rem)] font-medium leading-[1.04] text-[#FAF9F6]">
              {copy.hero.h1}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#FAF9F6]/90 max-w-xl leading-relaxed">
              {copy.hero.sub}
            </p>
          </motion.div>

          {/* Floating Frosted-Glass Quick-Booking Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.08, ease: CALM_EASE }}
            className="w-full rounded-2xl lg:rounded-full bg-[#FAF9F6]/92 backdrop-blur-md border border-white/70 shadow-[0_20px_50px_rgba(19,41,36,0.22)] p-3 sm:p-4 lg:pl-7 lg:pr-3 lg:py-2.5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 lg:gap-0 items-center">
              {/* Branch Select */}
              <div className="lg:col-span-3 lg:pr-5 lg:border-r lg:border-[#DFDBD2]">
                <label
                  htmlFor="hero-branch-select"
                  className="block text-[11px] font-medium text-[#5C6662] mb-0.5"
                >
                  {copy.hero.barBranch}
                </label>
                <select
                  id="hero-branch-select"
                  value={heroBranch}
                  onChange={(e) => setHeroBranch(e.target.value as BranchId)}
                  className="w-full bg-transparent text-sm font-semibold text-[#16211E] focus:outline-none min-h-[36px] cursor-pointer"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.shortName} · {b.city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Treatment Select */}
              <div className="lg:col-span-4 lg:px-5 lg:border-r lg:border-[#DFDBD2]">
                <label
                  htmlFor="hero-treatment-select"
                  className="block text-[11px] font-medium text-[#5C6662] mb-0.5"
                >
                  {copy.hero.barTreatment}
                </label>
                <select
                  id="hero-treatment-select"
                  value={heroTreatment}
                  onChange={(e) => setHeroTreatment(e.target.value as TreatmentSlug)}
                  className="w-full bg-transparent text-sm font-semibold text-[#16211E] focus:outline-none min-h-[36px] cursor-pointer"
                >
                  {TREATMENTS.map((tr) => (
                    <option key={tr.slug} value={tr.slug}>
                      {t(tr.name)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Next Available Slot Telemetry */}
              <div className="lg:col-span-3 lg:px-5">
                <p className="text-[11px] font-medium text-[#5C6662] mb-0.5">
                  {copy.hero.barSlot}
                </p>
                <p className="tabular-data text-sm font-semibold text-[#1E4D44] flex items-center gap-1.5 min-h-[36px]">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{nextSlotSummary.label}</span>
                </p>
              </div>

              {/* Quick-Booking CTA */}
              <div className="lg:col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    openBookingDrawer({
                      branchId: heroBranch,
                      treatmentSlug: heroTreatment,
                      doctorSlug: nextSlotSummary.doctorSlug,
                      dateIso: nextSlotSummary.dateIso,
                      slotStartMin: nextSlotSummary.startMin,
                      initialStep: 4,
                    })
                  }
                  className="w-full lg:w-auto min-h-[50px] px-6 py-3 rounded-xl lg:rounded-full bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>{copy.hero.barCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. QUICK-INTENT PERSONA STRIP (4-COL HAIRLINE GRID) */}
      <section className="bg-white border-b border-[#DFDBD2]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DFDBD2]">
            <Link
              href="/treatments/airflow-scaling"
              className="py-6 sm:px-5 first:pl-0 flex items-center justify-between gap-3 group"
            >
              <div>
                <p className="text-sm font-semibold text-[#16211E] group-hover:text-[#1E4D44] transition-colors">
                  {copy.quickIntent.scalingTitle}
                </p>
                <p className="text-xs text-[#5C6662] mt-0.5">{copy.quickIntent.scalingSub}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#5C6662] group-hover:text-[#1E4D44] shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href="/treatments/porcelain-veneers"
              className="py-6 sm:px-5 flex items-center justify-between gap-3 group"
            >
              <div>
                <p className="text-sm font-semibold text-[#16211E] group-hover:text-[#1E4D44] transition-colors">
                  {copy.quickIntent.aestheticTitle}
                </p>
                <p className="text-xs text-[#5C6662] mt-0.5">{copy.quickIntent.aestheticSub}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#5C6662] group-hover:text-[#1E4D44] shrink-0" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={openEmergencyModal}
              className="py-6 sm:px-5 text-left flex items-center justify-between gap-3 group w-full"
            >
              <div>
                <p className="text-sm font-semibold text-[#A61B29] flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.quickIntent.urgentTitle}</span>
                </p>
                <p className="text-xs text-[#5C6662] mt-0.5">{copy.quickIntent.urgentSub}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#A61B29] shrink-0" aria-hidden="true" />
            </button>

            <Link
              href="/treatments/pediatric-dentistry"
              className="py-6 sm:px-5 last:pr-0 flex items-center justify-between gap-3 group"
            >
              <div>
                <p className="text-sm font-semibold text-[#16211E] group-hover:text-[#1E4D44] transition-colors">
                  {copy.quickIntent.kidsTitle}
                </p>
                <p className="text-xs text-[#5C6662] mt-0.5">{copy.quickIntent.kidsSub}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#5C6662] group-hover:text-[#1E4D44] shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. MODULE 1 EMBEDDED — INTERACTIVE SYMPTOM TRIAGE EXPLORER */}
      <SymptomTriageExplorer />

      {/* 4. CURATED TREATMENTS BENTO GRID (4 PERSONAS SERVED) */}
      <section className="py-20 md:py-24 bg-[#FAF9F6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#7D5E2A] mb-2">
                {locale === 'id' ? 'Layanan Klinis Spesialis' : 'Specialist-Led Procedures'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#16211E]">
                {locale === 'id'
                  ? 'Perawatan Presisi dengan Biaya Terbuka Sejak Awal'
                  : 'Precision Care with Honest Upfront Rates'}
              </h2>
            </div>

            {/* Interactive Persona Filter Control */}
            <div
              role="group"
              aria-label={locale === 'id' ? 'Filter kategori perawatan' : 'Filter treatment category'}
              className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#F2EFE9] border border-[#DFDBD2]"
            >
              {[
                { id: 'all' as const, label: { id: 'Semua (8)', en: 'All (8)' } },
                { id: 'preventive' as const, label: { id: 'Preventif', en: 'Preventive' } },
                { id: 'aesthetic-ortho' as const, label: { id: 'Estetika & Ortho', en: 'Aesthetic & Ortho' } },
                { id: 'pain-urgent' as const, label: { id: 'Nyeri & Darurat', en: 'Pain & Urgent' } },
                { id: 'pediatric' as const, label: { id: 'Anak', en: 'Pediatric' } },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={bentoFilter === tab.id}
                  onClick={() => setBentoFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                    bentoFilter === tab.id
                      ? 'bg-white text-[#16211E] shadow-xs'
                      : 'text-[#43504B] hover:text-[#16211E]'
                  }`}
                >
                  {t(tab.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {filteredTreatments.map((tr, idx) => {
              const isWide = bentoFilter === 'all' && (idx === 0 || idx === 1);
              return (
                <article
                  key={tr.slug}
                  className={`${
                    isWide ? 'lg:col-span-6' : 'lg:col-span-4'
                  } bg-white border border-[#DFDBD2] rounded-xl p-6 flex flex-col justify-between gap-6 hover:border-[#969086] transition-colors`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5C6662]">
                      <span className="text-[#7D5E2A] font-medium">{tr.specialistRole}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-data">{tr.durationMinutes} min</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(tr.painComfortLabel)}</span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-[26px] text-[#16211E] mt-2.5 leading-snug">
                      <Link
                        href={`/treatments/${tr.slug}`}
                        className="hover:text-[#1E4D44] transition-colors"
                      >
                        {t(tr.name)}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#43504B] mt-2 leading-relaxed">
                      {t(tr.shortSummary)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DFDBD2] flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="tabular-data text-sm font-semibold text-[#16211E]">
                        {formatIdrRange(tr.priceMinIdr, tr.priceMaxIdr)}
                      </p>
                      <p className="text-xs text-[#5C6662]">{t(tr.unitLabel)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/treatments/${tr.slug}`}
                        className="text-xs font-medium text-[#1E4D44] hover:underline whitespace-nowrap py-2"
                      >
                        {locale === 'id' ? 'Detail →' : 'Details →'}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          openBookingDrawer({
                            treatmentSlug: tr.slug,
                            initialStep: 1,
                          })
                        }
                        className="px-3.5 py-2 rounded-lg bg-[#EDF4F2] text-[#1E4D44] hover:bg-[#1E4D44] hover:text-white text-xs font-medium transition-colors min-h-[40px] whitespace-nowrap"
                      >
                        {copy.nav.bookVisit}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MODULE 5 EMBEDDED — DEEP FOREST (#132924) STERILIZATION & PAIN-FREE WALKTHROUGH */}
      <SterilizationWalkthrough darkBand />

      {/* 6. HUMANIZED SPECIALIST SPOTLIGHT (4 FEATURED SPECIALISTS) */}
      <section className="py-20 md:py-24 bg-[#FAF9F6] border-b border-[#DFDBD2]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#7D5E2A] mb-2">
                {locale === 'id' ? 'Tim Dokter Spesialis Terverifikasi' : 'Verified Specialist Team'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#16211E]">
                {locale === 'id'
                  ? 'Ditangani Langsung Spesialis Berizin STR & SIP Aktif'
                  : 'Cared for Directly by Verified Indonesian Specialists'}
              </h2>
            </div>
            <Link
              href="/doctors"
              className="text-sm font-medium text-[#1E4D44] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>
                {locale === 'id' ? 'Lihat seluruh 6 spesialis' : 'Meet all 6 specialists'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DOCTORS.slice(0, 4).map((doc) => (
              <article
                key={doc.slug}
                className="bg-white border border-[#DFDBD2] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <Link href={`/doctors/${doc.slug}`} className="block relative aspect-[3/4] bg-[#F2EFE9]">
                    <ClinicalImage
                      src={doc.image}
                      alt={doc.name}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top hover:scale-[1.02] transition-transform duration-300"
                    />
                  </Link>
                  <div className="p-5">
                    <p className="text-xs text-[#7D5E2A] font-medium">
                      {doc.specialtyCode} · {doc.college}
                    </p>
                    <h3 className="font-editorial text-xl text-[#16211E] mt-1 leading-snug">
                      <Link href={`/doctors/${doc.slug}`} className="hover:text-[#1E4D44]">
                        {doc.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-[#5C6662] tabular-data mt-2">
                      STR {doc.strNumber}
                    </p>
                    <p className="text-xs text-[#43504B] mt-1">
                      {doc.education} · {doc.experienceYears} {locale === 'id' ? 'thn' : 'yrs'}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#DFDBD2] flex items-center justify-between gap-2">
                  <Link
                    href={`/doctors/${doc.slug}`}
                    className="text-xs font-medium text-[#43504B] hover:text-[#16211E] py-2"
                  >
                    {locale === 'id' ? 'Profil' : 'Profile'}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openBookingDrawer({
                        doctorSlug: doc.slug,
                        branchId: doc.branches[0],
                        treatmentSlug: doc.eligibleTreatments[0],
                        initialStep: 4,
                      })
                    }
                    className="px-3.5 py-2 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-xs font-medium transition-colors min-h-[40px] whitespace-nowrap"
                  >
                    {locale === 'id' ? 'Pilih Dokter' : 'Book Specialist'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MODULE 4 PREVIEW — FEATURED CLINICAL BEFORE–AFTER SLIDER */}
      <section className="py-20 md:py-24 bg-[#F2EFE9] border-b border-[#DFDBD2]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#7D5E2A] mb-2">
                {locale === 'id' ? 'Dokumentasi Hasil Klinis Asli' : 'Documented Clinical Outcomes'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#16211E]">
                {locale === 'id'
                  ? 'Perubahan Alami, Bukan Senyum yang Terlihat Buatan'
                  : 'Natural Harmony, Never Over-Processed'}
              </h2>
            </div>
            <Link
              href="/results"
              className="text-sm font-medium text-[#1E4D44] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>
                {locale === 'id' ? 'Buka seluruh galeri kasus' : 'Explore full case gallery'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {CLINICAL_CASES.slice(0, 2).map((c) => (
              <BeforeAfterSlider key={c.id} clinicalCase={c} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. TRANSPARENT PRICING & INSURANCE PREVIEW STRIP */}
      <section className="py-20 bg-[#FAF9F6] border-b border-[#DFDBD2]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm font-medium text-[#7D5E2A]">
                {locale === 'id' ? 'Transparansi Biaya Tanpa Kejutan' : 'Zero Bill Shock Guarantee'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#16211E] leading-[1.15]">
                {locale === 'id'
                  ? 'Rincian Biaya Terbuka, Cicilan 0%, & Rekanan Asuransi Cashless'
                  : 'Upfront IDR Ranges, 0% Installments & Cashless TPA Partners'}
              </h2>
              <p className="text-sm sm:text-base text-[#43504B] leading-relaxed">
                {locale === 'id'
                  ? 'Hitung estimasi perawatan Anda sebelum berkunjung, cek cakupan asuransi AdMedika/Allianz/Prudential, dan nikmati penyesuaian paket 8% untuk kombinasi perawatan.'
                  : 'Estimate your visit beforehand, verify AdMedika, Allianz, Prudential, or international expat reimbursement, and unlock an 8% Studio Care Bundle.'}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/pricing"
                  className="min-h-[48px] px-6 py-3 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <span>
                    {locale === 'id' ? 'Buka Kalkulator Biaya & Asuransi' : 'Open Cost & Insurance Estimator'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="grid grid-cols-2 gap-3">
                {TREATMENTS.slice(0, 4).map((tr) => (
                  <div key={tr.slug} className="p-4 rounded-xl bg-[#FAF9F6] border border-[#DFDBD2]">
                    <p className="text-xs font-medium text-[#16211E] truncate">{t(tr.name)}</p>
                    <p className="tabular-data text-sm font-semibold text-[#1E4D44] mt-1">
                      {formatIdrRange(tr.priceMinIdr, tr.priceMaxIdr)}
                    </p>
                    <p className="text-[11px] text-[#5C6662] mt-0.5">{t(tr.unitLabel)}</p>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-[#DFDBD2] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#43504B]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#1E4D44]">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{locale === 'id' ? 'Rekanan:' : 'Partners:'}</span>
                </span>
                {INSURANCE_PARTNERS.slice(0, 6).map((ins, i) => (
                  <React.Fragment key={ins.id}>
                    {i > 0 && <span aria-hidden="true">·</span>}
                    <span>{ins.name.split(' ')[0]}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. 4-BRANCH ARCHITECTURAL LOCATIONS STRIP */}
      <section className="py-20 md:py-24 bg-[#FAF9F6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#7D5E2A] mb-2">
                {locale === 'id' ? '4 Lokasi Jakarta & Tangerang' : '4 Jakarta & Tangerang Studios'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#16211E]">
                {locale === 'id'
                  ? 'Ruang Tenang yang Mudah Dijangkau di Sekitar Anda'
                  : 'Architectural Calm Across Four Urban Corridors'}
              </h2>
            </div>
            <Link
              href="/locations"
              className="text-sm font-medium text-[#1E4D44] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>{locale === 'id' ? 'Lihat detail fasilitas cabang' : 'Explore all studio facilities'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRANCHES.map((branch) => {
              const live = getBranchLiveStatus(branch, locale);
              return (
                <article
                  key={branch.id}
                  className="bg-white border border-[#DFDBD2] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[#F2EFE9]">
                      <ClinicalImage
                        src={branch.image}
                        alt={branch.name}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <p
                        className={`text-xs font-medium inline-flex items-center gap-1.5 ${
                          live.isOpen ? 'text-[#166534]' : 'text-[#5C6662]'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{live.label}</span>
                      </p>
                      <h3 className="font-editorial text-2xl text-[#16211E]">{branch.shortName}</h3>
                      <p className="text-xs text-[#43504B] flex items-start gap-1.5 leading-relaxed">
                        <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#5C6662]" aria-hidden="true" />
                        <span>{branch.address}</span>
                      </p>
                      <p className="text-xs text-[#5C6662]">{t(branch.parkingNote)}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3 border-t border-[#DFDBD2]">
                    <button
                      type="button"
                      onClick={() =>
                        openBookingDrawer({
                          branchId: branch.id,
                          initialStep: 2,
                        })
                      }
                      className="w-full min-h-[44px] px-4 py-2 rounded-lg border border-[#1E4D44] text-[#1E4D44] hover:bg-[#1E4D44] hover:text-[#FAF9F6] text-xs font-medium transition-colors"
                    >
                      {locale === 'id' ? `Buat Janji di ${branch.shortName}` : `Book at ${branch.shortName}`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. BOTTOM CALM CONVERSION BAND */}
      <section className="py-20 bg-[#EDF4F2] border-t border-[#DFDBD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-sm font-medium text-[#7D5E2A]">
            {locale === 'id' ? 'Tanpa Menghakimi · Mulai Kapan Saja Anda Siap' : 'Zero Judgment · Begin at Your Own Pace'}
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#16211E] leading-[1.12]">
            {locale === 'id'
              ? 'Sudah Lama Tidak ke Dokter Gigi? Tidak Apa-Apa.'
              : 'Been a While Since Your Last Visit? You Are Welcome Here.'}
          </h2>
          <p className="text-base text-[#43504B] max-w-2xl mx-auto leading-relaxed">
            {locale === 'id'
              ? 'Ceritakan rasa cemas atau keluhan Anda pada tim concierge kami. Kami akan mencarikan dokter yang paling tepat dan menyiapkan sesi tenang sesuai kenyamanan Anda.'
              : 'Share your concerns or dental anxiety with our concierge. We will match you with the gentlest specialist and tailor your suite for total comfort.'}
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openBookingDrawer()}
              className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{locale === 'id' ? 'Jadwalkan Kunjungan Online' : 'Schedule Visit Online'}</span>
            </button>
            <a
              href="https://wa.me/6281194008820?text=Halo%20Alba%20Dental%20Studio%2C%20saya%20ingin%20bertanya%20seputar%20jadwal%20kunjungan."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-lg border border-[#1E4D44] bg-white text-[#1E4D44] hover:bg-[#FAF9F6] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.nav.whatsapp}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
