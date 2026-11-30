'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Download,
  MapPin,
  MessageCircle,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { BookingPrefill } from '@/components/providers/BookingContext';
import { BRANCHES, getBranchById } from '@/lib/data/branches';
import { TREATMENTS, getTreatmentOrDefault } from '@/lib/data/treatments';
import { DOCTORS } from '@/lib/data/doctors';
import {
  buildIcsCalendarContent,
  buildWhatsAppBookingLink,
  findSmartFallbacks,
  generateAvailableSlots,
  generateBookingCode,
  getDeterministicBookedIntervals,
  getDoctorShiftForDate,
  getEligibleDoctors,
  getUpcomingDates,
  STERILIZATION_BUFFER_MIN,
} from '@/lib/scheduling';
import {
  formatDateLabel,
  formatIdrRange,
  formatMinutesToWIB,
  getWibNow,
} from '@/lib/format';
import {
  AppointmentBookingSchema,
  BranchId,
  TreatmentSlug,
} from '@/lib/schemas';
import { ClinicalImage } from '@/components/ui/ClinicalImage';

const COMFORT_OPTIONS = [
  { id: 'quiet-session', label: { id: 'Sesi tenang minim percakapan', en: 'Quiet session with minimal chatter' } },
  { id: 'explain-steps', label: { id: 'Jelaskan setiap langkah sebelum dimulai', en: 'Explain every step before starting' } },
  { id: 'extra-numbing', label: { id: 'Gel kebas topikal ekstra', en: 'Extra topical numbing gel' } },
  { id: 'headphones', label: { id: 'Headphone peredam bising', en: 'Noise-canceling headphones' } },
];

interface SmartBookingEngineProps {
  prefill?: BookingPrefill;
  compact?: boolean;
  onComplete?: () => void;
}

interface ConfirmedState {
  bookingCode: string;
  patientName: string;
  branchName: string;
  branchAddress: string;
  treatmentName: string;
  doctorName: string;
  dateIso: string;
  slotStartMin: number;
  slotLabel: string;
  durationMinutes: number;
  prepChecklist: Array<{ id: string; en: string }>;
}

export function SmartBookingEngine({
  prefill,
  compact = false,
}: SmartBookingEngineProps) {
  const { locale, copy, t } = useLanguage();
  const upcomingDates = useMemo(() => getUpcomingDates(7), []);

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(prefill?.initialStep ?? 1);
  const [branchId, setBranchId] = useState<BranchId>(prefill?.branchId ?? 'senopati');
  const [treatmentSlug, setTreatmentSlug] = useState<TreatmentSlug>(
    prefill?.treatmentSlug ?? 'airflow-scaling'
  );

  const eligibleDoctors = useMemo(
    () => getEligibleDoctors(branchId, treatmentSlug),
    [branchId, treatmentSlug]
  );

  const [doctorSlug, setDoctorSlug] = useState<string>(
    prefill?.doctorSlug ?? eligibleDoctors[0]?.slug ?? DOCTORS[0].slug
  );
  const [dateIso, setDateIso] = useState<string>(
    prefill?.dateIso ?? upcomingDates[1] ?? upcomingDates[0]
  );
  const [slotStartMin, setSlotStartMin] = useState<number | null>(
    prefill?.slotStartMin ?? null
  );

  // Patient form state
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [isPediatricPatient, setIsPediatricPatient] = useState(
    prefill?.treatmentSlug === 'pediatric-dentistry'
  );
  const [guardianName, setGuardianName] = useState('');
  const [comfortPreferences, setComfortPreferences] = useState<string[]>(['explain-steps']);
  const [notes, setNotes] = useState(
    [prefill?.triageNotes, prefill?.estimateSummary].filter(Boolean).join(' · ')
  );
  const [uuPdpConsent, setUuPdpConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<ConfirmedState | null>(null);

  const branch = getBranchById(branchId);
  const treatment = getTreatmentOrDefault(treatmentSlug);
  const doctor =
    eligibleDoctors.find((d) => d.slug === doctorSlug) ??
    eligibleDoctors[0] ??
    DOCTORS[0];

  const { slots, availableCount } = useMemo(() => {
    const shiftInfo = getDoctorShiftForDate(doctor, branchId, dateIso);
    if (!shiftInfo) {
      return { slots: [], availableCount: 0 };
    }
    const booked = getDeterministicBookedIntervals(
      doctor.slug,
      branchId,
      dateIso,
      shiftInfo.shift
    );
    const wibNow = getWibNow();
    const currentMin = dateIso === wibNow.dateIso ? wibNow.minutesFromMidnight : undefined;
    const generated = generateAvailableSlots(
      shiftInfo.shift,
      treatment.durationMinutes,
      booked,
      currentMin,
      shiftInfo.lunch
    );
    return {
      slots: generated,
      availableCount: generated.filter((s) => s.status === 'available').length,
    };
  }, [doctor, branchId, dateIso, treatment.durationMinutes]);

  const fallbacks = useMemo(() => {
    if (availableCount > 0) return null;
    return findSmartFallbacks(branchId, treatmentSlug, doctor.slug, dateIso);
  }, [availableCount, branchId, treatmentSlug, doctor.slug, dateIso]);

  const toggleComfort = (id: string) => {
    setComfortPreferences((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (slotStartMin === null) {
      setErrors({
        slotStartMin:
          locale === 'id' ? 'Silakan pilih jam kunjungan terlebih dahulu.' : 'Please select an appointment slot first.',
      });
      setStep(4);
      return;
    }

    const parsed = AppointmentBookingSchema.safeParse({
      branchId,
      treatmentSlug,
      doctorSlug: doctor.slug,
      dateIso,
      slotStartMin,
      patientName,
      patientPhone,
      patientEmail,
      isPediatricPatient,
      guardianName,
      comfortPreferences,
      notes,
      uuPdpConsent,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    const bookingCode = generateBookingCode(branchId, dateIso, slotStartMin, patientName);
    setConfirmed({
      bookingCode,
      patientName: parsed.data.patientName,
      branchName: branch.name,
      branchAddress: branch.address,
      treatmentName: t(treatment.name),
      doctorName: doctor.name,
      dateIso,
      slotStartMin,
      slotLabel: formatMinutesToWIB(slotStartMin),
      durationMinutes: treatment.durationMinutes,
      prepChecklist: treatment.prepChecklist,
    });
  };

  const handleDownloadIcs = () => {
    if (!confirmed) return;
    const ics = buildIcsCalendarContent({
      bookingCode: confirmed.bookingCode,
      branchName: confirmed.branchName,
      branchAddress: confirmed.branchAddress,
      treatmentName: confirmed.treatmentName,
      doctorName: confirmed.doctorName,
      dateIso: confirmed.dateIso,
      slotStartMin: confirmed.slotStartMin,
      durationMinutes: confirmed.durationMinutes,
    });
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${confirmed.bookingCode}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const stepLabels = [
    { num: 1 as const, label: copy.booking.stepBranch },
    { num: 2 as const, label: copy.booking.stepTreatment },
    { num: 3 as const, label: copy.booking.stepDoctor },
    { num: 4 as const, label: copy.booking.stepSchedule },
    { num: 5 as const, label: copy.booking.stepPatient },
  ];

  // Confirmation Screen
  if (confirmed) {
    const waUrl = buildWhatsAppBookingLink({
      bookingCode: confirmed.bookingCode,
      branchName: confirmed.branchName,
      treatmentName: confirmed.treatmentName,
      doctorName: confirmed.doctorName,
      dateIso: confirmed.dateIso,
      slotLabel: confirmed.slotLabel,
      patientName: confirmed.patientName,
    });

    return (
      <div className="space-y-6" data-testid="booking-confirmation">
        <div className="p-6 rounded-xl bg-[#EDF4F2] border border-[#1E4D44]/30 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#1E4D44] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-[#1E4D44]">
                {locale === 'id' ? 'Reservasi Studio Berhasil' : 'Studio Reservation Confirmed'}
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#16211E] mt-0.5">
                {copy.booking.confirmedTitle}
              </h3>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white border border-[#DFDBD2] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#5C6662]">
              {locale === 'id' ? 'Kode Booking Unik' : 'Unique Booking Code'}
            </span>
            <span className="tabular-data text-lg font-semibold text-[#1E4D44]" data-testid="booking-code">
              {confirmed.bookingCode}
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-1">
            <div>
              <dt className="text-xs text-[#5C6662]">{copy.booking.stepBranch}</dt>
              <dd className="font-medium text-[#16211E]">{confirmed.branchName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C6662]">{copy.booking.stepTreatment}</dt>
              <dd className="font-medium text-[#16211E]">{confirmed.treatmentName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C6662]">{copy.booking.stepDoctor}</dt>
              <dd className="font-medium text-[#16211E]">{confirmed.doctorName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C6662]">{copy.booking.stepSchedule}</dt>
              <dd className="font-medium text-[#16211E] tabular-data">
                {formatDateLabel(confirmed.dateIso, locale)} · {confirmed.slotLabel} ({confirmed.durationMinutes} min)
              </dd>
            </div>
          </dl>
        </div>

        {/* Actions: .ics Download & WhatsApp Concierge */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="min-h-[48px] px-4 py-3 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.booking.downloadIcs}</span>
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 py-3 rounded-lg border border-[#1E4D44] text-[#1E4D44] hover:bg-[#EDF4F2] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.booking.sendWhatsapp}</span>
          </a>
        </div>

        {/* Dynamic Pre-Visit Prep Checklist */}
        <div className="p-5 rounded-xl bg-white border border-[#DFDBD2] space-y-3">
          <h4 className="text-sm font-semibold text-[#16211E]">{copy.booking.prepTitle}</h4>
          <ul className="space-y-2 text-sm text-[#43504B]">
            {confirmed.prepChecklist.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1E4D44] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => {
            setConfirmed(null);
            setStep(1);
            setSlotStartMin(null);
          }}
          className="text-sm font-medium text-[#1E4D44] hover:underline"
        >
          {locale === 'id' ? 'Buat jadwal kunjungan lain' : 'Schedule another appointment'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {prefill?.isEmergency && (
        <div
          role="status"
          className="p-4 rounded-xl bg-[#FEF2F2] border border-[#A61B29]/30 text-sm text-[#A61B29] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {locale === 'id'
              ? 'Mode Prioritas Darurat aktif — kami menampilkan spesialis nyeri akut terdekat.'
              : 'Emergency Priority mode active — highlighting earliest acute-care specialists.'}
          </span>
        </div>
      )}

      {/* 5-Step Progress Bar */}
      <nav aria-label="Booking progress" className="grid grid-cols-5 gap-1.5">
        {stepLabels.map((s) => {
          const isCurrent = step === s.num;
          const isCompleted = step > s.num;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => {
                if (s.num <= step || s.num <= 4) setStep(s.num);
              }}
              aria-current={isCurrent ? 'step' : undefined}
              className={`px-2 py-2.5 rounded-lg border text-left transition-colors min-h-[48px] ${
                isCurrent
                  ? 'bg-[#1E4D44] border-[#1E4D44] text-[#FAF9F6]'
                  : isCompleted
                    ? 'bg-[#EDF4F2] border-[#1E4D44]/30 text-[#1E4D44]'
                    : 'bg-white border-[#DFDBD2] text-[#5C6662]'
              }`}
            >
              <span className="tabular-data text-[11px] block opacity-80">0{s.num}</span>
              <span className="text-xs font-medium block truncate">{s.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Step 1: Branch */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="font-editorial text-2xl text-[#16211E]">
            {locale === 'id' ? 'Pilih Lokasi Studio Alba' : 'Choose Your Alba Studio Branch'}
          </h3>
          <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-3`}>
            {BRANCHES.map((b) => {
              const selected = b.id === branchId;
              return (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setBranchId(b.id);
                    setSlotStartMin(null);
                    setStep(2);
                  }}
                  className={`text-left p-4 rounded-xl border transition-colors min-h-[76px] ${
                    selected
                      ? 'bg-[#EDF4F2] border-[#1E4D44]'
                      : 'bg-white border-[#DFDBD2] hover:border-[#969086]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#16211E]">{b.name}</span>
                    <span className="tabular-data text-xs text-[#7D5E2A]">{b.code}</span>
                  </div>
                  <p className="text-xs text-[#5C6662] mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{b.address}</span>
                  </p>
                  <p className="text-xs text-[#43504B] mt-1 tabular-data">{t(b.hoursLabel)}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: Treatment */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-editorial text-2xl text-[#16211E]">
              {locale === 'id' ? 'Pilih Jenis Perawatan' : 'Select Your Treatment'}
            </h3>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-xs font-medium text-[#43504B] hover:text-[#16211E] inline-flex items-center gap-1 min-h-[40px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.booking.stepBranch}</span>
            </button>
          </div>
          <p className="text-xs text-[#5C6662] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#1E4D44] shrink-0" aria-hidden="true" />
            <span>{copy.booking.sterilizationNote}</span>
          </p>
          <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-3`}>
            {TREATMENTS.map((tr) => {
              const selected = tr.slug === treatmentSlug;
              return (
                <button
                  key={tr.slug}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setTreatmentSlug(tr.slug);
                    setIsPediatricPatient(tr.slug === 'pediatric-dentistry');
                    setSlotStartMin(null);
                    setStep(3);
                  }}
                  className={`text-left p-4 rounded-xl border transition-colors min-h-[76px] ${
                    selected
                      ? 'bg-[#EDF4F2] border-[#1E4D44]'
                      : 'bg-white border-[#DFDBD2] hover:border-[#969086]'
                  }`}
                >
                  <p className="font-medium text-sm text-[#16211E]">{t(tr.name)}</p>
                  <p className="text-xs text-[#5C6662] tabular-data mt-1">
                    {tr.durationMinutes} min (+{STERILIZATION_BUFFER_MIN}m steril) · {formatIdrRange(tr.priceMinIdr, tr.priceMaxIdr)}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Eligible Specialist */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-editorial text-2xl text-[#16211E]">
              {locale === 'id' ? 'Pilih Dokter Spesialis' : 'Choose Your Specialist'}
            </h3>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-xs font-medium text-[#43504B] hover:text-[#16211E] inline-flex items-center gap-1 min-h-[40px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.booking.stepTreatment}</span>
            </button>
          </div>
          <div className="space-y-3">
            {eligibleDoctors.map((doc) => {
              const selected = doc.slug === doctor.slug;
              const practicesAtBranch = doc.branches.includes(branchId);
              return (
                <button
                  key={doc.slug}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setDoctorSlug(doc.slug);
                    if (!practicesAtBranch && doc.branches[0]) {
                      setBranchId(doc.branches[0]);
                    }
                    setSlotStartMin(null);
                    setStep(4);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center gap-4 min-h-[84px] ${
                    selected
                      ? 'bg-[#EDF4F2] border-[#1E4D44]'
                      : 'bg-white border-[#DFDBD2] hover:border-[#969086]'
                  }`}
                >
                  <div className="relative w-14 h-16 rounded-lg overflow-hidden shrink-0 bg-[#F2EFE9]">
                    <ClinicalImage
                      src={doc.image}
                      alt={doc.name}
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm text-[#16211E]">{doc.name}</p>
                    <p className="text-xs text-[#43504B] mt-0.5 truncate">
                      {t(doc.specialtyName)}
                    </p>
                    <p className="text-[11px] text-[#5C6662] tabular-data mt-1">
                      STR {doc.strNumber} · {doc.college}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: Date & Dynamic Slot Allocation */}
      {step === 4 && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-editorial text-2xl text-[#16211E]">
                {locale === 'id' ? 'Pilih Tanggal & Jam Kunjungan' : 'Select Date & Time Slot'}
              </h3>
              <p className="text-xs text-[#5C6662] mt-0.5">
                {branch.shortName} · {doctor.name} · {treatment.durationMinutes} min
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="text-xs font-medium text-[#43504B] hover:text-[#16211E] inline-flex items-center gap-1 min-h-[40px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.booking.stepDoctor}</span>
            </button>
          </div>

          {/* 7-Day Date Selector */}
          <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
            {upcomingDates.map((dIso) => {
              const active = dIso === dateIso;
              return (
                <button
                  key={dIso}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setDateIso(dIso);
                    setSlotStartMin(null);
                  }}
                  className={`px-2 py-2.5 rounded-lg border text-center transition-colors min-h-[52px] ${
                    active
                      ? 'bg-[#1E4D44] border-[#1E4D44] text-[#FAF9F6]'
                      : 'bg-white border-[#DFDBD2] text-[#16211E] hover:border-[#969086]'
                  }`}
                >
                  <span className="text-xs font-medium block">
                    {formatDateLabel(dIso, locale)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Legend (Colorblind-Safe Icons + Text) */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C6662]">
            <span className="inline-flex items-center gap-1.5 text-[#166534]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.booking.available} ({availableCount})</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#5C6662]">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.booking.booked}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1E4D44] font-medium">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>+{STERILIZATION_BUFFER_MIN} min Class-B Buffer</span>
            </span>
          </div>

          {availableCount > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {slots.map((slot) => {
                const isBooked = slot.status === 'booked';
                const isSelected = slotStartMin === slot.startMin;
                return (
                  <button
                    key={slot.startMin}
                    type="button"
                    disabled={isBooked}
                    aria-pressed={isSelected}
                    onClick={() => setSlotStartMin(slot.startMin)}
                    className={`px-3 py-2.5 rounded-lg border text-left transition-colors min-h-[52px] ${
                      isBooked
                        ? 'bg-[#F2EFE9] border-[#DFDBD2] text-[#5C6662] opacity-60 cursor-not-allowed'
                        : isSelected
                          ? 'bg-[#1E4D44] border-[#1E4D44] text-[#FAF9F6]'
                          : 'bg-white border-[#DFDBD2] text-[#16211E] hover:border-[#1E4D44]'
                    }`}
                  >
                    <span className="tabular-data text-sm font-medium block">
                      {slot.label}
                    </span>
                    <span className="text-[11px] block opacity-85">
                      {isBooked
                        ? copy.booking.booked
                        : isSelected
                          ? copy.booking.selected
                          : copy.booking.available}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-[#F2EFE9] border border-[#DFDBD2] space-y-4">
              <p className="text-sm font-semibold text-[#16211E]">{copy.booking.noSlotsTitle}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fallbacks?.nextSameDoctor && (
                  <button
                    type="button"
                    onClick={() => {
                      setDateIso(fallbacks.nextSameDoctor!.dateIso);
                      setSlotStartMin(fallbacks.nextSameDoctor!.startMin);
                    }}
                    className="p-3.5 rounded-lg bg-white border border-[#1E4D44] text-left hover:bg-[#EDF4F2] transition-colors min-h-[56px]"
                  >
                    <span className="text-xs font-medium text-[#1E4D44] block">
                      {copy.booking.nextSameDoctor}
                    </span>
                    <span className="tabular-data text-sm font-semibold text-[#16211E] mt-0.5 block">
                      {formatDateLabel(fallbacks.nextSameDoctor.dateIso, locale)} · {fallbacks.nextSameDoctor.label}
                    </span>
                  </button>
                )}
                {fallbacks?.fastestAlternativeSpecialist && (
                  <button
                    type="button"
                    onClick={() => {
                      setDoctorSlug(fallbacks.fastestAlternativeSpecialist!.doctorSlug);
                      setDateIso(fallbacks.fastestAlternativeSpecialist!.dateIso);
                      setSlotStartMin(fallbacks.fastestAlternativeSpecialist!.startMin);
                    }}
                    className="p-3.5 rounded-lg bg-white border border-[#DFDBD2] text-left hover:border-[#1E4D44] transition-colors min-h-[56px]"
                  >
                    <span className="text-xs font-medium text-[#7D5E2A] block">
                      {copy.booking.fastestAlt}
                    </span>
                    <span className="text-sm font-semibold text-[#16211E] mt-0.5 block">
                      {fallbacks.fastestAlternativeSpecialist.doctorName}
                    </span>
                    <span className="tabular-data text-xs text-[#43504B] block">
                      {formatDateLabel(fallbacks.fastestAlternativeSpecialist.dateIso, locale)} · {fallbacks.fastestAlternativeSpecialist.label}
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}

          {errors.slotStartMin && (
            <p className="text-xs text-[#A61B29]" role="alert">
              {errors.slotStartMin}
            </p>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              disabled={slotStartMin === null}
              onClick={() => setStep(5)}
              className="min-h-[48px] px-6 py-3 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] disabled:opacity-45 disabled:cursor-not-allowed text-sm font-medium inline-flex items-center gap-2 transition-colors"
            >
              <span>{locale === 'id' ? 'Lanjut ke Data Pasien' : 'Continue to Patient Details'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Patient Intake & UU PDP Consent */}
      {step === 5 && (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-editorial text-2xl text-[#16211E]">
                {locale === 'id' ? 'Data Pasien & Preferensi Kenyamanan' : 'Patient Details & Comfort Preferences'}
              </h3>
              <p className="text-xs text-[#5C6662] tabular-data mt-0.5">
                {branch.shortName} · {t(treatment.name)} · {formatDateLabel(dateIso, locale)}{' '}
                {slotStartMin !== null ? formatMinutesToWIB(slotStartMin) : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="text-xs font-medium text-[#43504B] hover:text-[#16211E] inline-flex items-center gap-1 min-h-[40px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.booking.stepSchedule}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="booking-name" className="block text-xs font-medium text-[#16211E] mb-1.5">
                {locale === 'id' ? 'Nama Lengkap Pasien *' : 'Patient Full Name *'}
              </label>
              <input
                id="booking-name"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder={locale === 'id' ? 'Contoh: Nadine Larasati' : 'e.g. Nadine Larasati'}
                className="w-full min-h-[48px] px-3.5 rounded-lg border border-[#DFDBD2] bg-white text-sm text-[#16211E] focus:outline-none focus:border-[#1E4D44]"
              />
              {errors.patientName && (
                <p className="text-xs text-[#A61B29] mt-1" role="alert">
                  {errors.patientName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="booking-phone" className="block text-xs font-medium text-[#16211E] mb-1.5">
                {locale === 'id' ? 'Nomor WhatsApp Aktif *' : 'Active WhatsApp Number *'}
              </label>
              <input
                id="booking-phone"
                type="tel"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="081234567890"
                className="w-full min-h-[48px] px-3.5 rounded-lg border border-[#DFDBD2] bg-white text-sm text-[#16211E] tabular-data focus:outline-none focus:border-[#1E4D44]"
              />
              {errors.patientPhone && (
                <p className="text-xs text-[#A61B29] mt-1" role="alert">
                  {errors.patientPhone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="booking-email" className="block text-xs font-medium text-[#16211E] mb-1.5">
              {locale === 'id' ? 'Alamat Email (untuk ringkasan kunjungan) *' : 'Email Address (for booking summary) *'}
            </label>
            <input
              id="booking-email"
              type="email"
              value={patientEmail}
              onChange={(e) => setPatientEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full min-h-[48px] px-3.5 rounded-lg border border-[#DFDBD2] bg-white text-sm text-[#16211E] focus:outline-none focus:border-[#1E4D44]"
            />
            {errors.patientEmail && (
              <p className="text-xs text-[#A61B29] mt-1" role="alert">
                {errors.patientEmail}
              </p>
            )}
          </div>

          {/* Pediatric Guardian Support */}
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#DFDBD2] space-y-3">
            <label className="flex items-center gap-2.5 cursor-pointer text-sm text-[#16211E]">
              <input
                type="checkbox"
                checked={isPediatricPatient}
                onChange={(e) => setIsPediatricPatient(e.target.checked)}
                className="w-4 h-4 accent-[#1E4D44]"
              />
              <span>
                {locale === 'id'
                  ? 'Pasien berusia di bawah 18 tahun (memerlukan data orang tua / wali)'
                  : 'Patient is under 18 years old (parent / guardian consent required)'}
              </span>
            </label>
            {isPediatricPatient && (
              <div>
                <label htmlFor="booking-guardian" className="block text-xs font-medium text-[#16211E] mb-1.5">
                  {locale === 'id' ? 'Nama Orang Tua / Wali *' : 'Parent / Guardian Full Name *'}
                </label>
                <input
                  id="booking-guardian"
                  type="text"
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 rounded-lg border border-[#DFDBD2] bg-white text-sm text-[#16211E] focus:outline-none focus:border-[#1E4D44]"
                />
                {errors.guardianName && (
                  <p className="text-xs text-[#A61B29] mt-1" role="alert">
                    {errors.guardianName}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Anxiety-Free Comfort Preferences */}
          <div>
            <p className="text-xs font-medium text-[#16211E] mb-2">
              {locale === 'id'
                ? 'Preferensi Kenyamanan di Ruang Perawatan (Opsional)'
                : 'In-Suite Comfort Preferences (Optional)'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMFORT_OPTIONS.map((opt) => {
                const active = comfortPreferences.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleComfort(opt.id)}
                    className={`px-3 py-2.5 rounded-lg border text-left text-xs transition-colors min-h-[44px] ${
                      active
                        ? 'bg-[#EDF4F2] border-[#1E4D44] text-[#1E4D44] font-medium'
                        : 'bg-white border-[#DFDBD2] text-[#43504B]'
                    }`}
                  >
                    {t(opt.label)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="booking-notes" className="block text-xs font-medium text-[#16211E] mb-1.5">
              {locale === 'id' ? 'Catatan Tambahan / Keluhan (Opsional)' : 'Additional Notes / Concerns (Optional)'}
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                locale === 'id'
                  ? 'Misalnya: sudah lama tidak ke dokter gigi, gigi kiri belakang ngilu...'
                  : 'e.g. Been a few years since my last checkup, mild sensitivity on upper left...'
              }
              className="w-full p-3 rounded-lg border border-[#DFDBD2] bg-white text-sm text-[#16211E] focus:outline-none focus:border-[#1E4D44]"
            />
          </div>

          {/* Mandatory Unchecked-by-Default UU PDP No. 27/2022 Consent */}
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#DFDBD2]">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                id="booking-uupdp"
                type="checkbox"
                checked={uuPdpConsent}
                onChange={(e) => setUuPdpConsent(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#1E4D44] shrink-0"
              />
              <span className="text-xs text-[#43504B] leading-relaxed">
                {locale === 'id'
                  ? 'Saya menyetujui pemrosesan data pribadi dan catatan kunjungan saya oleh PT Alba Medika Estetika sesuai UU Perlindungan Data Pribadi (UU PDP No. 27 Tahun 2022) serta integrasi Rekam Medis Elektronik SATUSEHAT.'
                  : 'I consent to PT Alba Medika Estetika processing my personal and appointment records in compliance with Indonesia’s Personal Data Protection Law (UU PDP No. 27/2022) and SATUSEHAT Electronic Medical Record standards.'}
              </span>
            </label>
            {errors.uuPdpConsent && (
              <p className="text-xs text-[#A61B29] mt-2" role="alert">
                {errors.uuPdpConsent}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full min-h-[52px] px-6 py-3.5 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.booking.confirmButton}</span>
          </button>
        </form>
      )}
    </div>
  );
}
