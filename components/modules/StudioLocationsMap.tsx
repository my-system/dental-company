'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import {
  Calendar,
  Car,
  Clock,
  ExternalLink,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { BRANCHES } from '@/lib/data/branches';
import { Branch, BranchId } from '@/lib/schemas';
import { getBranchLiveStatus } from '@/lib/format';
import { useLanguage } from '@/components/providers/LanguageContext';

interface StudioLocationsMapProps {
  selectedBranch: 'all' | BranchId;
  onSelectBranch: (branch: 'all' | BranchId) => void;
  onBookBranch: (branchId: BranchId) => void;
}

function createPinIcon(branch: Branch, isActive: boolean): L.DivIcon {
  const bg = isActive ? '#1E4D44' : '#FFFFFF';
  const color = isActive ? '#FAF9F6' : '#16211E';
  const border = isActive ? '#132924' : '#DFDBD2';
  const dotBg = isActive ? '#C5A876' : '#1E4D44';
  const shadow = isActive
    ? '0 10px 26px rgba(19, 41, 36, 0.34), 0 0 0 5px rgba(30, 77, 68, 0.16)'
    : '0 6px 18px rgba(19, 41, 36, 0.14)';

  return L.divIcon({
    className: 'alba-custom-pin',
    iconSize: [132, 42],
    iconAnchor: [66, 42],
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;pointer-events:auto;">
        <div style="
          display:inline-flex;
          align-items:center;
          gap:6px;
          padding:6px 11px;
          border-radius:9999px;
          background:${bg};
          color:${color};
          border:1px solid ${border};
          box-shadow:${shadow};
          font-family:'Plus Jakarta Sans',system-ui,sans-serif;
          font-size:12px;
          font-weight:600;
          line-height:1;
          white-space:nowrap;
          transition:transform 180ms ease;
          transform:${isActive ? 'scale(1.06)' : 'scale(1)'};
        ">
          <span style="width:7px;height:7px;border-radius:9999px;background:${dotBg};display:inline-block;flex-shrink:0;"></span>
          <span>${branch.shortName}</span>
        </div>
        <div style="
          width:0;
          height:0;
          border-left:6px solid transparent;
          border-right:6px solid transparent;
          border-top:7px solid ${bg};
          margin-top:-1px;
          filter:drop-shadow(0 2px 2px rgba(19,41,36,0.16));
        "></div>
      </div>
    `,
  });
}

export function StudioLocationsMap({
  selectedBranch,
  onSelectBranch,
  onBookBranch,
}: StudioLocationsMapProps) {
  const { locale, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const onSelectRef = useRef(onSelectBranch);

  useEffect(() => {
    onSelectRef.current = onSelectBranch;
  }, [onSelectBranch]);

  // Mount Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [-6.245, 106.755],
      zoom: 11,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const bounds = L.latLngBounds(
      BRANCHES.map((b) => [b.coordinates.lat, b.coordinates.lng] as [number, number])
    );

    BRANCHES.forEach((branch) => {
      const marker = L.marker([branch.coordinates.lat, branch.coordinates.lng], {
        icon: createPinIcon(branch, false),
        title: branch.name,
        alt: branch.name,
      }).addTo(map);

      marker.on('click', () => {
        onSelectRef.current(branch.id);
      });

      markersRef.current[branch.id] = marker;
    });

    map.fitBounds(bounds, { padding: [52, 52], maxZoom: 12 });
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Synchronize active marker styles and viewport bounds/flyTo with selectedBranch
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    BRANCHES.forEach((branch) => {
      const marker = markersRef.current[branch.id];
      if (!marker) return;
      const isActive = selectedBranch === branch.id;
      marker.setIcon(createPinIcon(branch, isActive));
      marker.setZIndexOffset(isActive ? 500 : 100);
    });

    if (selectedBranch === 'all') {
      const bounds = L.latLngBounds(
        BRANCHES.map((b) => [b.coordinates.lat, b.coordinates.lng] as [number, number])
      );
      map.fitBounds(bounds, { padding: [52, 52], maxZoom: 12, animate: true });
    } else {
      const activeBranch = BRANCHES.find((b) => b.id === selectedBranch);
      if (activeBranch) {
        map.flyTo(
          [activeBranch.coordinates.lat, activeBranch.coordinates.lng],
          15,
          { duration: 0.7 }
        );
      }
    }
  }, [selectedBranch]);

  const focusedBranch =
    selectedBranch === 'all'
      ? null
      : BRANCHES.find((b) => b.id === selectedBranch) ?? null;

  return (
    <section
      aria-label={
        locale === 'id'
          ? 'Peta interaktif 4 lokasi cabang Alba Dental Studio'
          : 'Interactive map of 4 Alba Dental Studio branches'
      }
      className="bg-white border border-[#DFDBD2] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
    >
      {/* Interactive Leaflet Map Surface */}
      <div className="lg:col-span-8 relative z-0 alba-leaflet-map bg-[#EDF4F2] h-[360px] sm:h-[430px]">
        <div
          ref={containerRef}
          data-testid="studio-locations-map"
          className="w-full h-full"
        />

        {/* Subtle Top-Right Reset View Chip when zoomed into one branch */}
        {focusedBranch && (
          <button
            type="button"
            onClick={() => onSelectBranch('all')}
            className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FAF9F6]/95 backdrop-blur-sm border border-[#DFDBD2] text-xs font-medium text-[#16211E] hover:border-[#1E4D44] hover:text-[#1E4D44] shadow-sm transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale === 'id' ? 'Lihat Semua 4 Cabang' : 'Show All 4 Studios'}</span>
          </button>
        )}
      </div>

      {/* Synchronized Branch Pin Inspector Panel */}
      <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#DFDBD2] bg-[#FAF9F6] p-5 sm:p-6 flex flex-col justify-between gap-5">
        {focusedBranch ? (
          (() => {
            const live = getBranchLiveStatus(focusedBranch, locale);
            return (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#7D5E2A] uppercase tracking-wider">
                    {focusedBranch.city}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      live.isOpen ? 'text-[#166534]' : 'text-[#5C6662]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{live.label}</span>
                  </span>
                </div>

                <div>
                  <h2 className="font-editorial text-2xl sm:text-[28px] text-[#16211E] leading-tight">
                    {focusedBranch.name}
                  </h2>
                  <p className="mt-2 text-xs text-[#43504B] leading-relaxed flex items-start gap-2">
                    <MapPin
                      className="w-3.5 h-3.5 text-[#1E4D44] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{focusedBranch.address}</span>
                  </p>
                </div>

                <div className="rounded-xl bg-white border border-[#DFDBD2] p-3.5 space-y-2 text-xs text-[#43504B]">
                  <p className="flex items-start gap-2">
                    <Car
                      className="w-3.5 h-3.5 text-[#1E4D44] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{t(focusedBranch.parkingNote)}</span>
                  </p>
                  <p className="tabular-data text-[11px] text-[#5C6662] pt-1 border-t border-[#DFDBD2]">
                    {focusedBranch.coordinates.lat.toFixed(4)}° S,{' '}
                    {focusedBranch.coordinates.lng.toFixed(4)}° E · {focusedBranch.phone}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onBookBranch(focusedBranch.id)}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {locale === 'id'
                        ? `Booking di ${focusedBranch.shortName}`
                        : `Book at ${focusedBranch.shortName}`}
                    </span>
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${focusedBranch.mapsQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-[#DFDBD2] bg-white text-[#16211E] hover:border-[#1E4D44] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>
                      {locale === 'id' ? 'Buka Petunjuk Arah' : 'Open Directions'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })()
        ) : (
          <div className="space-y-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7D5E2A]">
                {locale === 'id' ? 'Peta Jaringan Studio' : 'Studio Network Map'}
              </p>
              <h2 className="font-editorial text-2xl text-[#16211E] leading-snug mt-1">
                {locale === 'id'
                  ? 'Jakarta Selatan, Pusat & BSD City'
                  : 'South Jakarta, Central & BSD City'}
              </h2>
              <p className="text-xs text-[#43504B] mt-1">
                {locale === 'id'
                  ? 'Klik pin di peta atau pilih cabang di bawah untuk memfokuskan lokasi.'
                  : 'Click any pin on the map or select a branch below to zoom in.'}
              </p>
            </div>

            <div className="space-y-2">
              {BRANCHES.map((branch) => {
                const live = getBranchLiveStatus(branch, locale);
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => onSelectBranch(branch.id)}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg bg-white border border-[#DFDBD2] hover:border-[#1E4D44] transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#16211E] truncate">
                        {branch.name}
                      </p>
                      <p className="text-[11px] text-[#5C6662] truncate">
                        {branch.city} · {live.label}
                      </p>
                    </div>
                    <MapPin
                      className="w-4 h-4 text-[#1E4D44] shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <p className="text-[11px] text-[#5C6662] leading-relaxed border-t border-[#DFDBD2] pt-3">
          {locale === 'id'
            ? 'Semua cabang dilengkapi parkir nyaman, pemindai 3D iTero, dan standar sterilisasi Class-B.'
            : 'Every studio offers effortless parking, 3D iTero scanning, and EN 13060 Class-B sterilization.'}
        </p>
      </div>
    </section>
  );
}
