import { BRANCHES, getBranchById } from './data/branches';
import { DOCTORS } from './data/doctors';
import { getTreatmentOrDefault } from './data/treatments';
import { formatMinutesToWIB } from './format';
import { BranchId, Doctor, TreatmentSlug } from './schemas';

export const STERILIZATION_BUFFER_MIN = 15;
export const SLOT_STEP_MIN = 15;
export const SAME_DAY_LEAD_TIME_MIN = 60;

export interface TimeInterval {
  startMin: number;
  endMin: number;
}

export interface GeneratedSlot {
  startMin: number;
  endMin: number;
  label: string;
  status: 'available' | 'booked';
}

export function generateAvailableSlots(
  shiftWindow: TimeInterval,
  treatmentDurationMin: number,
  bookedIntervals: TimeInterval[],
  currentTimeMin?: number,
  lunchBreak?: TimeInterval
): GeneratedSlot[] {
  const totalBlock = treatmentDurationMin + STERILIZATION_BUFFER_MIN;
  const slots: GeneratedSlot[] = [];

  const allBlocked: TimeInterval[] = lunchBreak
    ? [...bookedIntervals, lunchBreak]
    : [...bookedIntervals];

  for (
    let t = shiftWindow.startMin;
    t + treatmentDurationMin <= shiftWindow.endMin;
    t += SLOT_STEP_MIN
  ) {
    if (currentTimeMin !== undefined && t < currentTimeMin + SAME_DAY_LEAD_TIME_MIN) {
      continue;
    }

    const candidateEndWithBuffer = t + totalBlock;
    const hasConflict = allBlocked.some(
      (b) => t < b.endMin && candidateEndWithBuffer > b.startMin
    );

    slots.push({
      startMin: t,
      endMin: t + treatmentDurationMin,
      label: formatMinutesToWIB(t),
      status: hasConflict ? 'booked' : 'available',
    });
  }

  return slots;
}

function deterministicHash(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

/**
 * Generates deterministic realistic existing clinic appointments for a doctor/branch/date,
 * each already accounting for procedure length + 15-minute Class-B room sterilization turnaround.
 */
export function getDeterministicBookedIntervals(
  doctorSlug: string,
  branchId: BranchId,
  dateIso: string,
  shiftWindow: TimeInterval
): TimeInterval[] {
  const h = deterministicHash(`${doctorSlug}|${branchId}|${dateIso}`);
  const intervals: TimeInterval[] = [];

  // Create 3 realistic booked blocks spread through the shift
  const morningOffset = ((h % 4) * 15) + 15; // 15..60 min after shift start
  const morningStart = shiftWindow.startMin + morningOffset;
  intervals.push({ startMin: morningStart, endMin: morningStart + 45 + STERILIZATION_BUFFER_MIN });

  const midOffset = (((h >> 3) % 4) * 15) + 120;
  const midStart = shiftWindow.startMin + midOffset;
  intervals.push({ startMin: midStart, endMin: midStart + 60 + STERILIZATION_BUFFER_MIN });

  const afternoonStart = 900 + ((h >> 6) % 5) * 30; // 15:00..17:00
  if (afternoonStart + 75 <= shiftWindow.endMin) {
    intervals.push({ startMin: afternoonStart, endMin: afternoonStart + 60 + STERILIZATION_BUFFER_MIN });
  }

  return intervals;
}

export function getEligibleDoctors(branchId: BranchId, treatmentSlug: TreatmentSlug): Doctor[] {
  const exact = DOCTORS.filter(
    (d) => d.branches.includes(branchId) && d.eligibleTreatments.includes(treatmentSlug)
  );
  if (exact.length > 0) return exact;
  // Fallback to doctors eligible for the treatment across branches so users never hit an empty dead-end
  return DOCTORS.filter((d) => d.eligibleTreatments.includes(treatmentSlug));
}

export function getDoctorShiftForDate(
  doctor: Doctor,
  branchId: BranchId,
  dateIso: string
): { shift: TimeInterval; lunch: TimeInterval; branchMatches: boolean } | null {
  const [y, m, d] = dateIso.split('-').map(Number);
  const dayIndex = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const branch = getBranchById(branchId);

  if (!branch.openDays.includes(dayIndex)) return null;

  const exactShift = doctor.weeklySchedule.find(
    (s) => s.dayIndex === dayIndex && s.branchId === branchId
  );
  if (exactShift) {
    return {
      shift: { startMin: exactShift.startMin, endMin: exactShift.endMin },
      lunch: { startMin: exactShift.lunchStartMin, endMin: exactShift.lunchEndMin },
      branchMatches: true,
    };
  }

  return null;
}

export function getUpcomingDates(count: number = 7, startFromIso?: string): string[] {
  let baseUtc: Date;
  if (startFromIso) {
    const [y, m, d] = startFromIso.split('-').map(Number);
    baseUtc = new Date(Date.UTC(y, m - 1, d));
  } else {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const wib = new Date(utcMs + 7 * 3600000);
    baseUtc = new Date(Date.UTC(wib.getFullYear(), wib.getMonth(), wib.getDate()));
  }

  const dates: string[] = [];
  for (let i = 0; i < count; i++) {
    const dt = new Date(baseUtc.getTime() + i * 86400000);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const d = String(dt.getUTCDate()).padStart(2, '0');
    dates.push(`${y}-${m}-${d}`);
  }
  return dates;
}

export interface SmartFallbackOption {
  nextSameDoctor?: {
    dateIso: string;
    startMin: number;
    label: string;
    doctorSlug: string;
  };
  fastestAlternativeSpecialist?: {
    doctorSlug: string;
    doctorName: string;
    dateIso: string;
    startMin: number;
    label: string;
  };
}

export function findSmartFallbacks(
  branchId: BranchId,
  treatmentSlug: TreatmentSlug,
  currentDoctorSlug: string,
  fromDateIso: string
): SmartFallbackOption {
  const treatment = getTreatmentOrDefault(treatmentSlug);
  const upcoming = getUpcomingDates(7, fromDateIso);
  const currentDoctor = DOCTORS.find((d) => d.slug === currentDoctorSlug);
  const result: SmartFallbackOption = {};

  if (currentDoctor) {
    for (const dateIso of upcoming) {
      const shiftInfo = getDoctorShiftForDate(currentDoctor, branchId, dateIso);
      if (!shiftInfo) continue;
      const booked = getDeterministicBookedIntervals(
        currentDoctor.slug,
        branchId,
        dateIso,
        shiftInfo.shift
      );
      const slots = generateAvailableSlots(
        shiftInfo.shift,
        treatment.durationMinutes,
        booked,
        undefined,
        shiftInfo.lunch
      );
      const firstAvail = slots.find((s) => s.status === 'available');
      if (firstAvail) {
        result.nextSameDoctor = {
          dateIso,
          startMin: firstAvail.startMin,
          label: firstAvail.label,
          doctorSlug: currentDoctor.slug,
        };
        break;
      }
    }
  }

  const otherDoctors = DOCTORS.filter(
    (d) =>
      d.slug !== currentDoctorSlug &&
      d.branches.includes(branchId) &&
      d.eligibleTreatments.includes(treatmentSlug)
  );

  for (const dateIso of upcoming.slice(0, 3)) {
    for (const doc of otherDoctors) {
      const shiftInfo = getDoctorShiftForDate(doc, branchId, dateIso);
      if (!shiftInfo) continue;
      const booked = getDeterministicBookedIntervals(doc.slug, branchId, dateIso, shiftInfo.shift);
      const slots = generateAvailableSlots(
        shiftInfo.shift,
        treatment.durationMinutes,
        booked,
        undefined,
        shiftInfo.lunch
      );
      const firstAvail = slots.find((s) => s.status === 'available');
      if (firstAvail) {
        result.fastestAlternativeSpecialist = {
          doctorSlug: doc.slug,
          doctorName: doc.name,
          dateIso,
          startMin: firstAvail.startMin,
          label: firstAvail.label,
        };
        break;
      }
    }
    if (result.fastestAlternativeSpecialist) break;
  }

  return result;
}

export function generateBookingCode(
  branchId: BranchId,
  dateIso: string,
  slotStartMin: number,
  patientName: string
): string {
  const branch = BRANCHES.find((b) => b.id === branchId) ?? BRANCHES[0];
  const hash = deterministicHash(`${branch.code}|${dateIso}|${slotStartMin}|${patientName}`);
  const fourDigit = String(1000 + (hash % 9000));
  return `ALB-${branch.code}-2026-${fourDigit}`;
}

export function buildIcsCalendarContent(params: {
  bookingCode: string;
  branchName: string;
  branchAddress: string;
  treatmentName: string;
  doctorName: string;
  dateIso: string;
  slotStartMin: number;
  durationMinutes: number;
}): string {
  const [y, m, d] = params.dateIso.split('-').map(Number);
  // Convert WIB (UTC+7) to UTC
  const startUtcMs =
    Date.UTC(y, m - 1, d, 0, params.slotStartMin, 0) - 7 * 3600000;
  const endUtcMs = startUtcMs + params.durationMinutes * 60000;

  const toIcsStamp = (ms: number) => {
    const dt = new Date(ms);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T${pad(
      dt.getUTCHours()
    )}${pad(dt.getUTCMinutes())}00Z`;
  };

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Alba Dental Studio//Appointment Concierge//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${params.bookingCode}@albadentalstudio.id`,
    `DTSTAMP:${toIcsStamp(Date.now())}`,
    `DTSTART:${toIcsStamp(startUtcMs)}`,
    `DTEND:${toIcsStamp(endUtcMs)}`,
    `SUMMARY:Alba Dental Studio — ${params.treatmentName}`,
    `DESCRIPTION:Booking Code: ${params.bookingCode}\\nSpecialist: ${params.doctorName}\\nBranch: ${params.branchName}\\nWhatsApp Concierge: +62 811-9400-8820`,
    `LOCATION:${params.branchName}, ${params.branchAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function buildWhatsAppBookingLink(params: {
  bookingCode: string;
  branchName: string;
  treatmentName: string;
  doctorName: string;
  dateIso: string;
  slotLabel: string;
  patientName: string;
}): string {
  const message = [
    `Halo Alba Dental Studio Concierge,`,
    `Saya telah membuat jadwal kunjungan:`,
    `• Kode Booking: ${params.bookingCode}`,
    `• Nama Pasien: ${params.patientName}`,
    `• Cabang: ${params.branchName}`,
    `• Perawatan: ${params.treatmentName}`,
    `• Dokter: ${params.doctorName}`,
    `• Tanggal & Jam: ${params.dateIso}, ${params.slotLabel}`,
    `Mohon konfirmasi kedatangan saya. Terima kasih.`,
  ].join('\n');

  return `https://wa.me/6281194008820?text=${encodeURIComponent(message)}`;
}
