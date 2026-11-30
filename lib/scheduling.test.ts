import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildIcsCalendarContent,
  findSmartFallbacks,
  generateAvailableSlots,
  generateBookingCode,
  STERILIZATION_BUFFER_MIN,
} from './scheduling';
import { AppointmentBookingSchema } from './schemas';

test('generateAvailableSlots enforces exact 15-minute Class-B sterilization buffer against booked blocks', () => {
  // Shift 09:00 (540) to 12:00 (720), treatment 45m => total block 60m.
  // Booked interval: 10:00 (600) to 11:00 (660).
  const slots = generateAvailableSlots(
    { startMin: 540, endMin: 720 },
    45,
    [{ startMin: 600, endMin: 660 }]
  );

  // 09:00 + 45m + 15m buffer = 10:00 -> touches 600 cleanly (no overlap) -> available
  const slot0900 = slots.find((s) => s.startMin === 540);
  assert.equal(slot0900?.status, 'available');

  // 09:15 + 45m + 15m buffer = 10:15 -> overlaps [600, 660) -> booked
  const slot0915 = slots.find((s) => s.startMin === 555);
  assert.equal(slot0915?.status, 'booked');

  // 11:00 (660) + 45m = 11:45 <= 12:00 -> available
  const slot1100 = slots.find((s) => s.startMin === 660);
  assert.equal(slot1100?.status, 'available');
  assert.equal(STERILIZATION_BUFFER_MIN, 15);
});

test('generateAvailableSlots enforces +60 minute lead time when currentTimeMin is passed', () => {
  const slots = generateAvailableSlots(
    { startMin: 540, endMin: 720 },
    30,
    [],
    570 // 09:30 WIB => earliest allowed is 10:30 (630)
  );

  assert.ok(slots.every((s) => s.startMin >= 630));
  assert.equal(slots[0].startMin, 630);
});

test('findSmartFallbacks returns next available same-doctor slot and alternative specialist', () => {
  const fallbacks = findSmartFallbacks(
    'senopati',
    'airflow-scaling',
    'drg-bagas-santoso',
    '2026-12-01'
  );
  assert.ok(fallbacks.nextSameDoctor);
  assert.ok(fallbacks.fastestAlternativeSpecialist);
  assert.notEqual(fallbacks.fastestAlternativeSpecialist?.doctorSlug, 'drg-bagas-santoso');
});

test('booking code format and RFC 5545 .ics export convert WIB to UTC accurately', () => {
  const code = generateBookingCode('senopati', '2026-12-05', 615, 'Budi Santoso');
  assert.match(code, /^ALB-SNP-2026-\d{4}$/);

  const ics = buildIcsCalendarContent({
    bookingCode: code,
    branchName: 'Alba Senopati Flagship',
    branchAddress: 'Jl. Senopati No. 48, Jakarta Selatan',
    treatmentName: 'Scaling AirFlow Tanpa Ngilu',
    doctorName: 'drg. Bagas Santoso, Sp.Perio',
    dateIso: '2026-12-05',
    slotStartMin: 615, // 10:15 WIB = 03:15 UTC
    durationMinutes: 45, // ends 11:00 WIB = 04:00 UTC
  });

  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('DTSTART:20261205T031500Z'));
  assert.ok(ics.includes('DTEND:20261205T040000Z'));
  assert.ok(ics.includes(code));
});

test('AppointmentBookingSchema validates Indonesian phone format, UU PDP consent, and pediatric guardian', () => {
  const invalid = AppointmentBookingSchema.safeParse({
    branchId: 'senopati',
    treatmentSlug: 'pediatric-dentistry',
    doctorSlug: 'drg-clarissa-putri',
    dateIso: '2026-12-05',
    slotStartMin: 600,
    patientName: 'Mateo',
    patientPhone: '12345',
    patientEmail: 'bad-email',
    isPediatricPatient: true,
    guardianName: '',
    uuPdpConsent: false,
  });
  assert.equal(invalid.success, false);

  const valid = AppointmentBookingSchema.safeParse({
    branchId: 'pondok-indah',
    treatmentSlug: 'pediatric-dentistry',
    doctorSlug: 'drg-clarissa-putri',
    dateIso: '2026-12-05',
    slotStartMin: 600,
    patientName: 'Mateo Wijaya',
    patientPhone: '081234567890',
    patientEmail: 'parent@example.com',
    isPediatricPatient: true,
    guardianName: 'Sarah Wijaya',
    comfortPreferences: ['Tell-Show-Do'],
    uuPdpConsent: true,
  });
  assert.equal(valid.success, true);
});
