'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { BRANCHES } from '@/lib/data/branches';
import { TREATMENTS } from '@/lib/data/treatments';

export function SiteFooter() {
  const { locale, copy, t } = useLanguage();

  return (
    <footer className="bg-[#132924] text-[#FAF9F6] pt-16 pb-28 md:pb-12 border-t border-[#1E4D44]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand & Identity */}
          <div className="lg:col-span-3 space-y-4">
            <Link href="/" className="font-editorial text-2xl tracking-[0.04em] text-[#FAF9F6] inline-block">
              ALBA DENTAL STUDIO
            </Link>
            <p className="text-sm text-[#FAF9F6]/75 leading-relaxed">
              {copy.tagline}
            </p>
            <p className="text-xs text-[#C5A876] tracking-wide">
              PT Alba Medika Estetika
            </p>
            <div className="pt-2 space-y-2 text-sm text-[#FAF9F6]/85">
              <a
                href="tel:+622150918820"
                className="flex items-center gap-2 hover:text-[#C5A876] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C5A876]" aria-hidden="true" />
                <span className="tabular-data">(021) 5091-8820</span>
              </a>
              <a
                href="https://wa.me/6281194008820"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#C5A876] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A876]" aria-hidden="true" />
                <span className="tabular-data">+62 811-9400-8820</span>
              </a>
            </div>
          </div>

          {/* Column 1: Treatments */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold text-[#C5A876] tracking-wider uppercase mb-4">
              {copy.footer.colTreatments}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FAF9F6]/80">
              {TREATMENTS.map((tr) => (
                <li key={tr.slug}>
                  <Link
                    href={`/treatments/${tr.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {t(tr.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Studio & Credentials */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold text-[#C5A876] tracking-wider uppercase mb-4">
              {copy.footer.colStudio}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FAF9F6]/80">
              <li>
                <Link href="/doctors" className="hover:text-white transition-colors">
                  {copy.nav.doctors}
                </Link>
              </li>
              <li>
                <Link href="/results" className="hover:text-white transition-colors">
                  {copy.nav.results}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  {copy.nav.pricing}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {copy.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-white transition-colors">
                  {copy.nav.bookVisit}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: 4 Urban Branches */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold text-[#C5A876] tracking-wider uppercase mb-4">
              {copy.footer.colBranches}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BRANCHES.map((branch) => (
                <Link
                  key={branch.id}
                  href={`/locations#${branch.id}`}
                  className="block p-3.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#C5A876]/50 transition-colors"
                >
                  <p className="text-sm font-medium text-[#FAF9F6]">{branch.shortName}</p>
                  <p className="text-xs text-[#FAF9F6]/70 mt-1">{t(branch.hoursLabel)}</p>
                  <p className="text-[11px] text-[#C5A876]/90 tabular-data mt-1.5">
                    SIP {branch.sipClinicCode}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Indonesian Healthcare Regulatory Compliance Strip */}
        <div className="py-6 border-b border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAF9F6]/80">
          <span className="inline-flex items-center gap-1.5 text-[#C5A876] font-medium">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Akreditasi Paripurna Kemenkes RI</span>
          </span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span>Izin Operasional Klinik Utama</span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span>Anggota PDGI & Kolegium Spesialis</span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span>Rekam Medis Elektronik SATUSEHAT</span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span>Kepatuhan UU PDP No. 27/2022</span>
        </div>

        {/* Clinical Disclaimer & Copyright */}
        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#FAF9F6]/65 leading-relaxed">
          <p className="max-w-3xl">{copy.footer.disclaimer}</p>
          <p className="shrink-0">
            {locale === 'id' ? copy.footer.copyright : copy.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
