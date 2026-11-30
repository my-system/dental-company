import { z } from 'zod';

export type Locale = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

export const LocalizedTextSchema = z.object({
  id: z.string().min(1),
  en: z.string().min(1),
});

export const BranchIdSchema = z.enum(['senopati', 'pondok-indah', 'menteng', 'bsd-city']);
export type BranchId = z.infer<typeof BranchIdSchema>;

export const TreatmentSlugSchema = z.enum([
  'airflow-scaling',
  'porcelain-veneers',
  'clear-aligners',
  'root-canal',
  'dental-implants',
  'laser-whitening',
  'pediatric-dentistry',
  'wisdom-tooth-surgery',
]);
export type TreatmentSlug = z.infer<typeof TreatmentSlugSchema>;

export const TreatmentCategorySchema = z.enum([
  'preventive',
  'aesthetic',
  'orthodontic',
  'restorative',
  'surgical',
  'pediatric',
]);
export type TreatmentCategory = z.infer<typeof TreatmentCategorySchema>;

export const BranchSchema = z.object({
  id: BranchIdSchema,
  code: z.enum(['SNP', 'PIK', 'MTG', 'BSD']),
  name: z.string(),
  shortName: z.string(),
  city: z.string(),
  address: z.string(),
  openHour: z.number().min(0).max(23),
  closeHour: z.number().min(0).max(23),
  openDays: z.array(z.number().min(0).max(6)), // 0=Sun..6=Sat
  hoursLabel: LocalizedTextSchema,
  phone: z.string(),
  sipClinicCode: z.string(),
  image: z.string(),
  parkingNote: LocalizedTextSchema,
  transitNote: LocalizedTextSchema,
  facilities: z.array(z.string()),
  mapsQuery: z.string(),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
});
export type Branch = z.infer<typeof BranchSchema>;

export const TreatmentSchema = z.object({
  slug: TreatmentSlugSchema,
  name: LocalizedTextSchema,
  shortSummary: LocalizedTextSchema,
  anxietyFreeIntro: LocalizedTextSchema,
  category: TreatmentCategorySchema,
  personaGroup: z.enum(['preventive', 'aesthetic-ortho', 'pain-urgent', 'pediatric']),
  durationMinutes: z.union([z.literal(30), z.literal(45), z.literal(60), z.literal(90)]),
  visitsLabel: LocalizedTextSchema,
  painComfortLabel: LocalizedTextSchema,
  priceMinIdr: z.number().positive(),
  priceMaxIdr: z.number().positive(),
  unitLabel: LocalizedTextSchema,
  specialistRole: z.string(),
  insuranceEligible: z.boolean(),
  image: z.string(),
  idealFor: z.array(LocalizedTextSchema),
  clinicalSteps: z.array(
    z.object({
      stepNumber: z.string(),
      title: LocalizedTextSchema,
      description: LocalizedTextSchema,
    })
  ),
  comfortProtocol: LocalizedTextSchema,
  prepChecklist: z.array(LocalizedTextSchema),
  faqs: z.array(
    z.object({
      q: LocalizedTextSchema,
      a: LocalizedTextSchema,
    })
  ),
});
export type Treatment = z.infer<typeof TreatmentSchema>;

export const DoctorSchema = z.object({
  slug: z.string(),
  name: z.string(),
  titleShort: z.string(),
  specialtyCode: z.enum(['Sp.Pros', 'Sp.Ort', 'Sp.KG', 'Sp.B.M.M.', 'Sp.KGA', 'Sp.Perio']),
  specialtyName: LocalizedTextSchema,
  image: z.string(),
  strNumber: z.string(),
  sipByBranch: z.record(z.string(), z.string()),
  college: z.string(),
  experienceYears: z.number().positive(),
  education: z.string(),
  residencyNote: LocalizedTextSchema,
  branches: z.array(BranchIdSchema),
  languages: z.array(z.enum(['ID', 'EN'])),
  eligibleTreatments: z.array(TreatmentSlugSchema),
  philosophyQuote: LocalizedTextSchema,
  clinicalFocus: z.array(LocalizedTextSchema),
  weeklySchedule: z.array(
    z.object({
      dayIndex: z.number().min(0).max(6),
      dayLabel: LocalizedTextSchema,
      branchId: BranchIdSchema,
      startMin: z.number(),
      endMin: z.number(),
      lunchStartMin: z.number(),
      lunchEndMin: z.number(),
    })
  ),
});
export type Doctor = z.infer<typeof DoctorSchema>;

export const ArchZoneSchema = z.enum([
  'front-aesthetic',
  'molars-chewing',
  'gums',
  'jaw-bite',
  'pediatric',
]);
export type ArchZone = z.infer<typeof ArchZoneSchema>;

export const TriageConcernSchema = z.enum([
  'toothache',
  'stains-yellow',
  'chipped-gaps',
  'crooked-bite',
  'bleeding-gums',
  'missing-tooth',
  'wisdom-pain',
  'kids-checkup',
]);
export type TriageConcern = z.infer<typeof TriageConcernSchema>;

export const TriageInputSchema = z.object({
  archZone: ArchZoneSchema,
  concern: TriageConcernSchema,
  painLevel: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  hasSwellingOrTrauma: z.boolean(),
  goal: z.enum(['relief', 'aesthetic', 'preventive', 'pediatric']),
});
export type TriageInput = z.infer<typeof TriageInputSchema>;

export const INDONESIAN_PHONE_REGEX = /^(\+62|62|0)8[1-9][0-9]{6,10}$/;

export const AppointmentBookingSchema = z
  .object({
    branchId: BranchIdSchema,
    treatmentSlug: TreatmentSlugSchema,
    doctorSlug: z.string().min(1),
    dateIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    slotStartMin: z.number().int().min(480).max(1260),
    patientName: z.string().trim().min(2, 'Nama lengkap minimal 2 karakter'),
    patientPhone: z
      .string()
      .trim()
      .regex(INDONESIAN_PHONE_REGEX, 'Format nomor WhatsApp Indonesia tidak valid (contoh: 081234567890)'),
    patientEmail: z.string().trim().email('Alamat email tidak valid'),
    isPediatricPatient: z.boolean().default(false),
    guardianName: z.string().trim().optional(),
    comfortPreferences: z.array(z.string()).default([]),
    notes: z.string().max(400).optional(),
    uuPdpConsent: z.literal(true, {
      message: 'Persetujuan perlindungan data pribadi (UU PDP) wajib disetujui',
    }),
  })
  .superRefine((data, ctx) => {
    if (data.isPediatricPatient && (!data.guardianName || data.guardianName.trim().length < 2)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['guardianName'],
        message: 'Nama orang tua atau wali wajib diisi untuk pasien anak',
      });
    }
  });

export type AppointmentBookingInput = z.infer<typeof AppointmentBookingSchema>;
