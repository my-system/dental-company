'use client';

import React from 'react';
import { Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { ALBA_ASSETS } from '@/lib/data/assets';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ClinicalImage } from '@/components/ui/ClinicalImage';
import { SterilizationWalkthrough } from '@/components/modules/SterilizationWalkthrough';

const TECH_PILLARS = [
  {
    number: '01',
    title: { id: 'CBCT 3D Low-Dose Imaging', en: 'Low-Dose 3D CBCT Imaging' },
    desc: {
      id: 'Pencitraan tomografi 3D dosis radiasi rendah memetakan posisi saraf dan kepadatan tulang secara akurat sebelum implan atau pencabutan gigi bungsu.',
      en: 'Low-radiation 3D tomography maps nerve pathways and jawbone density prior to implants or impacted wisdom tooth surgery.',
    },
    image: ALBA_ASSETS.techCbctRoom,
  },
  {
    number: '02',
    title: { id: 'Pemindai Intraoral iTero 5D', en: 'iTero Element 5D Optical Scanner' },
    desc: {
      id: 'Menggantikan cetak gigi berlendir yang memicu mual. Memindai seluruh rahang dalam 3 menit untuk simulasi aligner & veneer secara instan.',
      en: 'Eliminates messy impression trays. Captures a full optical jaw scan in 3 minutes for instant aligner and veneer previews.',
    },
    image: ALBA_ASSETS.techIntraoralScan,
  },
  {
    number: '03',
    title: { id: 'Autoklaf Vakum EN 13060 Class-B', en: 'EN 13060 Class-B Vacuum Autoclave' },
    desc: {
      id: 'Sterilisasi instrumen 5 tahap berstandar ruang operasi Eropa dengan pencatatan uji Bowie-Dick dan segel pouch tunggal dibuka di depan pasien.',
      en: '5-stage European hospital surgical sterilization with daily Bowie-Dick verification and single pouches unsealed chairside.',
    },
    image: ALBA_ASSETS.techClassBAutoclave,
  },
  {
    number: '04',
    title: { id: 'Mikroskop Zeiss & EMS AirFlow', en: 'Zeiss Microscopy & EMS AirFlow GBT' },
    desc: {
      id: 'Pembesaran optik 25× untuk penyelamatan saluran akar presisi serta terapi air hangat 40°C untuk pembersihan karang gigi tanpa ngilu.',
      en: '25× optical magnification for precision endodontics alongside body-temperature 40°C warm-water Guided Biofilm Therapy.',
    },
    image: ALBA_ASSETS.treatmentSuite,
  },
];

export function AboutView() {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer } = useBooking();

  return (
    <div className="pt-24 md:pt-28 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16">
        <div>
          <Breadcrumbs
            items={[
              { label: locale === 'id' ? 'Beranda' : 'Home', href: '/' },
              { label: copy.nav.about },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-sm font-medium text-[#7D5E2A] mb-2">
                  {locale === 'id' ? 'Filosofi Klinis Alba Dental Studio' : 'Our Clinical Sanctuary Philosophy'}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#16211E]">
                  {locale === 'id'
                    ? 'Mengganti Kecemasan Klinik dengan Ketenangan & Ketepatan Medis'
                    : 'Replacing Clinical Coldness with Hospitality Calm and Swiss Precision'}
                </h1>
                <p className="mt-5 text-base text-[#43504B] leading-relaxed">
                  {locale === 'id'
                    ? 'Alba Dental Studio (PT Alba Medika Estetika) lahir dari keyakinan sederhana: ketakutan terhadap dokter gigi tidak seharusnya menghalangi siapa pun merawat kesehatannya. Kami memadukan ruang arsitektural bermandikan cahaya alami, tim dokter spesialis berizin penuh, dan standar sterilisasi rumah sakit.'
                    : 'Founded under PT Alba Medika Estetika, Alba Dental Studio was built on a simple conviction: fear of dental clinics should never stand in the way of preventive health. We unite sunlit architectural calm, board-certified specialists, and European hospital sterilization.'}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openBookingDrawer()}
                  className="min-h-[50px] px-6 py-3 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{locale === 'id' ? 'Rasakan Pengalaman Alba' : 'Experience Your First Calm Visit'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[420px] rounded-xl overflow-hidden border border-[#DFDBD2]">
              <ClinicalImage
                src={ALBA_ASSETS.heroStudioSenopati}
                alt="Alba Dental Studio Senopati sunlit lounge interior"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-Pillar Clinical Technology Stack */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7D5E2A] mb-2">
              {locale === 'id' ? 'Teknologi Klinis Berbasis Bukti' : 'Evidence-Based Clinical Technology'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#16211E]">
              {locale === 'id'
                ? 'Empat Pilar Teknologi untuk Kenyamanan & Akurasi'
                : 'Four Diagnostic & Sterilization Pillars'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TECH_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="bg-white border border-[#DFDBD2] rounded-xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#F2EFE9]">
                  <ClinicalImage
                    src={pillar.image}
                    alt={t(pillar.title)}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="tabular-data text-xs font-semibold text-[#7D5E2A]">
                    {pillar.number}
                  </span>
                  <h3 className="font-editorial text-2xl text-[#16211E]">{t(pillar.title)}</h3>
                  <p className="text-sm text-[#43504B] leading-relaxed">{t(pillar.desc)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Module 5 Full: Sterilization Walkthrough */}
      <SterilizationWalkthrough darkBand />

      {/* Regulatory & Data Privacy Ledger */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-2.5 text-[#1E4D44]">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              <h2 className="font-editorial text-3xl text-[#16211E]">
                {locale === 'id'
                  ? 'Kepatuhan Regulasi Kesehatan & Privasi Data Indonesia'
                  : 'Indonesian Healthcare Regulatory & Data Privacy Ledger'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {[
                {
                  title: 'Akreditasi Paripurna Kemenkes RI',
                  body: {
                    id: 'Seluruh 4 cabang beroperasi dengan Izin Operasional Klinik Utama dan audit keselamatan pasien berkala.',
                    en: 'All 4 studios operate under Klinik Utama licensing with full Ministry of Health Paripurna accreditation.',
                  },
                },
                {
                  title: 'Rekam Medis Elektronik SATUSEHAT',
                  body: {
                    id: 'Riwayat perawatan, rontgen digital, dan resep terintegrasi aman dengan standar interoperabilitas nasional Kemenkes.',
                    en: 'Treatment records, digital X-rays, and prescriptions follow national SATUSEHAT EMR interoperability.',
                  },
                },
                {
                  title: 'Kepatuhan UU PDP No. 27/2022',
                  body: {
                    id: 'Data pribadi dan foto klinis dienkripsi serta hanya diproses atas persetujuan eksplisit pasien.',
                    en: 'Personal data and clinical photography are encrypted and processed strictly with explicit patient consent.',
                  },
                },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-xl bg-[#FAF9F6] border border-[#DFDBD2] space-y-2">
                  <p className="text-sm font-semibold text-[#16211E] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1E4D44] shrink-0" aria-hidden="true" />
                    <span>{item.title}</span>
                  </p>
                  <p className="text-xs text-[#43504B] leading-relaxed">{t(item.body)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
