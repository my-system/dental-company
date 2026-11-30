'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { evaluateSymptomTriage } from '@/lib/triage';
import { getTreatmentOrDefault } from '@/lib/data/treatments';
import { getDoctorBySlug } from '@/lib/data/doctors';
import { formatCompactIdrRange } from '@/lib/format';
import { ArchZone, TriageConcern, TriageInput } from '@/lib/schemas';

const ARCH_ZONES: Array<{
  id: ArchZone;
  label: { id: string; en: string };
  shortLabel: { id: string; en: string };
  sub: { id: string; en: string };
  defaultConcern: TriageConcern;
  defaultGoal: TriageInput['goal'];
}> = [
  {
    id: 'front-aesthetic',
    label: { id: 'Gigi Depan & Estetika', en: 'Front Teeth & Smile' },
    shortLabel: { id: 'Gigi Depan', en: 'Front Smile' },
    sub: { id: 'Warna, celah, tepi cuil', en: 'Shade, gaps, chipped' },
    defaultConcern: 'chipped-gaps',
    defaultGoal: 'aesthetic',
  },
  {
    id: 'molars-chewing',
    label: { id: 'Geraham & Area Kunyah', en: 'Molars & Chewing' },
    shortLabel: { id: 'Area Geraham', en: 'Back Molars' },
    sub: { id: 'Ngilu dalam, berlubang', en: 'Deep ache, cavities' },
    defaultConcern: 'toothache',
    defaultGoal: 'relief',
  },
  {
    id: 'gums',
    label: { id: 'Gusi & Karang Gigi', en: 'Gums & Hygiene' },
    shortLabel: { id: 'Gusi & Biofilm', en: 'Gumline' },
    sub: { id: 'Gusi berdarah, plak', en: 'Bleeding gums, tartar' },
    defaultConcern: 'bleeding-gums',
    defaultGoal: 'preventive',
  },
  {
    id: 'jaw-bite',
    label: { id: 'Susunan & Gigi Bungsu', en: 'Alignment & Wisdom' },
    shortLabel: { id: 'Susunan & Bungsu', en: 'Bite & Wisdom' },
    sub: { id: 'Berjejal, nyeri bungsu', en: 'Crowding, wisdom ache' },
    defaultConcern: 'crooked-bite',
    defaultGoal: 'aesthetic',
  },
  {
    id: 'pediatric',
    label: { id: 'Kunjungan Gigi Anak (1–12 Thn)', en: 'Kids Sensory Visit (Ages 1–12)' },
    shortLabel: { id: 'Gigi Anak', en: 'Kids Arch' },
    sub: { id: 'Pendekatan lembut Sp.KGA', en: 'Gentle Sp.KGA care' },
    defaultConcern: 'kids-checkup',
    defaultGoal: 'pediatric',
  },
];

const CONCERNS: Array<{ id: TriageConcern; label: { id: string; en: string } }> = [
  { id: 'toothache', label: { id: 'Sakit gigi / ngilu dalam', en: 'Toothache / deep sensitivity' } },
  { id: 'stains-yellow', label: { id: 'Gigi menguning / noda kopi', en: 'Yellowing / coffee stains' } },
  { id: 'chipped-gaps', label: { id: 'Gigi bercelah / tepi cuil', en: 'Gaps or chipped edges' } },
  { id: 'crooked-bite', label: { id: 'Gigi berjejal / kurang rapi', en: 'Crowded or misaligned teeth' } },
  { id: 'bleeding-gums', label: { id: 'Gusi berdarah / karang gigi', en: 'Bleeding gums / tartar' } },
  { id: 'missing-tooth', label: { id: 'Gigi permanen hilang', en: 'Missing permanent tooth' } },
  { id: 'wisdom-pain', label: { id: 'Nyeri gigi bungsu belakang', en: 'Wisdom tooth ache' } },
  { id: 'kids-checkup', label: { id: 'Kontrol / gigi anak', en: 'Child checkup / kids care' } },
];

const GOALS: Array<{ id: TriageInput['goal']; label: { id: string; en: string } }> = [
  { id: 'relief', label: { id: 'Redakan Nyeri', en: 'Pain Relief' } },
  { id: 'aesthetic', label: { id: 'Estetika & Rapi', en: 'Aesthetics' } },
  { id: 'preventive', label: { id: 'Pencegahan', en: 'Preventive' } },
  { id: 'pediatric', label: { id: 'Perawatan Anak', en: 'Kids Care' } },
];

type ToothKind = 'central' | 'lateral' | 'canine' | 'premolar' | 'molar' | 'wisdom';

interface ToothSpec {
  id: string;
  x: number;
  y: number;
  rotate: number;
  kind: ToothKind;
  arch: 'upper' | 'lower';
  zone: ArchZone;
  isPrimarySubset?: boolean;
}

// Anatomical crown paths centered around (0,0) for realistic odontogram rendering
const CROWN_PATHS: Record<ToothKind, { upper: string; lower: string; detail?: string }> = {
  central: {
    upper: 'M -8.5,-10.5 C -8.5,-13.5 8.5,-13.5 8.5,-10.5 L 7.6,8.5 C 7.2,11.5 -7.2,11.5 -7.6,8.5 Z',
    lower: 'M -6.4,-8.8 C -6.4,-11.2 6.4,-11.2 6.4,-8.8 L 5.8,8.4 C 5.4,11 -5.4,11 -5.8,8.4 Z',
  },
  lateral: {
    upper: 'M -7,-9.5 C -7,-12.2 7,-12.2 7,-9.5 L 6.2,7.8 C 5.6,10.6 -5.6,10.6 -6.2,7.8 Z',
    lower: 'M -6,-8.5 C -6,-10.8 6,-10.8 6,-8.5 L 5.4,8 C 5,10.4 -5,10.4 -5.4,8 Z',
  },
  canine: {
    upper: 'M -7,-9 C -7,-12.4 7,-12.4 7,-9 L 6.2,5.8 C 4.2,9.8 1.4,11.6 0,11.8 C -1.4,11.6 -4.2,9.8 -6.2,5.8 Z',
    lower: 'M -6.2,-8.2 C -6.2,-11 6.2,-11 6.2,-8.2 L 5.6,5.5 C 3.8,9 1.2,10.6 0,10.8 C -1.2,10.6 -3.8,9 -5.6,5.5 Z',
  },
  premolar: {
    upper: 'M -7.6,-8.5 C -7.6,-11.6 7.6,-11.6 7.6,-8.5 C 8.4,-2 8.2,5.2 6.4,8.6 C 4,10.8 -4,10.8 -6.4,8.6 C -8.2,5.2 -8.4,-2 -7.6,-8.5 Z',
    lower: 'M -7.2,-8 C -7.2,-11 7.2,-11 7.2,-8 C 7.8,-2 7.6,4.8 6,8.2 C 3.6,10.2 -3.6,10.2 -6,8.2 C -7.6,4.8 -7.8,-2 -7.2,-8 Z',
    detail: 'M -3.5,0 Q 0,1.6 3.5,0',
  },
  molar: {
    upper: 'M -9.8,-7.8 C -9.6,-11.6 -2.6,-12.2 0,-10.6 C 2.6,-12.2 9.6,-11.6 9.8,-7.8 C 11,-2.2 10.6,5.8 8.4,9.2 C 5.8,11.4 1.8,11 0,9.8 C -1.8,11 -5.8,11.4 -8.4,9.2 C -10.6,5.8 -11,-2.2 -9.8,-7.8 Z',
    lower: 'M -9.4,-7.4 C -9.2,-11 -2.4,-11.6 0,-10.2 C 2.4,-11.6 9.2,-11 9.4,-7.4 C 10.4,-2 10,5.4 8,8.8 C 5.4,10.8 1.6,10.4 0,9.4 C -1.6,10.4 -5.4,10.8 -8,8.8 C -10,5.4 -10.4,-2 -9.4,-7.4 Z',
    detail: 'M -4.8,-0.5 Q 0,1.5 4.8,-0.5 M 0,-4.2 L 0,4.2',
  },
  wisdom: {
    upper: 'M -8.4,-6.8 C -8.2,-10 -2,-10.5 0,-9.2 C 2,-10.5 8.2,-10 8.4,-6.8 C 9.4,-1.8 9,4.8 7.2,7.8 C 4.8,9.6 1.5,9.4 0,8.4 C -1.5,9.4 -4.8,9.6 -7.2,7.8 C -9,4.8 -9.4,-1.8 -8.4,-6.8 Z',
    lower: 'M -8,-6.4 C -7.8,-9.5 -2,-10 0,-8.8 C 2,-10 7.8,-9.5 8,-6.4 C 8.8,-1.8 8.4,4.5 6.8,7.4 C 4.5,9 1.4,8.8 0,7.8 C -1.4,8.8 -4.5,9 -6.8,7.4 C -8.4,4.5 -8.8,-1.8 -8,-6.4 Z',
    detail: 'M -3.5,0 L 3.5,0 M 0,-3.2 L 0,3.2',
  },
};

// Symmetrical upper & lower minimalist odontogram (14 upper + 14 lower teeth)
const UPPER_TEETH: ToothSpec[] = [
  { id: 'u-w-l', x: 52, y: 74, rotate: -26, kind: 'wisdom', arch: 'upper', zone: 'jaw-bite' },
  { id: 'u-m2-l', x: 74, y: 63, rotate: -20, kind: 'molar', arch: 'upper', zone: 'molars-chewing' },
  { id: 'u-m1-l', x: 98, y: 54, rotate: -14, kind: 'molar', arch: 'upper', zone: 'molars-chewing', isPrimarySubset: true },
  { id: 'u-p2-l', x: 122, y: 47, rotate: -10, kind: 'premolar', arch: 'upper', zone: 'molars-chewing', isPrimarySubset: true },
  { id: 'u-p1-l', x: 141, y: 42, rotate: -7, kind: 'premolar', arch: 'upper', zone: 'molars-chewing' },
  { id: 'u-c-l', x: 160, y: 38, rotate: -4, kind: 'canine', arch: 'upper', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'u-l-l', x: 178, y: 36, rotate: -2, kind: 'lateral', arch: 'upper', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'u-i-l', x: 199, y: 35, rotate: -1, kind: 'central', arch: 'upper', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'u-i-r', x: 221, y: 35, rotate: 1, kind: 'central', arch: 'upper', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'u-l-r', x: 242, y: 36, rotate: 2, kind: 'lateral', arch: 'upper', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'u-c-r', x: 260, y: 38, rotate: 4, kind: 'canine', arch: 'upper', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'u-p1-r', x: 279, y: 42, rotate: 7, kind: 'premolar', arch: 'upper', zone: 'molars-chewing' },
  { id: 'u-p2-r', x: 298, y: 47, rotate: 10, kind: 'premolar', arch: 'upper', zone: 'molars-chewing', isPrimarySubset: true },
  { id: 'u-m1-r', x: 322, y: 54, rotate: 14, kind: 'molar', arch: 'upper', zone: 'molars-chewing', isPrimarySubset: true },
  { id: 'u-m2-r', x: 346, y: 63, rotate: 20, kind: 'molar', arch: 'upper', zone: 'molars-chewing' },
  { id: 'u-w-r', x: 368, y: 74, rotate: 26, kind: 'wisdom', arch: 'upper', zone: 'jaw-bite' },
];

const LOWER_TEETH: ToothSpec[] = [
  { id: 'l-w-l', x: 58, y: 122, rotate: 24, kind: 'wisdom', arch: 'lower', zone: 'jaw-bite' },
  { id: 'l-m2-l', x: 80, y: 133, rotate: 18, kind: 'molar', arch: 'lower', zone: 'molars-chewing' },
  { id: 'l-m1-l', x: 104, y: 142, rotate: 13, kind: 'molar', arch: 'lower', zone: 'molars-chewing', isPrimarySubset: true },
  { id: 'l-p2-l', x: 127, y: 149, rotate: 9, kind: 'premolar', arch: 'lower', zone: 'molars-chewing', isPrimarySubset: true },
  { id: 'l-p1-l', x: 146, y: 154, rotate: 6, kind: 'premolar', arch: 'lower', zone: 'molars-chewing' },
  { id: 'l-c-l', x: 164, y: 158, rotate: 3, kind: 'canine', arch: 'lower', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'l-l-l', x: 182, y: 160, rotate: 1, kind: 'lateral', arch: 'lower', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'l-i-l', x: 201, y: 161, rotate: 0, kind: 'central', arch: 'lower', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'l-i-r', x: 219, y: 161, rotate: 0, kind: 'central', arch: 'lower', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'l-l-r', x: 238, y: 160, rotate: -1, kind: 'lateral', arch: 'lower', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'l-c-r', x: 256, y: 158, rotate: -3, kind: 'canine', arch: 'lower', zone: 'front-aesthetic', isPrimarySubset: true },
  { id: 'l-p1-r', x: 274, y: 154, rotate: -6, kind: 'premolar', arch: 'lower', zone: 'molars-chewing' },
  { id: 'l-p2-r', x: 293, y: 149, rotate: -9, kind: 'premolar', arch: 'lower', zone: 'molars-chewing', isPrimarySubset: true },
  { id: 'l-m1-r', x: 316, y: 142, rotate: -13, kind: 'molar', arch: 'lower', zone: 'molars-chewing', isPrimarySubset: true },
  { id: 'l-m2-r', x: 340, y: 133, rotate: -18, kind: 'molar', arch: 'lower', zone: 'molars-chewing' },
  { id: 'l-w-r', x: 362, y: 122, rotate: -24, kind: 'wisdom', arch: 'lower', zone: 'jaw-bite' },
];

const ALL_TEETH = [...UPPER_TEETH, ...LOWER_TEETH];

function formatCompactUnit(unitText: string): string {
  return unitText
    .replace(/^per\s+/i, '/ ')
    .replace(/paket rahang\/penuh/i, 'paket')
    .replace(/arch \/ full package/i, 'pkg')
    .replace(/implan \+ mahkota/i, 'implan')
    .replace(/implant \+ crown/i, 'implant');
}

export function SymptomTriageExplorer() {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer } = useBooking();

  const [archZone, setArchZone] = useState<ArchZone>('front-aesthetic');
  const [concern, setConcern] = useState<TriageConcern>('chipped-gaps');
  const [painLevel, setPainLevel] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [hasSwellingOrTrauma, setHasSwellingOrTrauma] = useState(false);
  const [goal, setGoal] = useState<TriageInput['goal']>('aesthetic');
  const [swappedAlternative, setSwappedAlternative] = useState(false);

  const selectZoneById = (zoneId: ArchZone) => {
    const zone = ARCH_ZONES.find((z) => z.id === zoneId);
    if (!zone) return;
    setArchZone(zone.id);
    setConcern(zone.defaultConcern);
    setGoal(zone.defaultGoal);
    setSwappedAlternative(false);
    if (zone.id === 'molars-chewing') {
      setPainLevel((prev) => (prev < 3 ? 3 : prev));
    } else if (zone.id === 'pediatric' || zone.id === 'front-aesthetic') {
      setPainLevel(1);
      setHasSwellingOrTrauma(false);
    }
  };

  const result = useMemo(
    () =>
      evaluateSymptomTriage({
        archZone,
        concern,
        painLevel,
        hasSwellingOrTrauma,
        goal,
      }),
    [archZone, concern, painLevel, hasSwellingOrTrauma, goal]
  );

  const orderedRecs = useMemo(() => {
    if (swappedAlternative && result.rankedTreatments.length >= 2) {
      return [result.rankedTreatments[1], result.rankedTreatments[0]];
    }
    return result.rankedTreatments;
  }, [result.rankedTreatments, swappedAlternative]);

  const primaryRec = orderedRecs[0];
  const secondaryRec = orderedRecs[1];

  const primaryTreatment = getTreatmentOrDefault(primaryRec.treatmentSlug);
  const primaryDoctor = getDoctorBySlug(primaryRec.matchedDoctorSlug);

  const secondaryTreatment = secondaryRec
    ? getTreatmentOrDefault(secondaryRec.treatmentSlug)
    : null;

  const activeZoneObj =
    ARCH_ZONES.find((z) => z.id === archZone) ?? ARCH_ZONES[0];

  const isToothHighlighted = (tooth: ToothSpec): boolean => {
    if (archZone === 'front-aesthetic') return tooth.zone === 'front-aesthetic';
    if (archZone === 'molars-chewing') return tooth.zone === 'molars-chewing';
    if (archZone === 'jaw-bite') return tooth.zone === 'jaw-bite';
    if (archZone === 'pediatric') return Boolean(tooth.isPrimarySubset);
    return false;
  };

  const handleOpenBooking = (treatmentSlug: typeof primaryRec.treatmentSlug, doctorSlug: string) => {
    openBookingDrawer({
      treatmentSlug,
      doctorSlug,
      isEmergency: result.isEmergency,
      triageNotes: `Triage: ${concern} (Pain ${painLevel}/5${
        hasSwellingOrTrauma ? ', Swelling/Trauma' : ''
      })`,
      initialStep: 1,
    });
  };

  return (
    <section
      id="symptom-triage"
      aria-labelledby="triage-heading"
      className="py-18 md:py-24 bg-[#FAF9F6] border-b border-[#DFDBD2]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#7D5E2A] mb-2">{copy.triage.kicker}</p>
          <h2
            id="triage-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-[#16211E]"
          >
            {copy.triage.title}
          </h2>
          <p className="mt-3 text-base text-[#43504B] leading-relaxed">
            {copy.triage.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT COLUMN: Anatomical Odontogram + Compact Focus Grid + Guided Questions */}
          <div className="lg:col-span-6 bg-white border border-[#DFDBD2] rounded-2xl p-5 sm:p-7 space-y-6">
            {/* Focus Area Header + Anatomical Odontogram */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#16211E]">
                  {copy.triage.archInstruction}
                </p>
                <span className="text-xs font-medium text-[#1E4D44] bg-[#EAF1EE] px-2.5 py-1 rounded-full">
                  {t(activeZoneObj.shortLabel)}
                </span>
              </div>

              {/* Centered Minimalist Upper & Lower Odontogram Box (h-52) */}
              <div className="relative h-52 w-full rounded-xl bg-[#FAF9F6] border border-[#DFDBD2] flex items-center justify-center px-3 overflow-hidden">
                <span className="absolute top-2.5 left-3.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#5C6662] pointer-events-none">
                  {locale === 'id' ? 'Rahang Atas' : 'Upper Arch'}
                </span>
                <span className="absolute bottom-2.5 left-3.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#5C6662] pointer-events-none">
                  {locale === 'id' ? 'Rahang Bawah' : 'Lower Arch'}
                </span>
                <span className="absolute top-2.5 right-3.5 text-[10px] text-[#5C6662] pointer-events-none hidden sm:inline">
                  {locale === 'id' ? 'Klik gigi atau gusi' : 'Click teeth or gums'}
                </span>

                <svg
                  viewBox="0 0 420 196"
                  className="w-full max-w-[400px] h-full"
                  role="img"
                  aria-label={
                    locale === 'id'
                      ? 'Odontogram lengkung gigi atas dan bawah interaktif Alba Dental Studio'
                      : 'Interactive upper and lower anatomical dental arch diagram'
                  }
                >
                  <defs>
                    <filter id="alba-tooth-glow" x="-35%" y="-35%" width="170%" height="170%">
                      <feDropShadow
                        dx="0"
                        dy="0"
                        stdDeviation="4.5"
                        floodColor="#1E4D44"
                        floodOpacity="0.24"
                      />
                    </filter>
                  </defs>

                  {/* Soft Anatomical Gumline Arches (Clickable for Gums Focus) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={
                      locale === 'id'
                        ? 'Pilih area Gusi & Karang Gigi'
                        : 'Select Gums & Hygiene focus area'
                    }
                    onClick={() => selectZoneById('gums')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectZoneById('gums');
                      }
                    }}
                    className="cursor-pointer outline-none group"
                  >
                    {/* Upper Gingival Contour */}
                    <path
                      d="M 38 66 Q 210 2 382 66"
                      fill="none"
                      stroke={archZone === 'gums' ? '#EAF1EE' : 'transparent'}
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 42 63 Q 210 8 378 63"
                      fill="none"
                      stroke={archZone === 'gums' ? '#1E4D44' : '#DFDBD2'}
                      strokeWidth={archZone === 'gums' ? 1.6 : 1.25}
                      strokeLinecap="round"
                      className="transition-colors duration-200 group-hover:stroke-[#1E4D44]"
                    />
                    {/* Lower Gingival Contour */}
                    <path
                      d="M 46 130 Q 210 194 374 130"
                      fill="none"
                      stroke={archZone === 'gums' ? '#EAF1EE' : 'transparent'}
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 50 133 Q 210 188 370 133"
                      fill="none"
                      stroke={archZone === 'gums' ? '#1E4D44' : '#DFDBD2'}
                      strokeWidth={archZone === 'gums' ? 1.6 : 1.25}
                      strokeLinecap="round"
                      className="transition-colors duration-200 group-hover:stroke-[#1E4D44]"
                    />
                  </g>

                  {/* Subtle Occlusal Midline & Alignment Guide */}
                  <line
                    x1="56"
                    y1="98"
                    x2="364"
                    y2="98"
                    stroke={archZone === 'jaw-bite' ? '#1E4D44' : '#DFDBD2'}
                    strokeOpacity={archZone === 'jaw-bite' ? 0.55 : 0.75}
                    strokeWidth="1"
                    strokeDasharray={archZone === 'jaw-bite' ? '4 4' : '2 5'}
                  />

                  {/* Subtle Orthodontic Alignment Guide Curves when jaw-bite selected */}
                  {archZone === 'jaw-bite' && (
                    <>
                      <path
                        d="M 52 74 Q 210 18 368 74"
                        fill="none"
                        stroke="#1E4D44"
                        strokeOpacity="0.35"
                        strokeWidth="1.25"
                        strokeDasharray="3 4"
                      />
                      <path
                        d="M 58 122 Q 210 178 362 122"
                        fill="none"
                        stroke="#1E4D44"
                        strokeOpacity="0.35"
                        strokeWidth="1.25"
                        strokeDasharray="3 4"
                      />
                    </>
                  )}

                  {/* Soft #EAF1EE Halo Behind Active Tooth Zone */}
                  {ALL_TEETH.filter(isToothHighlighted).map((tooth) => {
                    const crown = CROWN_PATHS[tooth.kind];
                    const d = tooth.arch === 'upper' ? crown.upper : crown.lower;
                    return (
                      <g
                        key={`halo-${tooth.id}`}
                        transform={`translate(${tooth.x}, ${tooth.y}) rotate(${tooth.rotate}) scale(1.22)`}
                        className="pointer-events-none"
                      >
                        <path d={d} fill="#EAF1EE" stroke="none" />
                      </g>
                    );
                  })}

                  {/* Interactive Anatomical Teeth Crowns */}
                  {ALL_TEETH.map((tooth) => {
                    const highlighted = isToothHighlighted(tooth);
                    const crown = CROWN_PATHS[tooth.kind];
                    const d = tooth.arch === 'upper' ? crown.upper : crown.lower;
                    const zoneMeta = ARCH_ZONES.find((z) => z.id === tooth.zone);
                    const isUrgentWisdom =
                      highlighted &&
                      archZone === 'jaw-bite' &&
                      (painLevel >= 4 || hasSwellingOrTrauma);

                    return (
                      <g
                        key={tooth.id}
                        role="button"
                        tabIndex={0}
                        aria-label={
                          zoneMeta
                            ? `${locale === 'id' ? 'Pilih' : 'Select'} ${t(zoneMeta.label)}`
                            : tooth.id
                        }
                        transform={`translate(${tooth.x}, ${tooth.y}) rotate(${tooth.rotate})`}
                        onClick={() => selectZoneById(tooth.zone)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            selectZoneById(tooth.zone);
                          }
                        }}
                        filter={highlighted ? 'url(#alba-tooth-glow)' : undefined}
                        className="cursor-pointer outline-none group"
                      >
                        <path
                          d={d}
                          fill={
                            isUrgentWisdom
                              ? '#A61B29'
                              : highlighted
                                ? '#1E4D44'
                                : '#FFFFFF'
                          }
                          stroke={
                            isUrgentWisdom
                              ? '#8A1421'
                              : highlighted
                                ? '#1E4D44'
                                : '#969086'
                          }
                          strokeWidth="1.25"
                          strokeLinejoin="round"
                          className={
                            highlighted
                              ? 'transition-colors duration-200'
                              : 'transition-colors duration-200 group-hover:fill-[#EAF1EE] group-hover:stroke-[#1E4D44]'
                          }
                        />
                        {crown.detail && (
                          <path
                            d={crown.detail}
                            fill="none"
                            stroke={highlighted ? '#FAF9F6' : '#969086'}
                            strokeOpacity={highlighted ? 0.45 : 0.35}
                            strokeWidth="0.9"
                            strokeLinecap="round"
                            className="pointer-events-none"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Compact 2-Column Architectural Focus Pills */}
              <div className="grid grid-cols-2 gap-2">
                {ARCH_ZONES.map((zone, idx) => {
                  const active = archZone === zone.id;
                  const isFullSpan = idx === ARCH_ZONES.length - 1;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectZoneById(zone.id)}
                      className={`${
                        isFullSpan ? 'col-span-2' : ''
                      } text-left px-3.5 py-2.5 rounded-lg border transition-all min-h-[44px] flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-[#EAF1EE] border-[#1E4D44] text-[#16211E]'
                          : 'bg-[#FAF9F6] border-[#DFDBD2] text-[#43504B] hover:border-[#969086] hover:bg-white'
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block text-xs sm:text-[13px] font-semibold text-[#16211E] leading-snug truncate">
                          {t(zone.label)}
                        </span>
                        <span className="block text-[11px] text-[#5C6662] leading-tight truncate mt-0.5">
                          {t(zone.sub)}
                        </span>
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                          active ? 'bg-[#1E4D44]' : 'bg-[#DFDBD2]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q1: Primary Concern (immediately visible cleanly below focus area) */}
            <div className="pt-5 border-t border-[#DFDBD2]">
              <p className="text-sm font-semibold text-[#16211E] mb-3">{copy.triage.q1}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CONCERNS.map((item) => {
                  const active = concern === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setConcern(item.id);
                        setSwappedAlternative(false);
                      }}
                      className={`px-3.5 py-2 rounded-lg border text-left text-xs sm:text-[13px] transition-colors min-h-[42px] ${
                        active
                          ? 'bg-[#1E4D44] border-[#1E4D44] text-[#FAF9F6] font-medium'
                          : 'bg-[#FAF9F6] border-[#DFDBD2] text-[#16211E] hover:border-[#969086] hover:bg-white'
                      }`}
                    >
                      {t(item.label)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q2: Pain / Urgency Level */}
            <div className="pt-5 border-t border-[#DFDBD2] space-y-3">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="triage-pain-slider"
                  className="text-sm font-semibold text-[#16211E]"
                >
                  {copy.triage.q2}
                </label>
                <span
                  className={`tabular-data text-sm font-semibold ${
                    painLevel >= 4 ? 'text-[#A61B29]' : 'text-[#1E4D44]'
                  }`}
                >
                  {painLevel} / 5
                </span>
              </div>
              <input
                id="triage-pain-slider"
                type="range"
                min={1}
                max={5}
                step={1}
                value={painLevel}
                onChange={(e) => {
                  setPainLevel(Number(e.target.value) as 1 | 2 | 3 | 4 | 5);
                  setSwappedAlternative(false);
                }}
                className="w-full accent-[#1E4D44] h-2 bg-[#F2EFE9] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#5C6662]">
                <span>{copy.triage.q2Low}</span>
                <span>{copy.triage.q2High}</span>
              </div>

              <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasSwellingOrTrauma}
                  onChange={(e) => {
                    setHasSwellingOrTrauma(e.target.checked);
                    setSwappedAlternative(false);
                  }}
                  className="mt-0.5 w-4 h-4 accent-[#A61B29] rounded shrink-0"
                />
                <span className="text-xs sm:text-sm text-[#43504B]">
                  {copy.triage.swellingCheck}
                </span>
              </label>
            </div>

            {/* Q3: Goal */}
            <div className="pt-5 border-t border-[#DFDBD2]">
              <p className="text-sm font-semibold text-[#16211E] mb-2.5">{copy.triage.q3}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {GOALS.map((g) => {
                  const active = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setGoal(g.id);
                        setSwappedAlternative(false);
                      }}
                      className={`px-3 py-2 rounded-lg border text-xs sm:text-[13px] font-medium transition-colors min-h-[42px] whitespace-nowrap ${
                        active
                          ? 'bg-[#EAF1EE] border-[#1E4D44] text-[#1E4D44]'
                          : 'bg-[#FAF9F6] border-[#DFDBD2] text-[#43504B] hover:border-[#969086] hover:bg-white'
                      }`}
                    >
                      {t(g.label)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Luxury Clinical Recommendation Card + Compact Alternative Row */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            {result.isEmergency && (
              <div
                role="alert"
                className="p-5 rounded-2xl bg-[#FEF2F2] border border-[#A61B29]/35 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className="w-5 h-5 text-[#A61B29] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#A61B29]">
                      {locale === 'id'
                        ? 'Prioritas Slot Darurat Hari Ini'
                        : 'Same-Day Emergency Priority Active'}
                    </p>
                    <p className="text-sm text-[#43504B] mt-1 leading-relaxed">
                      {locale === 'id' ? result.urgencyBannerId : result.urgencyBannerEn}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-0.5">
                  <a
                    href="tel:+622150918820"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#A61B29] text-white text-xs font-medium hover:bg-[#8A1421] transition-colors min-h-[42px]"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.triage.callEmergency}</span>
                  </a>
                </div>
              </div>
            )}

            <div className="bg-white border border-[#DFDBD2] rounded-2xl p-6 sm:p-7 space-y-5">
              {/* Panel Header */}
              <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#DFDBD2]">
                <h3 className="font-editorial text-2xl sm:text-[28px] text-[#16211E] leading-none">
                  {copy.triage.resultHeading}
                </h3>
                <span className="text-xs text-[#5C6662]">
                  {locale === 'id' ? '2 opsi teratas' : 'Top 2 pathways'}
                </span>
              </div>

              {/* 01. PRIMARY CLINICAL RECOMMENDATION */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold uppercase tracking-[0.08em] text-[#7D5E2A]">
                    {locale === 'id' ? '01. Rekomendasi Utama' : '01. Primary Match'}
                  </span>
                  <span className="tabular-data font-semibold text-[#1E4D44] bg-[#EAF1EE] px-2.5 py-1 rounded-full">
                    {copy.triage.matchLabel} {primaryRec.matchScore}%
                  </span>
                </div>

                <div>
                  <h4 className="font-editorial text-[28px] sm:text-[32px] text-[#16211E] leading-[1.12]">
                    {t(primaryTreatment.name)}
                  </h4>
                  <p className="text-sm text-[#43504B] mt-2 leading-relaxed">
                    {t(primaryTreatment.shortSummary)}
                  </p>
                </div>

                {/* 3-Column Structured Spec Grid (No dangling dots) */}
                <div className="grid grid-cols-1 sm:grid-cols-[0.65fr_1.3fr_1.05fr] rounded-xl bg-[#FAF9F6] border border-[#DFDBD2] divide-y sm:divide-y-0 sm:divide-x divide-[#DFDBD2]">
                  <div className="px-3.5 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C6662]">
                      {locale === 'id' ? 'Durasi' : 'Duration'}
                    </p>
                    <p className="tabular-data text-sm font-semibold text-[#16211E] mt-1">
                      {primaryRec.durationMinutes}{' '}
                      {locale === 'id' ? 'mnt' : 'min'}
                    </p>
                  </div>
                  <div className="px-3.5 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C6662]">
                      {locale === 'id' ? 'Estimasi Biaya' : 'Est. Cost'}
                    </p>
                    <p className="tabular-data text-sm font-semibold text-[#16211E] mt-1 whitespace-nowrap">
                      {formatCompactIdrRange(
                        primaryRec.priceRangeIdr[0],
                        primaryRec.priceRangeIdr[1],
                        locale
                      )}{' '}
                      <span className="text-[11px] font-normal text-[#5C6662]">
                        {formatCompactUnit(t(primaryTreatment.unitLabel))}
                      </span>
                    </p>
                  </div>
                  <div className="px-3.5 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C6662]">
                      {locale === 'id' ? 'Spesialis' : 'Specialist'}
                    </p>
                    <p className="text-xs font-semibold text-[#16211E] mt-1 leading-snug">
                      {primaryDoctor
                        ? primaryDoctor.name
                        : primaryRec.recommendedSpecialistRole}
                    </p>
                  </div>
                </div>

                {/* Comfort Protocol Guarantee Callout Pill */}
                <div className="rounded-xl bg-[#EAF1EE] border border-[#1E4D44]/15 px-4 py-3 flex items-start gap-2.5">
                  <ShieldCheck
                    className="w-4 h-4 text-[#1E4D44] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs text-[#16211E] leading-relaxed">
                    {locale === 'id'
                      ? primaryRec.comfortProtocolId
                      : primaryRec.comfortProtocolEn}
                  </p>
                </div>

                {/* Side-by-Side Full-Width CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      handleOpenBooking(
                        primaryRec.treatmentSlug,
                        primaryRec.matchedDoctorSlug
                      )
                    }
                    className="flex-1 min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.triage.bookRecommended}</span>
                  </button>

                  <Link
                    href={`/treatments/${primaryRec.treatmentSlug}`}
                    className="sm:flex-none min-h-[48px] px-4 py-2.5 rounded-lg border border-[#DFDBD2] bg-white text-[#16211E] hover:border-[#1E4D44] hover:text-[#1E4D44] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <span>{copy.triage.viewDetail}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* 02. COMPACT HORIZONTAL ALTERNATIVE ROW */}
              {secondaryRec && secondaryTreatment && (
                <div className="pt-4 border-t border-[#DFDBD2]">
                  <div className="rounded-xl bg-[#FAF9F6] border border-[#DFDBD2] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="font-semibold uppercase tracking-[0.06em] text-[#7D5E2A]">
                          {locale === 'id'
                            ? '02. Alternatif Klinis'
                            : '02. Clinical Alternative'}
                        </span>
                        <span aria-hidden="true" className="text-[#969086]">
                          ·
                        </span>
                        <span className="tabular-data font-medium text-[#1E4D44]">
                          {copy.triage.matchLabel} {secondaryRec.matchScore}%
                        </span>
                      </div>
                      <p className="font-editorial text-xl text-[#16211E] leading-snug truncate">
                        {t(secondaryTreatment.name)}
                      </p>
                      <p className="tabular-data text-xs text-[#5C6662]">
                        {formatCompactIdrRange(
                          secondaryRec.priceRangeIdr[0],
                          secondaryRec.priceRangeIdr[1],
                          locale
                        )}{' '}
                        {formatCompactUnit(t(secondaryTreatment.unitLabel))} ·{' '}
                        {secondaryRec.durationMinutes}{' '}
                        {locale === 'id' ? 'mnt' : 'min'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSwappedAlternative((prev) => !prev)}
                      className="min-h-[40px] px-4 py-2 rounded-lg border border-[#1E4D44] bg-white text-[#1E4D44] hover:bg-[#1E4D44] hover:text-[#FAF9F6] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      {locale === 'id' ? 'Pilih' : 'Select'}
                    </button>
                  </div>
                </div>
              )}

              <p className="text-[11px] text-[#5C6662] leading-relaxed">
                {copy.triage.nonDiagnosticNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { SymptomTriageExplorer as DentalTriageExplorer };
