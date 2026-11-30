'use client';

import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { ALBA_ASSETS } from '@/lib/data/assets';
import { ClinicalImage } from '@/components/ui/ClinicalImage';

interface SterilizationStep {
  number: string;
  title: { id: string; en: string };
  subtitle: { id: string; en: string };
  description: { id: string; en: string };
  highlights: Array<{ id: string; en: string }>;
  image: string;
  imageAlt: { id: string; en: string };
  specCode: string;
}

const STEPS: SterilizationStep[] = [
  {
    number: '01',
    title: { id: 'Pemindaian 3D iTero Tanpa Cetak Putty', en: 'Digital 3D iTero Scan (Zero Gagging Putty)' },
    subtitle: { id: 'Optik presisi dalam 3 menit', en: '3-minute optical jaw mapping' },
    description: {
      id: 'Menggantikan sendok cetak berlendir tradisional dengan pemindai optik 3D berkecepatan tinggi. Pasien tidak merasakan refleks mual dan langsung melihat peta gigi di layar suite.',
      en: 'Replaces messy, gag-inducing impression trays with a high-speed 3D optical wand. View your tooth health live on screen within three minutes.',
    },
    highlights: [
      { id: 'Zero radiasi · Akurasi 20 mikron', en: 'Zero radiation · 20-micron accuracy' },
      { id: 'Simulasi senyum & aligner langsung di tempat', en: 'Instant smile & aligner outcome preview' },
    ],
    image: ALBA_ASSETS.techIntraoralScan,
    imageAlt: {
      id: 'Pemindai intraoral 3D di atas dudukan travertine Alba Dental Studio',
      en: '3D intraoral optical scanner resting on a travertine cradle at Alba Dental Studio',
    },
    specCode: 'iTero Element 5D Plus',
  },
  {
    number: '02',
    title: { id: 'Anestesi Mikro & Terapi AirFlow Hangat', en: 'Painless Micro-Anesthesia & Warm AirFlow' },
    subtitle: { id: 'Dirancang khusus untuk pasien cemas', en: 'Engineered for anxious & sensitive patients' },
    description: {
      id: 'Sebelum tindakan apa pun, dokter mengoleskan gel kebas hangat diikuti anestesi mikro bertekanan lembut. Dilengkapi headphone peredam bising serta layar hiburan di langit-langit.',
      en: 'Every comfort visit begins with warm topical numbing gel and buffered micro-anesthesia, paired with active noise-canceling headphones and ceiling cinema.',
    },
    highlights: [
      { id: 'Air hangat 40°C pada sesi scaling AirFlow', en: 'Body-temperature 40°C water for AirFlow cleanings' },
      { id: 'Kesepakatan sinyal tangan berhenti kapan saja', en: 'Stop-anytime hand signal pact with your clinician' },
    ],
    image: ALBA_ASSETS.treatmentSuite,
    imageAlt: {
      id: 'Suite perawatan gigi minimalis bermandikan cahaya alami di Alba Dental Studio',
      en: 'Minimalist sunlit dental treatment suite at Alba Dental Studio',
    },
    specCode: 'EMS Guided Biofilm Therapy',
  },
  {
    number: '03',
    title: { id: 'Autoklaf Vakum Class-B Eropa (5 Tahap)', en: 'European EN 13060 Class-B Vacuum Autoclave' },
    subtitle: { id: 'Standar ruang bedah rumah sakit', en: 'Hospital surgical-grade sterilization' },
    description: {
      id: 'Instrumen dicuci ultrasonik enzimatik, didisinfeksi termal, disegel dalam pouch steril tunggal, dan diproses pada autoklaf vakum fraksinasi 134°C dengan uji Bowie-Dick & Helix harian.',
      en: 'Instruments undergo ultrasonic enzymatic wash, thermal disinfection, individual sealing, and 134°C fractionated vacuum autoclaving verified by daily Bowie-Dick and Helix tests.',
    },
    highlights: [
      { id: 'Pouch steril dibuka langsung di hadapan Anda', en: 'Indicator-verified sterile pouch opened in front of you' },
      { id: 'Audit indikator kimia & biologis tercatat per siklus', en: 'Chemical & biological indicator logged every cycle' },
    ],
    image: ALBA_ASSETS.techClassBAutoclave,
    imageAlt: {
      id: 'Unit sterilisasi autoklaf vakum Class-B dan instrumen tersegel steril di Alba Dental Studio',
      en: 'Class-B vacuum dental autoclave and individually pouched sterile instruments at Alba Dental Studio',
    },
    specCode: 'EN 13060 · 134°C Vacuum',
  },
  {
    number: '04',
    title: { id: 'Jeda Ruang 15 Menit & RME SATUSEHAT', en: '15-Min Room Turnaround & SATUSEHAT RME' },
    subtitle: { id: 'Keterbukaan pasca tindakan & privasi data', en: 'Post-care follow-up & encrypted records' },
    description: {
      id: 'Sistem jadwal kami mengunci jeda sterilisasi ruang 15 menit secara otomatis setelah setiap pasien. Rekam medis terenkripsi terintegrasi SATUSEHAT dan patuh UU PDP No. 27/2022.',
      en: 'Our scheduler automatically reserves a 15-minute sanitization buffer after every visit. Records are encrypted under UU PDP No. 27/2022 with SATUSEHAT interoperability and 24h WhatsApp nurse check-in.',
    },
    highlights: [
      { id: 'Sirkulasi HEPA medical-grade di seluruh suite', en: 'Medical-grade HEPA air filtration across all suites' },
      { id: 'Check-in pemulihan 24 jam via perawat WhatsApp', en: 'Proactive 24-hour nurse recovery check-in' },
    ],
    image: ALBA_ASSETS.techCbctRoom,
    imageAlt: {
      id: 'Ruang pencitraan CBCT 3D bersih dan modern di Alba Dental Studio',
      en: 'Modern low-dose 3D CBCT dental imaging room at Alba Dental Studio',
    },
    specCode: 'SATUSEHAT · UU PDP 27/2022',
  },
];

export function SterilizationWalkthrough({ darkBand = true }: { darkBand?: boolean }) {
  const { locale, copy, t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(2); // Highlight Class-B Autoclave by default or allow stepping 0..3

  const current = STEPS[activeIdx];

  return (
    <section
      aria-labelledby="sterilization-heading"
      className={`py-20 md:py-24 ${
        darkBand
          ? 'bg-[#132924] text-[#FAF9F6]'
          : 'bg-[#F2EFE9] text-[#16211E] border-y border-[#DFDBD2]'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p
            className={`text-sm font-medium mb-2 ${
              darkBand ? 'text-[#C5A876]' : 'text-[#7D5E2A]'
            }`}
          >
            {copy.sterilization.kicker}
          </p>
          <h2
            id="sterilization-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.14]"
          >
            {copy.sterilization.title}
          </h2>
          <p
            className={`mt-3 text-base leading-relaxed ${
              darkBand ? 'text-[#FAF9F6]/80' : 'text-[#43504B]'
            }`}
          >
            {copy.sterilization.subtitle}
          </p>
        </div>

        {/* Interactive 4-Stage Step Selector */}
        <div
          role="tablist"
          aria-label={locale === 'id' ? 'Tahapan sterilisasi dan kenyamanan' : 'Comfort and sterilization stages'}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
        >
          {STEPS.map((step, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 rounded-xl border transition-colors min-h-[76px] ${
                  active
                    ? darkBand
                      ? 'bg-[#1E4D44] border-[#C5A876] text-[#FAF9F6]'
                      : 'bg-white border-[#1E4D44] text-[#16211E]'
                    : darkBand
                      ? 'bg-white/5 border-white/15 text-[#FAF9F6]/75 hover:bg-white/10'
                      : 'bg-[#FAF9F6] border-[#DFDBD2] text-[#43504B] hover:border-[#969086]'
                }`}
              >
                <span
                  className={`tabular-data text-xs font-semibold block mb-1 ${
                    active
                      ? darkBand
                        ? 'text-[#C5A876]'
                        : 'text-[#1E4D44]'
                      : darkBand
                        ? 'text-[#C5A876]/70'
                        : 'text-[#7D5E2A]'
                  }`}
                >
                  {step.number}
                </span>
                <span className="text-sm font-medium leading-snug block">
                  {t(step.title)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div
          role="tabpanel"
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-xl border overflow-hidden ${
            darkBand
              ? 'bg-white/[0.04] border-white/15'
              : 'bg-white border-[#DFDBD2]'
          }`}
        >
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px]">
            <ClinicalImage
              src={current.image}
              alt={t(current.imageAlt)}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs mb-3">
                <span className={darkBand ? 'text-[#C5A876] font-medium' : 'text-[#7D5E2A] font-medium'}>
                  {t(current.subtitle)}
                </span>
                <span className="tabular-data opacity-80">{current.specCode}</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl leading-snug">
                {current.number}. {t(current.title)}
              </h3>

              <p
                className={`mt-4 text-base leading-relaxed ${
                  darkBand ? 'text-[#FAF9F6]/80' : 'text-[#43504B]'
                }`}
              >
                {t(current.description)}
              </p>

              <ul className="mt-6 space-y-3">
                {current.highlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        darkBand ? 'text-[#C5A876]' : 'text-[#1E4D44]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className={darkBand ? 'text-[#FAF9F6]/90' : 'text-[#16211E]'}>
                      {t(hl)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5-Stage Class-B Mini Visual Schematic */}
            <div
              className={`pt-5 border-t ${
                darkBand ? 'border-white/15' : 'border-[#DFDBD2]'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-medium mb-3">
                <ShieldCheck
                  className={`w-4 h-4 ${darkBand ? 'text-[#C5A876]' : 'text-[#1E4D44]'}`}
                  aria-hidden="true"
                />
                <span>{copy.sterilization.turnaroundNote}</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 text-[11px] tabular-data">
                {[
                  locale === 'id' ? '1. Ultrasonik' : '1. Ultrasonic',
                  locale === 'id' ? '2. Termal' : '2. Thermal',
                  locale === 'id' ? '3. Segel Pouch' : '3. Pouch Seal',
                  locale === 'id' ? '4. Vakum 134°' : '4. 134° Vac',
                  locale === 'id' ? '5. Indikator' : '5. Verified',
                ].map((label) => (
                  <div
                    key={label}
                    className={`px-2 py-1.5 rounded text-center truncate ${
                      darkBand
                        ? 'bg-white/10 text-[#FAF9F6]/85'
                        : 'bg-[#F2EFE9] text-[#16211E]'
                    }`}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
