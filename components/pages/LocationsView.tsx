'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  Calendar,
  Car,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  Train,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { BRANCHES } from '@/lib/data/branches';
import { DOCTORS } from '@/lib/data/doctors';
import { getBranchLiveStatus } from '@/lib/format';
import { BranchId } from '@/lib/schemas';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ClinicalImage } from '@/components/ui/ClinicalImage';

const StudioLocationsMap = dynamic(
  () => import('@/components/modules/StudioLocationsMap').then((m) => m.StudioLocationsMap),
  {
    ssr: false,
    loading: () => (
      <div className="bg-white border border-[#DFDBD2] rounded-xl h-[360px] sm:h-[430px] flex items-center justify-center text-sm text-[#5C6662]">
        Memuat peta lokasi studio...
      </div>
    ),
  }
);

export function LocationsView() {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer } = useBooking();
  const [selectedBranch, setSelectedBranch] = useState<'all' | BranchId>('all');

  const visibleBranches =
    selectedBranch === 'all'
      ? BRANCHES
      : BRANCHES.filter((b) => b.id === selectedBranch);

  return (
    <div className="pt-24 md:pt-28 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs
            items={[
              { label: locale === 'id' ? 'Beranda' : 'Home', href: '/' },
              { label: copy.nav.locations },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#7D5E2A] mb-2">
              {locale === 'id' ? '4 Cabang Klinik Utama' : '4 Accredited Urban Studios'}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#16211E]">
              {locale === 'id'
                ? 'Lokasi Studio, Fasilitas 3D & Jam Operasional Langsung'
                : 'Studio Locations, 3D Facilities & Live Opening Hours'}
            </h1>
            <p className="mt-4 text-base text-[#43504B] leading-relaxed">
              {locale === 'id'
                ? 'Seluruh cabang beroperasi dengan standar sterilisasi Class-B yang sama, parkir nyaman, dan tarif seragam.'
                : 'Every branch maintains identical EN 13060 Class-B sterilization protocols, effortless parking, and uniform transparent pricing.'}
            </p>
          </div>
        </div>

        {/* Branch Switcher Tabs */}
        <div
          role="group"
          aria-label={locale === 'id' ? 'Pilih cabang' : 'Filter studio branch'}
          className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-lg bg-[#F2EFE9] border border-[#DFDBD2]"
        >
          <button
            type="button"
            aria-pressed={selectedBranch === 'all'}
            onClick={() => setSelectedBranch('all')}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium min-h-[44px] whitespace-nowrap transition-colors ${
              selectedBranch === 'all'
                ? 'bg-white text-[#16211E] shadow-xs'
                : 'text-[#43504B] hover:text-[#16211E]'
            }`}
          >
            {locale === 'id' ? 'Semua Cabang (4)' : 'All Studios (4)'}
          </button>
          {BRANCHES.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={selectedBranch === b.id}
              onClick={() => setSelectedBranch(b.id)}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium min-h-[44px] whitespace-nowrap transition-colors ${
                selectedBranch === b.id
                  ? 'bg-white text-[#16211E] shadow-xs'
                  : 'text-[#43504B] hover:text-[#16211E]'
              }`}
            >
              {b.shortName}
            </button>
          ))}
        </div>

        {/* Interactive Leaflet Studio Map */}
        <StudioLocationsMap
          selectedBranch={selectedBranch}
          onSelectBranch={setSelectedBranch}
          onBookBranch={(branchId) =>
            openBookingDrawer({
              branchId,
              initialStep: 2,
            })
          }
        />

        {/* Expanded Branch Cards */}
        <div className="space-y-8">
          {visibleBranches.map((branch) => {
            const live = getBranchLiveStatus(branch, locale);
            const residentDoctors = DOCTORS.filter((d) => d.branches.includes(branch.id));
            return (
              <article
                id={branch.id}
                key={branch.id}
                className="bg-white border border-[#DFDBD2] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] bg-[#F2EFE9]">
                  <ClinicalImage
                    src={branch.image}
                    alt={branch.name}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          live.isOpen ? 'text-[#166534]' : 'text-[#5C6662]'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{live.label}</span>
                      </span>
                      <span className="tabular-data text-[#5C6662]">
                        Izin Klinik: {branch.sipClinicCode}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-editorial text-3xl text-[#16211E]">{branch.name}</h2>
                      <p className="text-sm text-[#43504B] mt-1.5 flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#5C6662] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{branch.address}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#43504B] pt-2">
                      <p className="flex items-start gap-2">
                        <Car className="w-4 h-4 text-[#1E4D44] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{t(branch.parkingNote)}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Train className="w-4 h-4 text-[#1E4D44] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{t(branch.transitNote)}</span>
                      </p>
                      <p className="flex items-center gap-2 tabular-data">
                        <Clock className="w-4 h-4 text-[#1E4D44] shrink-0" aria-hidden="true" />
                        <span>{t(branch.hoursLabel)}</span>
                      </p>
                      <p className="flex items-center gap-2 tabular-data">
                        <Phone className="w-4 h-4 text-[#1E4D44] shrink-0" aria-hidden="true" />
                        <span>{branch.phone}</span>
                      </p>
                    </div>

                    {/* Facilities Unboxed Line */}
                    <div className="pt-3 border-t border-[#DFDBD2] text-xs text-[#43504B]">
                      <span className="font-semibold text-[#16211E] mr-2 inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#1E4D44]" aria-hidden="true" />
                        {locale === 'id' ? 'Fasilitas:' : 'Facilities:'}
                      </span>
                      <span>{branch.facilities.join(' · ')}</span>
                    </div>

                    {/* Resident Specialists */}
                    <div className="text-xs text-[#43504B]">
                      <span className="font-semibold text-[#16211E] mr-2">
                        {locale === 'id' ? 'Spesialis di cabang ini:' : 'Resident specialists:'}
                      </span>
                      {residentDoctors.map((doc, i) => (
                        <React.Fragment key={doc.slug}>
                          {i > 0 && <span aria-hidden="true"> · </span>}
                          <Link
                            href={`/doctors/${doc.slug}`}
                            className="text-[#1E4D44] hover:underline"
                          >
                            {doc.name}
                          </Link>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#DFDBD2] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openBookingDrawer({
                          branchId: branch.id,
                          initialStep: 2,
                        })
                      }
                      className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center gap-2 transition-colors"
                    >
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {locale === 'id'
                          ? `Booking di ${branch.shortName}`
                          : `Book at ${branch.shortName}`}
                      </span>
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${branch.mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-4 py-2.5 rounded-lg border border-[#DFDBD2] text-[#16211E] hover:border-[#1E4D44] text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{locale === 'id' ? 'Petunjuk Arah' : 'Get Directions'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
