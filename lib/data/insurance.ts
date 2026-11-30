import { LocalizedText } from '../schemas';

export interface InsurancePartner {
  id: string;
  name: string;
  mode: 'cashless' | 'reimbursement';
  network: string;
  coverageNote: LocalizedText;
}

export const INSURANCE_PARTNERS: InsurancePartner[] = [
  {
    id: 'admedika',
    name: 'AdMedika (Swipe & e-Card)',
    mode: 'cashless',
    network: 'TPA Cashless Network',
    coverageNote: {
      id: 'Cashless langsung di seluruh cabang untuk konsultasi, scaling, tambal, saluran akar, & bedah minor sesuai limit polis.',
      en: 'Direct cashless swipe at all 4 branches for checkups, scaling, fillings, root canals & minor surgery per policy limits.',
    },
  },
  {
    id: 'allianz',
    name: 'Allianz Indonesia',
    mode: 'cashless',
    network: 'SmartHealth / AdMedika',
    coverageNote: {
      id: 'Mendukung klaim cashless (kartu berlogo AdMedika) & reimbursement lengkap dengan resume medis resmi.',
      en: 'Supports direct cashless (AdMedika co-brand) and full itemized medical-report reimbursement.',
    },
  },
  {
    id: 'prudential',
    name: 'Prudential (PRUWorks / PRUPrime)',
    mode: 'cashless',
    network: 'TPA Partner & Reimbursement',
    coverageNote: {
      id: 'Perawatan preventif & kuratif ditanggung sesuai manfaat rawat jalan gigi. Estetika murni (veneer/bleaching) dibayar mandiri.',
      en: 'Preventive & restorative care covered per dental rider. Purely elective aesthetics (veneers/whitening) are self-pay.',
    },
  },
  {
    id: 'axa-mandiri',
    name: 'AXA Mandiri / AXA Financial',
    mode: 'cashless',
    network: 'AdMedika Cashless',
    coverageNote: {
      id: 'Verifikasi manfaat instan sebelum tindakan dimulai agar tidak ada biaya kejutan di kasir.',
      en: 'Instant benefit verification prior to treatment so there is zero billing surprise at checkout.',
    },
  },
  {
    id: 'bupa-global',
    name: 'Bupa Global',
    mode: 'reimbursement',
    network: 'International Expat Insurance',
    coverageNote: {
      id: 'Dokumen klaim berbahasa Inggris, kode ICD-10 lengkap, dan tanda tangan STR spesialis disediakan otomatis.',
      en: 'English-language itemized invoices, ICD-10 clinical codes, and verified specialist STR documentation provided automatically.',
    },
  },
  {
    id: 'cigna',
    name: 'Cigna Global / Cigna Indonesia',
    mode: 'reimbursement',
    network: 'International & Corporate',
    coverageNote: {
      id: 'Mendukung reimbursement cepat dengan fotokopi hasil rontgen digital & ringkasan medis bilingual.',
      en: 'Fast reimbursement kit including digital X-ray copies and bilingual clinical summary.',
    },
  },
  {
    id: 'aia',
    name: 'AIA Indonesia',
    mode: 'cashless',
    network: 'AdMedika Cashless',
    coverageNote: {
      id: 'Tersedia layanan cashless rawat jalan gigi korporat & individu sesuai kartu peserta.',
      en: 'Corporate and individual outpatient dental cashless supported according to member card tier.',
    },
  },
  {
    id: 'manulife',
    name: 'Manulife Indonesia',
    mode: 'cashless',
    network: 'MiAccount / AdMedika',
    coverageNote: {
      id: 'Mendukung klaim cashless & reimbursement untuk scaling, penambalan, perawatan saluran akar, dan gigi bungsu.',
      en: 'Cashless and reimbursement supported for scaling, fillings, endodontics, and wisdom tooth surgery.',
    },
  },
];

export interface DiagnosticRate {
  id: string;
  name: LocalizedText;
  priceMinIdr: number;
  priceMaxIdr: number;
  note: LocalizedText;
}

export const DIAGNOSTIC_RATES: DiagnosticRate[] = [
  {
    id: 'specialist-consult',
    name: { id: 'Konsultasi Dokter Spesialis + Pemindaian 3D iTero', en: 'Specialist Consultation + iTero 5D 3D Scan' },
    priceMinIdr: 250000,
    priceMaxIdr: 350000,
    note: { id: 'Gratis biaya konsultasi bila langsung melanjutkan tindakan di hari yang sama', en: 'Consultation fee waived when proceeding with same-day treatment' },
  },
  {
    id: 'panoramic-xray',
    name: { id: 'Rontgen Digital Panoramik Low-Dose', en: 'Low-Dose Digital Panoramic X-Ray' },
    priceMinIdr: 300000,
    priceMaxIdr: 350000,
    note: { id: 'Hasil digital langsung tampil di layar suite dalam 2 menit', en: 'Digital image displayed on suite screen within 2 minutes' },
  },
  {
    id: 'cbct-3d',
    name: { id: 'Pemindaian CBCT 3D Rahang (Implan / Gigi Bungsu)', en: '3D CBCT Jaw Scan (Implant / Wisdom Tooth)' },
    priceMinIdr: 850000,
    priceMaxIdr: 1200000,
    note: { id: 'Pemetaan saraf dan kepadatan tulang sub-milimeter', en: 'Sub-millimeter nerve proximity and bone density mapping' },
  },
];
