'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, Calendar, MessageCircle, Phone, X } from 'lucide-react';
import { useBooking } from '@/components/providers/BookingContext';
import { useLanguage } from '@/components/providers/LanguageContext';

export function EmergencyModal() {
  const { isEmergencyOpen, closeEmergencyModal, openBookingDrawer } = useBooking();
  const { locale } = useLanguage();

  useEffect(() => {
    if (!isEmergencyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEmergencyModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEmergencyOpen, closeEmergencyModal]);

  if (!isEmergencyOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={locale === 'id' ? 'Jalur Cepat Sakit Gigi Darurat' : 'Same-Day Dental Emergency Fast-Track'}
    >
      <button
        type="button"
        aria-label="Close emergency modal backdrop"
        onClick={closeEmergencyModal}
        className="fixed inset-0 bg-[#132924]/60 backdrop-blur-xs cursor-default"
      />
      <div className="relative z-10 w-full max-w-lg rounded-xl bg-[#FAF9F6] border border-[#DFDBD2] shadow-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-[#A61B29] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-[#A61B29]">
                {locale === 'id' ? 'Prioritas Hari yang Sama' : 'Same-Day Relief Priority'}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#16211E] mt-0.5">
                {locale === 'id'
                  ? 'Sakit Gigi Akut atau Bengkak?'
                  : 'Acute Toothache or Swelling?'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={closeEmergencyModal}
            aria-label="Close emergency dialog"
            className="w-10 h-10 rounded-lg border border-[#DFDBD2] bg-white inline-flex items-center justify-center text-[#16211E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#43504B] leading-relaxed">
          {locale === 'id'
            ? 'Keempat studio kami menyisihkan blok jadwal darurat setiap hari untuk nyeri berdenyut, gusi bengkak, gigi bungsu akut, atau gigi patah. Tidak perlu menunggu berhari-hari.'
            : 'All 4 studios reserve dedicated daily relief blocks for throbbing pain, gum swelling, impacted wisdom teeth, or dental trauma. No multi-day waits.'}
        </p>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() =>
              openBookingDrawer({
                treatmentSlug: 'root-canal',
                doctorSlug: 'drg-laras-wijaya',
                isEmergency: true,
                triageNotes: 'Same-Day Emergency Toothache Fast-Track',
                initialStep: 1,
              })
            }
            className="w-full min-h-[50px] px-4 py-3 rounded-lg bg-[#A61B29] text-white hover:bg-[#8A1421] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {locale === 'id'
                ? 'Ambil Slot Darurat Terdekat Sekarang'
                : 'Reserve Earliest Emergency Slot Now'}
            </span>
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:+622150918820"
              className="min-h-[48px] px-4 py-2.5 rounded-lg border border-[#DFDBD2] bg-white hover:border-[#1E4D44] text-sm font-medium text-[#16211E] inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#1E4D44]" aria-hidden="true" />
              <span className="tabular-data">(021) 5091-8820</span>
            </a>
            <a
              href="https://wa.me/6281194008820?text=DARURAT%20-%20Saya%20mengalami%20nyeri%20gigi%20akut%20dan%20membutuhkan%20slot%20hari%20ini."
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-4 py-2.5 rounded-lg border border-[#1E4D44] bg-[#EDF4F2] text-sm font-medium text-[#1E4D44] inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Darurat</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
