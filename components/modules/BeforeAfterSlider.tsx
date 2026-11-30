'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { Calendar, MoveHorizontal, ShieldCheck } from 'lucide-react';
import { ClinicalCase } from '@/lib/data/cases';
import { getDoctorBySlug } from '@/lib/data/doctors';
import { getTreatmentOrDefault } from '@/lib/data/treatments';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { ClinicalImage } from '@/components/ui/ClinicalImage';

interface BeforeAfterSliderProps {
  clinicalCase: ClinicalCase;
  compact?: boolean;
  priority?: boolean;
  variant?: 'card' | 'stage';
}

export function BeforeAfterSlider({
  clinicalCase,
  compact = false,
  priority = false,
  variant = 'card',
}: BeforeAfterSliderProps) {
  const { locale, t } = useLanguage();
  const { openBookingDrawer } = useBooking();

  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const doctor = getDoctorBySlug(clinicalCase.doctorSlug);
  const treatment = getTreatmentOrDefault(clinicalCase.treatmentSlug);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(2, Math.min(98, Math.round(pct))));
    setHasInteracted(true);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setIsDragging(true);
    setHasInteracted(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic pointer events in automated browsers may not support capture
    }
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    setIsDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors for synthetic events
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setHasInteracted(true);
      setPosition((prev) => Math.max(2, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setHasInteracted(true);
      setPosition((prev) => Math.min(98, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setHasInteracted(true);
      setPosition(2);
    } else if (e.key === 'End') {
      e.preventDefault();
      setHasInteracted(true);
      setPosition(98);
    }
  };

  const applyPreset = (val: number) => {
    setHasInteracted(true);
    setPosition(val);
  };

  const comparisonSurface = (
    <div className="flex flex-col">
      {/* 60fps Clip-Path Interactive Comparison Surface */}
      <div
        ref={containerRef}
        data-testid={`before-after-slider-${clinicalCase.id}`}
        role="slider"
        tabIndex={0}
        aria-label={
          locale === 'id'
            ? `Bandingkan sebelum dan sesudah: ${t(clinicalCase.title)}`
            : `Compare before and after: ${t(clinicalCase.title)}`
        }
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={position}
        aria-valuetext={
          locale === 'id'
            ? `${position}% foto sebelum, ${100 - position}% foto sesudah`
            : `${position}% before photo, ${100 - position}% after photo`
        }
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className={`relative ${
          variant === 'stage' ? 'aspect-[4/3] sm:aspect-[16/11]' : 'aspect-[4/3]'
        } w-full select-none touch-none cursor-ew-resize overflow-hidden bg-[#F2EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D44]`}
      >
        {/* Base Layer: After */}
        <div className="absolute inset-0 pointer-events-none">
          <ClinicalImage
            src={clinicalCase.afterImage}
            alt={t(clinicalCase.afterAlt)}
            sizes={
              variant === 'stage'
                ? '(max-width: 1024px) 100vw, 60vw'
                : '(max-width: 1024px) 100vw, 50vw'
            }
            priority={priority}
            className="object-cover select-none"
          />
        </div>

        {/* Clipped Layer: Before (zero layout reflow via clip-path) */}
        <div
          className="absolute inset-0 pointer-events-none will-change-[clip-path]"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ClinicalImage
            src={clinicalCase.beforeImage}
            alt={t(clinicalCase.beforeAlt)}
            sizes={
              variant === 'stage'
                ? '(max-width: 1024px) 100vw, 60vw'
                : '(max-width: 1024px) 100vw, 50vw'
            }
            priority={priority}
            className="object-cover select-none"
          />
        </div>

        {/* Clean Before / After Corner Labels */}
        <span
          className="pointer-events-none absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-[#16211E]/75 backdrop-blur-xs text-[11px] font-medium text-[#FAF9F6] transition-opacity duration-200"
          style={{ opacity: position < 12 ? 0.35 : 1 }}
        >
          {locale === 'id' ? 'Sebelum' : 'Before'}
        </span>
        <span
          className="pointer-events-none absolute top-3.5 right-3.5 px-2.5 py-1 rounded-md bg-[#1E4D44]/85 backdrop-blur-xs text-[11px] font-medium text-[#FAF9F6] transition-opacity duration-200"
          style={{ opacity: position > 88 ? 0.35 : 1 }}
        >
          {locale === 'id' ? 'Sesudah' : 'After'}
        </span>

        {/* Subtle Interactive Drag Hint (fades out once user interacts) */}
        {!hasInteracted && (
          <span className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#16211E]/70 backdrop-blur-xs text-[11px] font-medium text-[#FAF9F6] whitespace-nowrap">
            {locale === 'id' ? 'Geser untuk membandingkan' : 'Drag handle to compare'}
          </span>
        )}

        {/* Vertical Hairline Divider + Tactile Circular Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#FAF9F6] shadow-[0_0_14px_rgba(0,0,0,0.5)]"
          style={{ left: `${position}%` }}
        >
          <div
            className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full bg-[#FAF9F6] border shadow-lg flex items-center justify-center text-[#1E4D44] transition-transform duration-150 ${
              variant === 'stage' ? 'w-12 h-12' : 'w-11 h-11'
            } ${
              isDragging
                ? 'scale-110 border-[#1E4D44] ring-4 ring-[#1E4D44]/25'
                : 'border-[#1E4D44]/30'
            }`}
          >
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Tactile Quick-Compare Bar (Before / 50-50 / After + Live Split Readout) */}
      <div className="px-4 py-2.5 bg-[#FAF9F6] border-t border-[#DFDBD2] flex items-center justify-between gap-2 text-[11px]">
        <div
          role="group"
          aria-label={locale === 'id' ? 'Preset posisi perbandingan' : 'Comparison view presets'}
          className="inline-flex items-center gap-1"
        >
          <button
            type="button"
            onClick={() => applyPreset(94)}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
              position >= 88
                ? 'bg-[#1E4D44] text-[#FAF9F6]'
                : 'text-[#43504B] hover:bg-[#F2EFE9]'
            }`}
          >
            {locale === 'id' ? 'Sebelum' : 'Before'}
          </button>
          <button
            type="button"
            onClick={() => applyPreset(50)}
            className={`px-2.5 py-1 rounded-md font-medium tabular-data transition-colors ${
              position > 12 && position < 88
                ? 'bg-white border border-[#DFDBD2] text-[#16211E]'
                : 'text-[#43504B] hover:bg-[#F2EFE9]'
            }`}
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => applyPreset(6)}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
              position <= 12
                ? 'bg-[#1E4D44] text-[#FAF9F6]'
                : 'text-[#43504B] hover:bg-[#F2EFE9]'
            }`}
          >
            {locale === 'id' ? 'Sesudah' : 'After'}
          </button>
        </div>

        <span className="tabular-data text-[#5C6662]">
          {locale === 'id' ? `Batas ${position}%` : `Split ${position}%`}
        </span>
      </div>
    </div>
  );

  if (variant === 'stage') {
    return comparisonSurface;
  }

  return (
    <article className="bg-white border border-[#DFDBD2] rounded-xl overflow-hidden flex flex-col">
      {comparisonSurface}

      {/* Ethical Clinical Metadata Card */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5C6662]">
            <span className="text-[#7D5E2A] font-medium">{t(treatment.name)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-data">{t(clinicalCase.durationLabel)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-data">{t(clinicalCase.visitsLabel)}</span>
          </div>

          <h3 className="font-editorial text-2xl text-[#16211E] mt-2 leading-snug">
            {t(clinicalCase.title)}
          </h3>

          {!compact && (
            <p className="text-sm text-[#43504B] mt-2.5 leading-relaxed">
              {t(clinicalCase.protocolSummary)}
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-[#DFDBD2] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#43504B]">
            {doctor && (
              <Link
                href={`/doctors/${doctor.slug}`}
                className="font-medium text-[#16211E] hover:text-[#1E4D44] underline underline-offset-4 decoration-[#DFDBD2]"
              >
                {doctor.name}
              </Link>
            )}
            <span className="inline-flex items-center gap-1.5 text-[#1E4D44]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {locale === 'id' ? 'Informed Consent Medis' : 'Verified Informed Consent'}
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              openBookingDrawer({
                treatmentSlug: clinicalCase.treatmentSlug,
                doctorSlug: clinicalCase.doctorSlug,
                initialStep: 1,
              })
            }
            className="w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-[#1E4D44] text-[#1E4D44] hover:bg-[#1E4D44] hover:text-[#FAF9F6] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {locale === 'id' ? 'Konsultasi Kasus Serupa' : 'Book Similar Consultation'}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
