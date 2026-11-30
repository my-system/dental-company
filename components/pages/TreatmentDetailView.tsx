'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { Treatment } from '@/lib/schemas';
import { DOCTORS } from '@/lib/data/doctors';
import { formatIdr, formatIdrRange } from '@/lib/format';
import { calculateTreatmentEstimate } from '@/lib/pricing';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ClinicalImage } from '@/components/ui/ClinicalImage';

export function TreatmentDetailView({ treatment }: { treatment: Treatment }) {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer } = useBooking();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const eligibleDoctors = DOCTORS.filter((d) =>
    d.eligibleTreatments.includes(treatment.slug)
  );

  const estimate = calculateTreatmentEstimate(
    [{ treatmentSlug: treatment.slug, quantity: 1 }],
    'standard'
  );

  return (
    <div className="pt-24 md:pt-28 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <Breadcrumbs
            items={[
              { label: locale === 'id' ? 'Beranda' : 'Home', href: '/' },
              { label: copy.nav.treatments, href: '/treatments' },
              { label: t(treatment.name) },
            ]}
          />

          {/* 1. Split Clinical Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C6662] mb-3">
                  <span className="text-[#7D5E2A] font-medium">{treatment.specialistRole}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-data inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {treatment.durationMinutes} min
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{t(treatment.visitsLabel)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(treatment.painComfortLabel)}</span>
                </div>

                <h1 className="font-editorial text-4xl sm:text-5xl text-[#16211E] leading-[1.1]">
                  {t(treatment.name)}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-[#43504B] leading-relaxed">
                  {t(treatment.anxietyFreeIntro)}
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white border border-[#DFDBD2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#5C6662]">
                    {locale === 'id' ? 'Kisaran Biaya Indikatif' : 'Indicative Fee Range'}
                  </p>
                  <p className="tabular-data text-2xl font-semibold text-[#16211E] mt-0.5">
                    {formatIdrRange(treatment.priceMinIdr, treatment.priceMaxIdr)}
                  </p>
                  <p className="text-xs text-[#5C6662]">{t(treatment.unitLabel)}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openBookingDrawer({
                      treatmentSlug: treatment.slug,
                      doctorSlug: eligibleDoctors[0]?.slug,
                      initialStep: 1,
                    })
                  }
                  className="min-h-[50px] px-6 py-3 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {locale === 'id' ? 'Jadwalkan Perawatan Ini' : 'Book This Treatment'}
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#DFDBD2] bg-[#F2EFE9]">
              <ClinicalImage
                src={treatment.image}
                alt={t(treatment.name)}
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* 2. Who Is This For + Comfort Protocol */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-8 space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#16211E]">
              {locale === 'id' ? 'Kapan Perawatan Ini Disarankan?' : 'Who Is This Procedure Ideal For?'}
            </h2>
            <ul className="space-y-3">
              {treatment.idealFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#43504B]">
                  <Check className="w-4 h-4 text-[#1E4D44] shrink-0 mt-1" aria-hidden="true" />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#EDF4F2] border border-[#1E4D44]/25 rounded-xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1E4D44]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              <span>
                {locale === 'id'
                  ? 'Protokol Kenyamanan & Bebas Cemas'
                  : 'Pain-Free & Comfort Protocol'}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#16211E] leading-relaxed">
              {t(treatment.comfortProtocol)}
            </p>
            <p className="text-xs text-[#43504B] pt-3 border-t border-[#1E4D44]/15">
              {treatment.insuranceEligible
                ? locale === 'id'
                  ? 'Umumnya memenuhi syarat manfaat asuransi rawat jalan gigi (cashless & reimbursement).'
                  : 'Generally eligible under outpatient dental insurance riders (cashless & reimbursement).'
                : locale === 'id'
                  ? 'Tindakan estetika/rekonstruksi khusus — tersedia cicilan 0% hingga 12 bulan.'
                  : 'Elective aesthetic/restorative procedure — 0% installment plans up to 12 months available.'}
            </p>
          </div>
        </div>

        {/* 3. Step-by-Step Clinical Timeline */}
        <section className="space-y-6">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#16211E]">
            {locale === 'id' ? 'Tahapan Perawatan di Studio Kami' : 'What to Expect Step by Step'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {treatment.clinicalSteps.map((st) => (
              <div
                key={st.stepNumber}
                className="p-6 rounded-xl bg-white border border-[#DFDBD2] space-y-2.5"
              >
                <span className="tabular-data text-xs font-semibold text-[#7D5E2A]">
                  {st.stepNumber}
                </span>
                <h3 className="text-base font-semibold text-[#16211E] leading-snug">
                  {t(st.title)}
                </h3>
                <p className="text-sm text-[#43504B] leading-relaxed">{t(st.description)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Transparent Cost & 0% Installment Mini-Card */}
        <section className="bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-2">
            <p className="text-xs font-medium text-[#7D5E2A]">
              {locale === 'id' ? 'Rincian Biaya & Cicilan 0%' : 'Transparent Cost & 0% Plans'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#16211E]">
              {formatIdrRange(treatment.priceMinIdr, treatment.priceMaxIdr)}{' '}
              <span className="text-base font-sans text-[#5C6662]">{t(treatment.unitLabel)}</span>
            </h2>
            <p className="text-xs text-[#5C6662] leading-relaxed">{copy.pricing.disclaimer}</p>
          </div>
          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 text-xs text-[#43504B] tabular-data">
              {estimate.installments
                .filter((i) => i.eligible)
                .map((i) => (
                  <p key={i.months}>
                    {i.months} {locale === 'id' ? 'bln 0%' : 'mo 0%'}:{' '}
                    <strong className="text-[#1E4D44]">
                      {formatIdr(i.monthlyMinIdr)} – {formatIdr(i.monthlyMaxIdr)}/bln
                    </strong>
                  </p>
                ))}
              {estimate.installments.every((i) => !i.eligible) && (
                <p>
                  {locale === 'id'
                    ? 'Cicilan 0% tersedia untuk total perawatan mulai Rp 3.000.000'
                    : '0% installments unlock for combined visits starting Rp 3,000,000'}
                </p>
              )}
            </div>
            <Link
              href="/pricing"
              className="min-h-[46px] px-5 py-2.5 rounded-lg border border-[#1E4D44] text-[#1E4D44] hover:bg-[#1E4D44] hover:text-white text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>{locale === 'id' ? 'Buka Kalkulator Penuh' : 'Open Full Estimator'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 5. Eligible Specialists */}
        <section className="space-y-6">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#16211E]">
            {locale === 'id'
              ? 'Dokter Spesialis yang Menangani Prosedur Ini'
              : 'Eligible Specialists for This Procedure'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eligibleDoctors.map((doc) => (
              <div
                key={doc.slug}
                className="bg-white border border-[#DFDBD2] rounded-xl p-5 flex items-center gap-4"
              >
                <div className="relative w-20 h-24 rounded-lg overflow-hidden shrink-0 bg-[#F2EFE9]">
                  <ClinicalImage
                    src={doc.image}
                    alt={doc.name}
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="text-xs font-medium text-[#7D5E2A]">{doc.specialtyCode}</p>
                  <h3 className="font-editorial text-xl text-[#16211E] leading-snug">
                    <Link href={`/doctors/${doc.slug}`} className="hover:text-[#1E4D44]">
                      {doc.name}
                    </Link>
                  </h3>
                  <p className="text-[11px] text-[#5C6662] tabular-data">STR {doc.strNumber}</p>
                  <div className="pt-1 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openBookingDrawer({
                          treatmentSlug: treatment.slug,
                          doctorSlug: doc.slug,
                          branchId: doc.branches[0],
                          initialStep: 4,
                        })
                      }
                      className="text-xs font-semibold text-[#1E4D44] hover:underline"
                    >
                      {locale === 'id' ? 'Buat Janji →' : 'Book Now →'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Procedure FAQ Accordion */}
        <section className="max-w-3xl space-y-6">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#16211E]">
            {locale === 'id' ? 'Pertanyaan yang Sering Diajukan' : 'Frequently Asked Questions'}
          </h2>
          <div className="divide-y divide-[#DFDBD2] border-y border-[#DFDBD2]">
            {treatment.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 min-h-[56px]"
                  >
                    <span className="text-base font-medium text-[#16211E]">{t(faq.q)}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#5C6662] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm sm:text-base text-[#43504B] leading-relaxed">
                      {t(faq.a)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
