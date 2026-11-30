import { TREATMENTS } from './data/treatments';
import { DOCTORS } from './data/doctors';
import { ArchZone, TriageConcern, TriageInput, TreatmentSlug } from './schemas';

export interface TriageRecommendation {
  treatmentSlug: TreatmentSlug;
  matchScore: number;
  recommendedSpecialistRole: string;
  matchedDoctorSlug: string;
  durationMinutes: number;
  comfortProtocolId: string;
  comfortProtocolEn: string;
  priceRangeIdr: [number, number];
}

export interface TriageResult {
  isEmergency: boolean;
  urgencyBannerId?: string;
  urgencyBannerEn?: string;
  rankedTreatments: TriageRecommendation[];
}

const CONCERN_PRIMARY_MAP: Record<TriageConcern, TreatmentSlug[]> = {
  toothache: ['root-canal', 'wisdom-tooth-surgery'],
  'stains-yellow': ['laser-whitening', 'airflow-scaling'],
  'chipped-gaps': ['porcelain-veneers', 'clear-aligners'],
  'crooked-bite': ['clear-aligners', 'porcelain-veneers'],
  'bleeding-gums': ['airflow-scaling', 'root-canal'],
  'missing-tooth': ['dental-implants', 'porcelain-veneers'],
  'wisdom-pain': ['wisdom-tooth-surgery', 'root-canal'],
  'kids-checkup': ['pediatric-dentistry', 'airflow-scaling'],
};

const ARCH_ZONE_AFFINITY: Record<ArchZone, TreatmentSlug[]> = {
  'front-aesthetic': ['porcelain-veneers', 'laser-whitening', 'clear-aligners'],
  'molars-chewing': ['root-canal', 'dental-implants', 'wisdom-tooth-surgery'],
  gums: ['airflow-scaling', 'dental-implants'],
  'jaw-bite': ['clear-aligners', 'wisdom-tooth-surgery', 'dental-implants'],
  pediatric: ['pediatric-dentistry', 'airflow-scaling'],
};

const GOAL_ALIGNMENT: Record<TriageInput['goal'], TreatmentSlug[]> = {
  relief: ['root-canal', 'wisdom-tooth-surgery', 'airflow-scaling'],
  aesthetic: ['porcelain-veneers', 'laser-whitening', 'clear-aligners'],
  preventive: ['airflow-scaling', 'pediatric-dentistry', 'clear-aligners'],
  pediatric: ['pediatric-dentistry', 'airflow-scaling'],
};

const ACUTE_TREATMENTS: TreatmentSlug[] = ['root-canal', 'wisdom-tooth-surgery'];
const ELECTIVE_COSMETIC: TreatmentSlug[] = ['porcelain-veneers', 'laser-whitening', 'clear-aligners'];

export function evaluateSymptomTriage(input: TriageInput): TriageResult {
  const isEmergency = input.painLevel >= 4 || input.hasSwellingOrTrauma;

  const scored = TREATMENTS.map((treatment) => {
    let score = 0;

    // 1. Concern direct match (+55 primary, +32 secondary)
    const concernTargets = CONCERN_PRIMARY_MAP[input.concern] ?? [];
    if (concernTargets[0] === treatment.slug) {
      score += 55;
    } else if (concernTargets[1] === treatment.slug) {
      score += 32;
    }

    // 2. Arch zone affinity (+20)
    if (ARCH_ZONE_AFFINITY[input.archZone]?.includes(treatment.slug)) {
      score += 20;
    }

    // 3. Goal alignment (+15)
    if (GOAL_ALIGNMENT[input.goal]?.includes(treatment.slug)) {
      score += 15;
    }

    // 4. Pain modifier (+10)
    if (input.painLevel >= 3 && ACUTE_TREATMENTS.includes(treatment.slug)) {
      score += 10;
    } else if (input.painLevel <= 2 && !ACUTE_TREATMENTS.includes(treatment.slug)) {
      score += 6;
    }

    // 5. Emergency override rule
    if (isEmergency) {
      if (ACUTE_TREATMENTS.includes(treatment.slug)) {
        score += 25;
        // Ensure top acute care clearly hits priority band (up to 98)
        if (
          (input.concern === 'wisdom-pain' && treatment.slug === 'wisdom-tooth-surgery') ||
          (input.concern !== 'wisdom-pain' && treatment.slug === 'root-canal')
        ) {
          score = Math.max(score, 98);
        }
      } else if (ELECTIVE_COSMETIC.includes(treatment.slug)) {
        score -= 30;
      }
    }

    const clampedScore = Math.max(10, Math.min(98, score));
    const matchedDoctor =
      DOCTORS.find((doc) => doc.eligibleTreatments.includes(treatment.slug)) ?? DOCTORS[0];

    return {
      treatmentSlug: treatment.slug,
      matchScore: clampedScore,
      recommendedSpecialistRole: treatment.specialistRole,
      matchedDoctorSlug: matchedDoctor.slug,
      durationMinutes: treatment.durationMinutes,
      comfortProtocolId: treatment.comfortProtocol.id,
      comfortProtocolEn: treatment.comfortProtocol.en,
      priceRangeIdr: [treatment.priceMinIdr, treatment.priceMaxIdr] as [number, number],
    };
  });

  scored.sort((a, b) => b.matchScore - a.matchScore);

  return {
    isEmergency,
    urgencyBannerId: isEmergency
      ? 'Indikasi nyeri akut atau pembengkakan terdeteksi. Kami memprioritaskan Slot Darurat Hari Ini dengan anestesi nyaman.'
      : undefined,
    urgencyBannerEn: isEmergency
      ? 'Acute pain or swelling detected. We are prioritizing Same-Day Emergency Relief slots with gentle anesthesia.'
      : undefined,
    rankedTreatments: scored.slice(0, 2),
  };
}
