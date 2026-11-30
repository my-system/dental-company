'use client';

import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';

export function MobileThumbBar() {
  const { copy } = useLanguage();
  const { openBookingDrawer } = useBooking();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-[#DFDBD2] px-3 py-2">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href="https://wa.me/6281194008820?text=Halo%20Alba%20Dental%20Studio%2C%20saya%20ingin%20berkonsultasi%20jadwal%20kunjungan."
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] px-3 rounded-lg border border-[#1E4D44] text-[#1E4D44] bg-white text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openBookingDrawer()}
          className="min-h-[48px] px-3 rounded-lg bg-[#1E4D44] text-[#FAF9F6] text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.nav.bookVisit}</span>
        </button>
      </div>
    </div>
  );
}
