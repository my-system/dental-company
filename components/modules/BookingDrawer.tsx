'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useBooking } from '@/components/providers/BookingContext';
import { useLanguage } from '@/components/providers/LanguageContext';
import { SmartBookingEngine } from './SmartBookingEngine';

export function BookingDrawer() {
  const { isDrawerOpen, closeBookingDrawer, prefill } = useBooking();
  const { copy } = useLanguage();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBookingDrawer();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen, closeBookingDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={copy.booking.title}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close booking drawer backdrop"
        onClick={closeBookingDrawer}
        className="fixed inset-0 bg-[#132924]/55 backdrop-blur-xs cursor-default"
      />

      {/* Drawer Sheet */}
      <div className="relative z-10 w-full max-w-2xl bg-[#FAF9F6] h-full overflow-y-auto border-l border-[#DFDBD2] shadow-2xl flex flex-col">
        <div className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#DFDBD2] px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl text-[#16211E] leading-tight">
              {copy.booking.title}
            </h2>
            <p className="text-xs text-[#5C6662] mt-0.5">{copy.booking.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={closeBookingDrawer}
            aria-label="Close booking drawer"
            className="w-11 h-11 rounded-lg border border-[#DFDBD2] bg-white text-[#16211E] hover:bg-[#F2EFE9] inline-flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex-1">
          <SmartBookingEngine
            key={JSON.stringify(prefill ?? {})}
            prefill={prefill}
            compact
            onComplete={closeBookingDrawer}
          />
        </div>
      </div>
    </div>
  );
}
