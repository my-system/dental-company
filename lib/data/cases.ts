import { LocalizedText, TreatmentSlug } from '../schemas';
import { ALBA_ASSETS } from './assets';

export interface ClinicalCase {
  id: string;
  treatmentSlug: TreatmentSlug;
  concernTag: 'gaps' | 'crowding' | 'discoloration' | 'worn-teeth';
  title: LocalizedText;
  durationLabel: LocalizedText;
  visitsLabel: LocalizedText;
  doctorSlug: string;
  protocolSummary: LocalizedText;
  beforeImage: string;
  afterImage: string;
  beforeAlt: LocalizedText;
  afterAlt: LocalizedText;
  consentCode: string;
}

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case-veneer-diastema',
    treatmentSlug: 'porcelain-veneers',
    concernTag: 'gaps',
    title: {
      id: 'Penutupan Celah Depan dengan 6 Veneer Porselen E.max',
      en: 'Midline Gap Closure with 6 Ultra-Thin E.max Porcelain Veneers',
    },
    durationLabel: { id: '3 Minggu', en: '3 Weeks' },
    visitsLabel: { id: '2 Kunjungan', en: '2 Visits' },
    doctorSlug: 'drg-nadia-kusuma',
    protocolSummary: {
      id: 'Preparasi enamel minimal 0.3 mm, simulasi mock-up 3D iTero, warna natural BL4 dengan translusensi tepi insisal alami.',
      en: 'Conservative 0.3 mm enamel prep, iTero 3D mock-up preview, natural BL4 shade with lifelike incisal translucency.',
    },
    beforeImage: ALBA_ASSETS.caseVeneerBefore,
    afterImage: ALBA_ASSETS.caseVeneerAfter,
    beforeAlt: {
      id: 'Kondisi awal senyum dengan celah di antara dua gigi seri atas sebelum veneer porselen',
      en: 'Baseline clinical photograph showing central diastema gap prior to porcelain veneers',
    },
    afterAlt: {
      id: 'Hasil akhir senyum proporsional setelah pemasangan veneer porselen E.max ultra-tipis',
      en: 'Post-treatment clinical photograph showing natural harmony after ultra-thin E.max porcelain veneers',
    },
    consentCode: 'IC-2025-SNP-084',
  },
  {
    id: 'case-aligner-crowding',
    treatmentSlug: 'clear-aligners',
    concernTag: 'crowding',
    title: {
      id: 'Koreksi Gigi Berjejal & Gigitan Silang dengan Aligner 3D',
      en: 'Anterior Crowding & Arch Alignment via Digital Clear Aligners',
    },
    durationLabel: { id: '8 Bulan', en: '8 Months' },
    visitsLabel: { id: '6 Kontrol', en: '6 Check-ins' },
    doctorSlug: 'drg-kevin-halim',
    protocolSummary: {
      id: '22 set aligner transparan terpandu iTero 5D tanpa pencabutan gigi, dilanjutkan retainer bening malam.',
      en: '22 digital clear aligner sets guided by iTero 5D with zero extractions, followed by custom clear retainers.',
    },
    beforeImage: ALBA_ASSETS.caseAlignerBefore,
    afterImage: ALBA_ASSETS.caseAlignerAfter,
    beforeAlt: {
      id: 'Kondisi awal gigi berjejal ringan hingga sedang pada rahang atas dan bawah sebelum aligner',
      en: 'Baseline clinical photograph showing upper and lower crowding before clear aligner therapy',
    },
    afterAlt: {
      id: 'Hasil susunan gigi rapi dan simetris setelah 8 bulan terapi aligner transparan',
      en: 'Post-treatment clinical photograph showing balanced arch alignment after 8 months of clear aligners',
    },
    consentCode: 'IC-2025-PIK-112',
  },
  {
    id: 'case-whitening-stain',
    treatmentSlug: 'laser-whitening',
    concernTag: 'discoloration',
    title: {
      id: 'Pencerahan 5 Tingkat Vita dengan Cold-Light Laser & AirFlow',
      en: '5-Shade Natural Lift via AirFlow + Cold-Light Laser Whitening',
    },
    durationLabel: { id: '1 Sesi (90 Menit)', en: '1 Session (90 Mins)' },
    visitsLabel: { id: '1 Kunjungan', en: '1 Visit' },
    doctorSlug: 'drg-bagas-santoso',
    protocolSummary: {
      id: 'Kombinasi pembersihan biofilm hangat AirFlow dilanjutkan 3 siklus cold-light dan serum nano-hydroxyapatite anti-ngilu.',
      en: 'Warm AirFlow biofilm polish followed by 3 cold-light cycles and desensitizing nano-hydroxyapatite serum.',
    },
    beforeImage: ALBA_ASSETS.caseVeneerBefore,
    afterImage: ALBA_ASSETS.caseAlignerAfter,
    beforeAlt: {
      id: 'Kondisi warna gigi kusam kekuningan akibat konsumsi kopi harian sebelum bleaching',
      en: 'Baseline clinical photograph showing coffee-stained yellowing enamel before whitening',
    },
    afterAlt: {
      id: 'Hasil gigi lebih cerah alami tanpa efek kapur setelah cold-light laser whitening',
      en: 'Post-treatment clinical photograph showing naturally brightened enamel after cold-light whitening',
    },
    consentCode: 'IC-2026-SNP-019',
  },
  {
    id: 'case-veneer-worn',
    treatmentSlug: 'porcelain-veneers',
    concernTag: 'worn-teeth',
    title: {
      id: 'Rehabilitasi Tepi Gigi Aus & Proporsi Senyum Natural',
      en: 'Worn Incisal Edge Restoration & Natural Smile Proportions',
    },
    durationLabel: { id: '3 Minggu', en: '3 Weeks' },
    visitsLabel: { id: '3 Kunjungan', en: '3 Visits' },
    doctorSlug: 'drg-nadia-kusuma',
    protocolSummary: {
      id: 'Restorasi 8 gigi depan atas menggunakan porselen berlapis tangan dan pelindung malam untuk bruxism.',
      en: '8 hand-layered anterior ceramic restorations paired with a custom protective nightguard for bruxism.',
    },
    beforeImage: ALBA_ASSETS.caseAlignerBefore,
    afterImage: ALBA_ASSETS.caseVeneerAfter,
    beforeAlt: {
      id: 'Kondisi tepi gigi depan tidak rata dan aus akibat kebiasaan menggertakkan gigi',
      en: 'Baseline clinical photograph showing uneven worn anterior edges',
    },
    afterAlt: {
      id: 'Hasil rekonstruksi tepi gigi yang simetris dan proporsional',
      en: 'Post-treatment clinical photograph showing symmetrical restored anterior proportions',
    },
    consentCode: 'IC-2026-MTG-041',
  },
];

export interface PatientStory {
  id: string;
  patientName: string;
  roleOrContext: LocalizedText;
  branchName: string;
  treatmentLabel: LocalizedText;
  quote: LocalizedText;
  outcomeMetric: LocalizedText;
}

export const PATIENT_STORIES: PatientStory[] = [
  {
    id: 'story-1',
    patientName: 'Dinda Prawira',
    roleOrContext: { id: 'Arsitek · Tidak ke dokter gigi selama 6 tahun', en: 'Architect · Avoided dentists for 6 years' },
    branchName: 'Alba Senopati',
    treatmentLabel: { id: 'Scaling AirFlow & Saluran Akar', en: 'AirFlow Scaling & Root Canal' },
    quote: {
      id: 'Saya sempat menunda 6 tahun karena trauma suara bor dan takut dihakimi. Di Alba, drg. Laras mendengarkan dulu di ruang lounge, tidak menghakimi sama sekali, dan air hangat AirFlow benar-benar membuat saya tenang.',
      en: 'I avoided clinics for 6 years out of fear of drills and being lectured. At Alba, Dr. Laras listened calmly in the lounge with zero judgment, and the warm AirFlow cleaning felt completely relaxed.',
    },
    outcomeMetric: { id: 'Selesai dalam 2 kunjungan tanpa ngilu', en: 'Completed in 2 calm, pain-free visits' },
  },
  {
    id: 'story-2',
    patientName: 'Daniel Hartono',
    roleOrContext: { id: 'Direktur Produk · Pasien Aligner 3D', en: 'Product Director · Clear Aligner Patient' },
    branchName: 'Alba Pondok Indah',
    treatmentLabel: { id: 'Aligner Transparan 3D', en: 'Digital Clear Aligners' },
    quote: {
      id: 'Biaya dijelaskan transparan sejak awal lengkap dengan skema cicilan 0%. Pemindaian 3D iTero selesai dalam 3 menit tanpa rasa mual, dan dalam 8 bulan susunan gigi bawah saya rapi sempurna.',
      en: 'Pricing was transparent from day one with clear 0% installment options. The iTero 3D scan took 3 minutes with zero gagging, and my lower crowding aligned cleanly in 8 months.',
    },
    outcomeMetric: { id: '8 bulan terapi · 0 biaya kejutan', en: '8-month alignment · zero surprise fees' },
  },
  {
    id: 'story-3',
    patientName: 'Sarah & Mateo (6 thn)',
    roleOrContext: { id: 'Orang Tua · Expat Family BSD', en: 'Parent · Expat Family in BSD' },
    branchName: 'Alba BSD City',
    treatmentLabel: { id: 'Perawatan Gigi Anak', en: 'Gentle Pediatric Visit' },
    quote: {
      id: 'Putra kami sebelumnya menangis setiap masuk klinik. drg. Clarissa memperkenalkan setiap alat dengan lembut di Kids Sensory Room sampai Mateo malah bertanya kapan boleh kembali lagi.',
      en: 'Our son used to cry entering any clinic. Dr. Clarissa introduced every tool playfully in the Kids Sensory Room—by the end, Mateo actually asked when he could come back.',
    },
    outcomeMetric: { id: 'Kunjungan anak pertama tanpa tangis', en: 'Tear-free pediatric checkup' },
  },
];
