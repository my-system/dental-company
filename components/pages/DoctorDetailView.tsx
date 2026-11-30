'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Check, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { Doctor } from '@/lib/schemas';
import { getBranchById } from '@/lib/data/branches';
import { getTreatmentOrDefault } from '@/lib/data/treatments';
import { CLINICAL_CASES } from '@/lib/data/cases';
import { formatMinutesShort } from '@/lib/format';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ClinicalImage } from '@/components/ui/ClinicalImage';
import { BeforeAfterSlider } from '@/components/modules/BeforeAfterSlider';

export function DoctorDetailView({ doctor }: { doctor: Doctor }) {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer } = useBooking();

  const relatedCases = CLINICAL_CASES.filter((c) => c.doctorSlug === doctor.slug);

  return (
    <div className="pt-24 md:pt-28 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <Breadcrumbs
            items={[
              { label: locale === 'id' ? 'Beranda' : 'Home', href: '/' },
              { label: copy.nav.doctors, href: '/doctors' },
              { label: doctor.name },
            ]}
          />

          {/* Doctor Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 relative aspect-[3/4] rounded-xl overflow-hidden border border-[#DFDBD2] bg-[#F2EFE9]">
              <ClinicalImage
                src={doctor.image}
                alt={doctor.name}
                sizes="(max-width: 1024px) 100vw, 33vw"
                priority
                className="object-cover object-top"
              />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="text-sm font-medium text-[#7D5E2A]">
                  {doctor.specialtyCode} · {doctor.college} · {doctor.languages.join(' / ')}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl text-[#16211E] mt-1.5 leading-[1.08]">
                  {doctor.name}
                </h1>
                <p className="text-base text-[#43504B] mt-2">{t(doctor.specialtyName)}</p>
              </div>

              <blockquote className="p-6 rounded-xl bg-[#F2EFE9] border border-[#DFDBD2] font-editorial text-xl sm:text-2xl text-[#16211E] leading-relaxed">
                &ldquo;{t(doctor.philosophyQuote)}&rdquo;
              </blockquote>

              {/* Verified Regulatory Credentials Ledger */}
              <div className="bg-white border border-[#DFDBD2] rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1E4D44]">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <span>
                    {locale === 'id'
                      ? 'Kredensial & Izin Praktik Terverifikasi'
                      : 'Verified Regulatory Credentials'}
                  </span>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#5C6662]">STR (Konsil Kedokteran Indonesia)</dt>
                    <dd className="tabular-data font-semibold text-[#16211E] mt-0.5">
                      {doctor.strNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C6662]">
                      {locale === 'id' ? 'Pendidikan & Pengalaman' : 'Education & Experience'}
                    </dt>
                    <dd className="font-medium text-[#16211E] mt-0.5">
                      {doctor.education} · {doctor.experienceYears} {locale === 'id' ? 'Tahun' : 'Years'}
                    </dd>
                  </div>
                  {Object.entries(doctor.sipByBranch).map(([bId, sip]) => {
                    const branch = getBranchById(bId as 'senopati' | 'pondok-indah' | 'menteng' | 'bsd-city');
                    return (
                      <div key={bId}>
                        <dt className="text-xs text-[#5C6662]">SIP {branch.shortName}</dt>
                        <dd className="tabular-data font-medium text-[#16211E] mt-0.5">{sip}</dd>
                      </div>
                    );
                  })}
                </dl>
                <p className="text-xs text-[#43504B] pt-3 border-t border-[#DFDBD2]">
                  {t(doctor.residencyNote)}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openBookingDrawer({
                      doctorSlug: doctor.slug,
                      branchId: doctor.branches[0],
                      treatmentSlug: doctor.eligibleTreatments[0],
                      initialStep: 4,
                    })
                  }
                  className="min-h-[50px] px-6 py-3 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {locale === 'id'
                      ? `Buat Janji dengan ${doctor.name.split(',')[0]}`
                      : `Book Consultation with ${doctor.name.split(',')[0]}`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clinical Focus & Weekly Practice Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-editorial text-2xl text-[#16211E] mb-4">
                {locale === 'id' ? 'Fokus Klinis Utama' : 'Primary Clinical Focus'}
              </h2>
              <ul className="space-y-3">
                {doctor.clinicalFocus.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#43504B]">
                    <Check className="w-4 h-4 text-[#1E4D44] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#DFDBD2]">
              <h3 className="text-sm font-semibold text-[#16211E] mb-3">
                {locale === 'id' ? 'Prosedur yang Ditangani' : 'Procedures Performed'}
              </h3>
              <div className="space-y-2">
                {doctor.eligibleTreatments.map((slug) => {
                  const tr = getTreatmentOrDefault(slug);
                  return (
                    <Link
                      key={slug}
                      href={`/treatments/${slug}`}
                      className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#FAF9F6] hover:bg-[#EDF4F2] text-sm text-[#16211E] transition-colors"
                    >
                      <span>{t(tr.name)}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#1E4D44]" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#16211E]">
                {locale === 'id' ? 'Jadwal Praktik Mingguan Multi-Cabang' : 'Weekly Multi-Branch Schedule'}
              </h2>
              <p className="text-xs text-[#5C6662] mt-1">
                {locale === 'id'
                  ? 'Klik cabang pada hari pilihan untuk langsung memilih slot jam.'
                  : 'Click any practice day to jump straight to live time slots.'}
              </p>
            </div>

            <div className="divide-y divide-[#DFDBD2] border-y border-[#DFDBD2]">
              {doctor.weeklySchedule.map((row) => {
                const branch = getBranchById(row.branchId);
                return (
                  <div
                    key={`${row.dayIndex}-${row.branchId}`}
                    className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="min-w-[110px]">
                      <span className="text-sm font-semibold text-[#16211E]">
                        {t(row.dayLabel)}
                      </span>
                    </div>
                    <div className="text-sm text-[#43504B] flex-1">
                      <span>{branch.shortName}</span>
                      <span aria-hidden="true" className="mx-2 text-[#969086]">·</span>
                      <span className="tabular-data">
                        {formatMinutesShort(row.startMin)} – {formatMinutesShort(row.endMin)} WIB
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBookingDrawer({
                          doctorSlug: doctor.slug,
                          branchId: row.branchId,
                          treatmentSlug: doctor.eligibleTreatments[0],
                          initialStep: 4,
                        })
                      }
                      className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#EDF4F2] text-[#1E4D44] hover:bg-[#1E4D44] hover:text-white text-xs font-medium transition-colors whitespace-nowrap"
                    >
                      {locale === 'id' ? 'Pilih Slot' : 'View Slots'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Clinical Cases */}
        {relatedCases.length > 0 && (
          <section className="space-y-6">
            <h2 className="font-editorial text-3xl text-[#16211E]">
              {locale === 'id'
                ? 'Kasus Klinis yang Ditangani'
                : 'Documented Clinical Cases Led'}
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {relatedCases.map((c) => (
                <BeforeAfterSlider key={c.id} clinicalCase={c} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
