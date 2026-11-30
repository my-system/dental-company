'use client';

import React from 'react';
import { Clock, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SmartBookingEngine } from '@/components/modules/SmartBookingEngine';

export function BookView() {
  const { locale, copy } = useLanguage();
  const { prefill } = useBooking();

  return (
    <div className="pt-24 md:pt-28 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs
            items={[
              { label: locale === 'id' ? 'Beranda' : 'Home', href: '/' },
              { label: copy.nav.bookVisit },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#7D5E2A] mb-2">
              {locale === 'id' ? 'Reservasi Multi-Cabang Langsung' : 'Live Multi-Branch Scheduling'}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl text-[#16211E] leading-[1.08]">
              {copy.booking.title}
            </h1>
            <p className="mt-3 text-base text-[#43504B] leading-relaxed">
              {copy.booking.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white border border-[#DFDBD2] rounded-xl p-6 sm:p-8">
            <SmartBookingEngine key={JSON.stringify(prefill ?? {})} prefill={prefill} />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-[#DFDBD2] rounded-xl p-6 space-y-4">
              <h2 className="font-editorial text-2xl text-[#16211E]">
                {locale === 'id' ? 'Jaminan Kunjungan Tenang' : 'Our Calm Visit Assurance'}
              </h2>
              <ul className="space-y-3 text-sm text-[#43504B]">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#1E4D44] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    {locale === 'id'
                      ? 'Jeda sterilisasi vakum Class-B 15 menit dikunci otomatis sebelum giliran Anda.'
                      : '15-minute Class-B sterilization turnaround locked automatically prior to your slot.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#1E4D44] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    {locale === 'id'
                      ? 'Reschedule gratis hingga 4 jam sebelum jadwal kunjungan tanpa penalti.'
                      : 'Complimentary rescheduling up to 4 hours before your visit with zero penalty.'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-[#EDF4F2] border border-[#1E4D44]/20 rounded-xl p-6 space-y-4">
              <h2 className="text-sm font-semibold text-[#16211E]">
                {locale === 'id' ? 'Butuh Bantuan Concierge?' : 'Prefer Concierge Assistance?'}
              </h2>
              <p className="text-xs text-[#43504B] leading-relaxed">
                {locale === 'id'
                  ? 'Tim Patient Concierge kami siap membantu memilih dokter, mengecek manfaat asuransi, atau mengatur slot darurat hari yang sama.'
                  : 'Our Patient Concierge team can verify insurance benefits, match specialists, or arrange same-day urgent care.'}
              </p>
              <div className="space-y-2.5">
                <a
                  href="https://wa.me/6281194008820?text=Halo%20Alba%20Dental%20Studio%2C%20mohon%20bantuan%20untuk%20menjadwalkan%20kunjungan."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#1E4D44] text-[#FAF9F6] text-xs font-medium inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp +62 811-9400-8820</span>
                </a>
                <a
                  href="tel:+622150918820"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-lg border border-[#1E4D44] bg-white text-[#1E4D44] text-xs font-medium inline-flex items-center justify-center gap-2 tabular-data"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>(021) 5091-8820</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
