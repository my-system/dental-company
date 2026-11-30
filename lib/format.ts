import { Branch, Locale } from './schemas';

export function formatIdr(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp\u00A0${formatted}`;
}

export function formatIdrRange(min: number, max: number): string {
  if (min === max) return formatIdr(min);
  return `${formatIdr(min)} – ${formatIdr(max)}`;
}

function formatCompactIdrPart(amount: number, locale: Locale): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const isWhole = Number.isInteger(millions);
    const numStr = isWhole
      ? String(millions)
      : millions.toFixed(1).replace('.', locale === 'id' ? ',' : '.');
    return `${numStr}${locale === 'id' ? 'jt' : 'M'}`;
  }
  const thousands = Math.round(amount / 1000);
  return `${thousands}${locale === 'id' ? 'rb' : 'k'}`;
}

export function formatCompactIdrRange(
  min: number,
  max: number,
  locale: Locale = 'id'
): string {
  if (min === max) {
    return `Rp\u00A0${formatCompactIdrPart(min, locale)}`;
  }
  return `Rp\u00A0${formatCompactIdrPart(min, locale)} – ${formatCompactIdrPart(max, locale)}`;
}

export function formatMinutesToWIB(minutesFromMidnight: number): string {
  const clamped = Math.max(0, Math.min(1439, Math.round(minutesFromMidnight)));
  const hh = Math.floor(clamped / 60)
    .toString()
    .padStart(2, '0');
  const mm = (clamped % 60).toString().padStart(2, '0');
  return `${hh}:${mm} WIB`;
}

export function formatMinutesShort(minutesFromMidnight: number): string {
  const clamped = Math.max(0, Math.min(1439, Math.round(minutesFromMidnight)));
  const hh = Math.floor(clamped / 60)
    .toString()
    .padStart(2, '0');
  const mm = (clamped % 60).toString().padStart(2, '0');
  return `${hh}:${mm}`;
}

export function getWibNow(referenceDate: Date = new Date()): {
  dayIndex: number;
  hour: number;
  minute: number;
  minutesFromMidnight: number;
  dateIso: string;
} {
  // WIB is UTC+7
  const utcMs = referenceDate.getTime() + referenceDate.getTimezoneOffset() * 60000;
  const wibDate = new Date(utcMs + 7 * 3600000);
  const year = wibDate.getFullYear();
  const month = String(wibDate.getMonth() + 1).padStart(2, '0');
  const day = String(wibDate.getDate()).padStart(2, '0');
  return {
    dayIndex: wibDate.getDay(),
    hour: wibDate.getHours(),
    minute: wibDate.getMinutes(),
    minutesFromMidnight: wibDate.getHours() * 60 + wibDate.getMinutes(),
    dateIso: `${year}-${month}-${day}`,
  };
}

export function getBranchLiveStatus(
  branch: Branch,
  locale: Locale,
  referenceDate: Date = new Date()
): { isOpen: boolean; label: string } {
  const wib = getWibNow(referenceDate);
  const isDayOpen = branch.openDays.includes(wib.dayIndex);
  const isHourOpen = wib.hour >= branch.openHour && wib.hour < branch.closeHour;
  const isOpen = isDayOpen && isHourOpen;

  if (isOpen) {
    const closeStr = `${String(branch.closeHour).padStart(2, '0')}:00 WIB`;
    return {
      isOpen: true,
      label: locale === 'id' ? `Buka hingga ${closeStr}` : `Open until ${closeStr}`,
    };
  }

  const openStr = `${String(branch.openHour).padStart(2, '0')}:00 WIB`;
  return {
    isOpen: false,
    label: locale === 'id' ? `Buka kembali ${openStr}` : `Reopens ${openStr}`,
  };
}

export function formatDateLabel(dateIso: string, locale: Locale): string {
  const [y, m, d] = dateIso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(date);
}
