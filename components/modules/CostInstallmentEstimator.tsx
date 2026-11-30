'use client';

import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Minus,
  Plus,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { TREATMENTS } from '@/lib/data/treatments';
import { INSURANCE_PARTNERS } from '@/lib/data/insurance';
import {
  calculateTreatmentEstimate,
  ComplexityTier,
} from '@/lib/pricing';
import { formatIdr, formatIdrRange } from '@/lib/format';
import { TreatmentSlug } from '@/lib/schemas';

export function CostInstallmentEstimator() {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer } = useBooking();

  const [quantities, setQuantities] = useState<Partial<Record<TreatmentSlug, number>>>({
    'airflow-scaling': 1,
    'porcelain-veneers': 4,
  });
  const [complexity, setComplexity] = useState<ComplexityTier>('standard');
  const [insurerQuery, setInsurerQuery] = useState('');

  const updateQty = (slug: TreatmentSlug, delta: number) => {
    setQuantities((prev) => {
      const nextVal = Math.max(0, Math.min(16, (prev[slug] ?? 0) + delta));
      return { ...prev, [slug]: nextVal };
    });
  };

  const selectedItems = useMemo(
    () =>
      TREATMENTS.map((tr) => ({
        treatmentSlug: tr.slug,
        quantity: quantities[tr.slug] ?? 0,
      })).filter((i) => i.quantity > 0),
    [quantities]
  );

  const estimate = useMemo(
    () => calculateTreatmentEstimate(selectedItems, complexity),
    [selectedItems, complexity]
  );

  const filteredInsurers = useMemo(() => {
    const q = insurerQuery.trim().toLowerCase();
    if (!q) return INSURANCE_PARTNERS;
    return INSURANCE_PARTNERS.filter(
      (ins) =>
        ins.name.toLowerCase().includes(q) ||
        ins.network.toLowerCase().includes(q) ||
        ins.mode.toLowerCase().includes(q)
    );
  }, [insurerQuery]);

  const primarySelectedSlug: TreatmentSlug =
    selectedItems[0]?.treatmentSlug ?? 'airflow-scaling';

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Multi-Procedure Selector */}
        <div className="lg:col-span-7 bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DFDBD2]">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#16211E]">
                {locale === 'id'
                  ? 'Kalkulator Estimasi & Cicilan 0%'
                  : 'Treatment Cost & 0% Installment Estimator'}
              </h2>
              <p className="text-sm text-[#5C6662] mt-1">
                {locale === 'id'
                  ? 'Tambahkan satu atau beberapa perawatan untuk melihat kisaran biaya transparan.'
                  : 'Add one or more procedures to calculate an honest upfront IDR range.'}
              </p>
            </div>

            {/* Complexity Tier Segmented Control */}
            <div
              role="group"
              aria-label={locale === 'id' ? 'Tingkat kompleksitas klinis' : 'Clinical complexity tier'}
              className="inline-flex p-1 rounded-lg bg-[#F2EFE9] border border-[#DFDBD2] shrink-0"
            >
              <button
                type="button"
                aria-pressed={complexity === 'standard'}
                onClick={() => setComplexity('standard')}
                className={`px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                  complexity === 'standard'
                    ? 'bg-white text-[#16211E] shadow-xs'
                    : 'text-[#43504B]'
                }`}
              >
                {locale === 'id' ? 'Kasus Standar (1.0×)' : 'Standard (1.0×)'}
              </button>
              <button
                type="button"
                aria-pressed={complexity === 'complex'}
                onClick={() => setComplexity('complex')}
                className={`px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                  complexity === 'complex'
                    ? 'bg-white text-[#16211E] shadow-xs'
                    : 'text-[#43504B]'
                }`}
              >
                {locale === 'id' ? 'Kasus Kompleks (1.25×)' : 'Complex (1.25×)'}
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#DFDBD2]">
            {TREATMENTS.map((tr) => {
              const qty = quantities[tr.slug] ?? 0;
              return (
                <div
                  key={tr.slug}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#16211E]">{t(tr.name)}</p>
                    <p className="text-xs text-[#5C6662] tabular-data mt-0.5">
                      {formatIdrRange(tr.priceMinIdr, tr.priceMaxIdr)} · {t(tr.unitLabel)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label={`Kurangi jumlah ${t(tr.name)}`}
                      onClick={() => updateQty(tr.slug, -1)}
                      disabled={qty === 0}
                      className="w-11 h-11 rounded-lg border border-[#DFDBD2] bg-[#FAF9F6] text-[#16211E] hover:border-[#1E4D44] disabled:opacity-35 inline-flex items-center justify-center"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span
                      className="w-10 text-center tabular-data text-sm font-semibold text-[#16211E]"
                      data-testid={`qty-${tr.slug}`}
                    >
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Tambah jumlah ${t(tr.name)}`}
                      onClick={() => updateQty(tr.slug, 1)}
                      className="w-11 h-11 rounded-lg border border-[#1E4D44] bg-[#EDF4F2] text-[#1E4D44] hover:bg-[#1E4D44] hover:text-white inline-flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Live Summary, Bundle Discount & 0% Installment Breakdown */}
        <div className="lg:col-span-5 bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
          <div className="pb-5 border-b border-[#DFDBD2]">
            <p className="text-xs font-medium text-[#7D5E2A]">
              {locale === 'id' ? 'Estimasi Klinis Indikatif' : 'Indicative Clinical Range'}
            </p>
            <p
              className="tabular-data text-xl sm:text-2xl font-semibold text-[#16211E] mt-2 leading-snug"
              data-testid="estimator-total-range"
            >
              {selectedItems.length > 0
                ? formatIdrRange(estimate.estMinIdr, estimate.estMaxIdr)
                : 'Rp\u00A00'}
            </p>

            {estimate.bundleDiscountPct > 0 ? (
              <div className="mt-3 p-3.5 rounded-lg bg-[#EDF4F2] border border-[#1E4D44]/25 text-xs text-[#1E4D44] space-y-1">
                <p className="font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.pricing.bundleApplied}</span>
                </p>
                <p className="tabular-data">
                  {locale === 'id' ? 'Hemat estimasi: ' : 'Estimated savings: '}
                  {formatIdrRange(estimate.bundleDiscountMinIdr, estimate.bundleDiscountMaxIdr)}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-xs text-[#5C6662]">{copy.pricing.bundleHint}</p>
            )}
          </div>

          {/* 0% Installment Options */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#16211E]">
              {locale === 'id'
                ? 'Simulasi Cicilan 0% (BCA · Mandiri · BNI)'
                : '0% Installment Simulation (BCA · Mandiri · BNI)'}
            </h3>
            <div className="space-y-2.5">
              {estimate.installments.map((inst) => (
                <div
                  key={inst.months}
                  className={`p-3.5 rounded-lg border flex flex-col gap-1 ${
                    inst.eligible
                      ? 'bg-[#FAF9F6] border-[#DFDBD2]'
                      : 'bg-[#FAF9F6]/50 border-[#DFDBD2]/60 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#16211E] tabular-data whitespace-nowrap">
                      {inst.months} {locale === 'id' ? 'Bulan · 0%' : 'Months · 0%'}
                    </p>
                    <p className="text-[11px] text-[#5C6662] tabular-data whitespace-nowrap">
                      {locale === 'id' ? 'Min. ' : 'Min. '}
                      {formatIdr(inst.minThresholdIdr)}
                    </p>
                  </div>
                  <p className="tabular-data text-sm font-semibold text-[#1E4D44] whitespace-nowrap">
                    {inst.eligible
                      ? `${formatIdrRange(inst.monthlyMinIdr, inst.monthlyMaxIdr)} / ${
                          locale === 'id' ? 'bulan' : 'month'
                        }`
                      : locale === 'id'
                        ? 'Belum memenuhi minimum transaksi'
                        : 'Below minimum spend'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={selectedItems.length === 0}
            onClick={() =>
              openBookingDrawer({
                treatmentSlug: primarySelectedSlug,
                estimateSummary: `Estimator (${complexity}): ${selectedItems
                  .map((i) => `${i.treatmentSlug} x${i.quantity}`)
                  .join(', ')} [${formatIdrRange(estimate.estMinIdr, estimate.estMaxIdr)}]`,
                initialStep: 1,
              })
            }
            className="w-full min-h-[50px] px-5 py-3 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] disabled:opacity-45 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.pricing.bringToBooking}</span>
          </button>

          {/* Mandatory Non-Binding Disclaimer */}
          <p className="text-xs text-[#5C6662] leading-relaxed pt-2 border-t border-[#DFDBD2]">
            {copy.pricing.disclaimer}
          </p>
        </div>
      </div>

      {/* Insurance / Cashless TPA Lookup */}
      <div className="bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7D5E2A] mb-1">
              {locale === 'id' ? 'Asuransi & Cashless TPA' : 'Insurance & Cashless TPA'}
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#16211E]">
              {locale === 'id'
                ? 'Cek Rekanan Asuransi Kesehatan Anda'
                : 'Check Your Dental Insurance & TPA Partner'}
            </h3>
            <p className="text-sm text-[#43504B] mt-1.5">
              {locale === 'id'
                ? 'Perawatan preventif dan kuratif umumnya dijamin sesuai manfaat polis. Tindakan estetika murni seperti veneer & bleaching bersifat mandiri.'
                : 'Preventive and restorative treatments are typically eligible per policy terms. Elective cosmetics (veneers & whitening) are self-pay.'}
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-[#5C6662] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="insurer-search" className="sr-only">
              {locale === 'id' ? 'Cari nama asuransi' : 'Search insurance provider'}
            </label>
            <input
              id="insurer-search"
              type="search"
              value={insurerQuery}
              onChange={(e) => setInsurerQuery(e.target.value)}
              placeholder={
                locale === 'id'
                  ? 'Cari Allianz, Prudential, AdMedika, Bupa...'
                  : 'Search Allianz, Prudential, AdMedika, Bupa...'
              }
              className="w-full min-h-[48px] pl-10 pr-4 rounded-lg border border-[#DFDBD2] bg-[#FAF9F6] text-sm text-[#16211E] focus:outline-none focus:border-[#1E4D44]"
            />
          </div>
        </div>

        {filteredInsurers.length === 0 ? (
          <p className="text-sm text-[#5C6662] py-6 text-center bg-[#FAF9F6] rounded-lg border border-[#DFDBD2]">
            {locale === 'id'
              ? 'Asuransi tidak ditemukan di daftar cepat? Kami tetap menerbitkan kuitansi medis & kode ICD-10 resmi untuk seluruh klaim reimbursement.'
              : 'Insurer not listed? We issue official itemized English/Indonesian medical receipts with ICD-10 codes for all reimbursement claims.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredInsurers.map((ins) => (
              <div
                key={ins.id}
                className="p-5 rounded-xl bg-[#FAF9F6] border border-[#DFDBD2] space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-semibold text-[#16211E]">{ins.name}</h4>
                    <p className="text-xs text-[#5C6662]">{ins.network}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                      ins.mode === 'cashless' ? 'text-[#166534]' : 'text-[#7D5E2A]'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {ins.mode === 'cashless'
                        ? locale === 'id'
                          ? 'Cashless Tersedia'
                          : 'Cashless Available'
                        : locale === 'id'
                          ? 'Reimbursement Resmi'
                          : 'Reimbursement Kit'}
                    </span>
                  </span>
                </div>
                <p className="text-xs text-[#43504B] leading-relaxed">{t(ins.coverageNote)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
