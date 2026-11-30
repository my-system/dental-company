'use client';

import React from 'react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { TREATMENTS } from '@/lib/data/treatments';
import { DIAGNOSTIC_RATES } from '@/lib/data/insurance';
import { formatIdrRange } from '@/lib/format';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CostInstallmentEstimator } from '@/components/modules/CostInstallmentEstimator';

export function PricingView() {
  const { locale, copy, t } = useLanguage();

  return (
    <div className="pt-24 md:pt-28 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <Breadcrumbs
            items={[
              { label: locale === 'id' ? 'Beranda' : 'Home', href: '/' },
              { label: copy.nav.pricing },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#7D5E2A] mb-2">
              {locale === 'id' ? 'Transparansi Biaya Penuh' : 'Upfront Transparent Rates'}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#16211E]">
              {locale === 'id'
                ? 'Tanpa Biaya Kejutan. Ketahui Estimasi Anda Sebelum Berkunjung.'
                : 'No Surprise Bills. Ever.'}
            </h1>
            <p className="mt-4 text-base text-[#43504B] leading-relaxed">
              {locale === 'id'
                ? 'Setiap rencana perawatan disertai rincian tertulis yang Anda setujui terlebih dahulu sebelum tindakan dimulai.'
                : 'Every treatment plan comes with a written fee breakdown you review and approve before any procedure begins.'}
            </p>
          </div>
        </div>

        {/* Module 3 Full: Interactive Cost, Bundle & 0% Installment Estimator + Insurance Lookup */}
        <CostInstallmentEstimator />

        {/* Complete Rate Card Table */}
        <section className="bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-8 space-y-8">
          <div>
            <h2 className="font-editorial text-3xl text-[#16211E]">
              {locale === 'id'
                ? 'Daftar Tarif Indikatif Lengkap (IDR)'
                : 'Complete Indicative Rate Card (IDR)'}
            </h2>
            <p className="text-sm text-[#5C6662] mt-1">
              {locale === 'id'
                ? 'Seluruh tarif berlaku seragam di 4 cabang: Senopati, Pondok Indah, Menteng, dan BSD City.'
                : 'Uniform transparent rates across all 4 studios: Senopati, Pondok Indah, Menteng, and BSD City.'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DFDBD2] text-xs font-semibold text-[#5C6662]">
                  <th className="py-3 pr-4">{locale === 'id' ? 'Prosedur' : 'Procedure'}</th>
                  <th className="py-3 px-4">{locale === 'id' ? 'Spesialis' : 'Specialist'}</th>
                  <th className="py-3 px-4">{locale === 'id' ? 'Durasi' : 'Duration'}</th>
                  <th className="py-3 pl-4 text-right">{locale === 'id' ? 'Kisaran Tarif' : 'Rate Range'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFDBD2] text-sm">
                {TREATMENTS.map((tr) => (
                  <tr key={tr.slug}>
                    <td className="py-4 pr-4 font-medium text-[#16211E]">{t(tr.name)}</td>
                    <td className="py-4 px-4 text-[#43504B]">{tr.specialistRole}</td>
                    <td className="py-4 px-4 tabular-data text-[#43504B]">{tr.durationMinutes} min</td>
                    <td className="py-4 pl-4 text-right">
                      <span className="tabular-data font-semibold text-[#16211E] block">
                        {formatIdrRange(tr.priceMinIdr, tr.priceMaxIdr)}
                      </span>
                      <span className="text-xs text-[#5C6662]">{t(tr.unitLabel)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-6 border-t border-[#DFDBD2] space-y-4">
            <h3 className="text-sm font-semibold text-[#16211E]">
              {locale === 'id' ? 'Diagnostik & Konsultasi Awal' : 'Initial Consultation & Diagnostics'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DIAGNOSTIC_RATES.map((d) => (
                <div key={d.id} className="p-4 rounded-xl bg-[#FAF9F6] border border-[#DFDBD2]">
                  <p className="text-sm font-medium text-[#16211E]">{t(d.name)}</p>
                  <p className="tabular-data text-base font-semibold text-[#1E4D44] mt-1.5">
                    {formatIdrRange(d.priceMinIdr, d.priceMaxIdr)}
                  </p>
                  <p className="text-xs text-[#5C6662] mt-1.5 leading-relaxed">{t(d.note)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
