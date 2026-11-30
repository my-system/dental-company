'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { TREATMENTS } from '@/lib/data/treatments';
import { TreatmentSlug } from '@/lib/schemas';

const CONCERN_SHORTCUTS: Array<{
  id: string;
  label: { id: string; en: string };
  treatmentSlug: TreatmentSlug;
}> = [
  { id: 'toothache', label: { id: 'Sakit Gigi & Ngilu Akut', en: 'Toothache & Acute Pain' }, treatmentSlug: 'root-canal' },
  { id: 'stains', label: { id: 'Gigi Menguning & Noda Kopi', en: 'Yellowing & Coffee Stains' }, treatmentSlug: 'laser-whitening' },
  { id: 'crooked', label: { id: 'Gigi Berjejal atau Bercelah', en: 'Crowded or Gapped Teeth' }, treatmentSlug: 'clear-aligners' },
  { id: 'gums', label: { id: 'Gusi Berdarah & Karang Gigi', en: 'Bleeding Gums & Tartar' }, treatmentSlug: 'airflow-scaling' },
  { id: 'wisdom', label: { id: 'Gigi Bungsu Tumbuh Miring', en: 'Impacted Wisdom Tooth' }, treatmentSlug: 'wisdom-tooth-surgery' },
  { id: 'kids', label: { id: 'Kunjungan Pertama Anak', en: 'Gentle Kids Checkup' }, treatmentSlug: 'pediatric-dentistry' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, copy, t } = useLanguage();
  const { openBookingDrawer, openEmergencyModal } = useBooking();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const megaOpen = megaOpenPath === pathname;
  const mobileMenuOpen = mobileMenuPath === pathname;
  const isHome = pathname === '/';
  const isTransparent = isHome && !scrolled && !megaOpen && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY >= 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpenPath(null);
        setMobileMenuPath(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpenPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const navItems = [
    { href: '/doctors', label: copy.nav.doctors },
    { href: '/results', label: copy.nav.results },
    { href: '/pricing', label: copy.nav.pricing },
    { href: '/locations', label: copy.nav.locations },
    { href: '/about', label: copy.nav.about },
  ];

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        isTransparent
          ? 'bg-transparent text-[#FAF9F6]'
          : 'bg-[#FAF9F6]/95 backdrop-blur-md text-[#16211E] border-b border-[#DFDBD2]'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[76px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          className="font-editorial text-xl md:text-2xl font-medium tracking-[0.04em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D44]"
        >
          ALBA DENTAL STUDIO
        </Link>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          <button
            type="button"
            aria-expanded={megaOpen}
            aria-controls="treatments-mega-menu"
            onClick={() => setMegaOpenPath((prev) => (prev === pathname ? null : pathname))}
            className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D44] ${
              isTransparent
                ? 'text-[#FAF9F6]/90 hover:text-white'
                : pathname.startsWith('/treatments')
                  ? 'text-[#1E4D44]'
                  : 'text-[#43504B] hover:text-[#16211E]'
            }`}
          >
            <span>{copy.nav.treatments}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D44] ${
                  isTransparent
                    ? 'text-[#FAF9F6]/90 hover:text-white'
                    : active
                      ? 'text-[#1E4D44] underline underline-offset-8 decoration-[#1E4D44]/60'
                      : 'text-[#43504B] hover:text-[#16211E]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Right Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openEmergencyModal}
            className={`hidden xl:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
              isTransparent
                ? 'bg-[#A61B29]/90 text-[#FAF9F6] hover:bg-[#A61B29]'
                : 'bg-[#FEF2F2] text-[#A61B29] border border-[#A61B29]/25 hover:bg-[#FEE2E2]'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.nav.urgentPain}</span>
          </button>

          {/* Bilingual Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className={`inline-flex items-center rounded-lg p-0.5 text-xs font-medium ${
              isTransparent
                ? 'bg-white/15 border border-white/25 text-[#FAF9F6]'
                : 'bg-[#F2EFE9] border border-[#DFDBD2] text-[#43504B]'
            }`}
          >
            <button
              type="button"
              onClick={() => setLocale('id')}
              aria-pressed={locale === 'id'}
              className={`px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap min-h-[36px] ${
                locale === 'id'
                  ? isTransparent
                    ? 'bg-[#FAF9F6] text-[#16211E]'
                    : 'bg-white text-[#16211E] shadow-xs'
                  : 'hover:opacity-100 opacity-80'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap min-h-[36px] ${
                locale === 'en'
                  ? isTransparent
                    ? 'bg-[#FAF9F6] text-[#16211E]'
                    : 'bg-white text-[#16211E] shadow-xs'
                  : 'hover:opacity-100 opacity-80'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => openBookingDrawer()}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
              isTransparent
                ? 'bg-[#FAF9F6] text-[#16211E] hover:bg-white'
                : 'bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831]'
            }`}
          >
            {copy.nav.bookVisit}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuPath((prev) => (prev === pathname ? null : pathname))}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors ${
              isTransparent
                ? 'text-[#FAF9F6] hover:bg-white/10'
                : 'text-[#16211E] hover:bg-[#F2EFE9]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Structured 3-Column Desktop Mega-Menu */}
      {megaOpen && (
        <div
          id="treatments-mega-menu"
          className="hidden lg:block bg-[#FAF9F6] border-t border-[#DFDBD2] shadow-[0_24px_60px_rgba(19,41,36,0.12)]"
        >
          <div className="max-w-[1320px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
            {/* Column A: By Symptom / Concern */}
            <div className="col-span-4 border-r border-[#DFDBD2] pr-6">
              <p className="text-xs font-medium text-[#7D5E2A] mb-4">
                {copy.nav.megaByConcern}
              </p>
              <ul className="space-y-1.5">
                {CONCERN_SHORTCUTS.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/treatments/${item.treatmentSlug}`}
                      onClick={() => setMegaOpenPath(null)}
                      className="flex items-center justify-between py-2 px-3 rounded-lg text-sm text-[#16211E] hover:bg-[#F2EFE9] transition-colors"
                    >
                      <span>{t(item.label)}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5C6662]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column B: 8 Clinical Procedures */}
            <div className="col-span-5 border-r border-[#DFDBD2] pr-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-medium text-[#7D5E2A]">
                  {copy.nav.megaProcedures}
                </p>
                <Link
                  href="/treatments"
                  onClick={() => setMegaOpenPath(null)}
                  className="text-xs font-medium text-[#1E4D44] hover:underline"
                >
                  {locale === 'id' ? 'Lihat semua →' : 'View all →'}
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {TREATMENTS.map((tr) => (
                  <Link
                    key={tr.slug}
                    href={`/treatments/${tr.slug}`}
                    onClick={() => setMegaOpenPath(null)}
                    className="p-2.5 rounded-lg hover:bg-[#F2EFE9] transition-colors"
                  >
                    <p className="text-sm font-medium text-[#16211E] leading-snug">
                      {t(tr.name)}
                    </p>
                    <p className="text-xs text-[#5C6662] tabular-data mt-0.5">
                      {tr.durationMinutes} min · {tr.specialistRole}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Column C: Triage & Emergency Shortcut */}
            <div className="col-span-3 flex flex-col justify-between gap-4">
              <div className="p-5 rounded-xl bg-[#EDF4F2] border border-[#DFDBD2]">
                <p className="font-editorial text-xl text-[#16211E] leading-snug">
                  {copy.nav.megaTriageTitle}
                </p>
                <p className="text-xs text-[#43504B] mt-2 leading-relaxed">
                  {copy.nav.megaTriageDesc}
                </p>
                <Link
                  href="/#symptom-triage"
                  onClick={() => setMegaOpenPath(null)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4D44] hover:underline"
                >
                  <span>{copy.nav.megaTriageCta}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMegaOpenPath(null);
                  openEmergencyModal();
                }}
                className="w-full p-4 rounded-xl bg-[#FEF2F2] border border-[#A61B29]/25 text-left hover:bg-[#FEE2E2] transition-colors"
              >
                <p className="text-xs font-semibold text-[#A61B29] flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{copy.nav.urgentPain}</span>
                </p>
                <p className="text-xs text-[#43504B] mt-1">
                  {locale === 'id'
                    ? 'Slot prioritas hari yang sama untuk nyeri akut & bengkak.'
                    : 'Same-day priority relief slots for acute pain or swelling.'}
                </p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-t border-[#DFDBD2] max-h-[calc(100vh-4rem)] overflow-y-auto px-5 py-6 space-y-5">
          <div className="flex flex-col space-y-1">
            <Link
              href="/treatments"
              className="py-3 text-base font-medium text-[#16211E] border-b border-[#DFDBD2] min-h-[48px] flex items-center justify-between"
            >
              <span>{copy.nav.treatments}</span>
              <ArrowRight className="w-4 h-4 text-[#5C6662]" />
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-base font-medium text-[#16211E] border-b border-[#DFDBD2] min-h-[48px] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-[#5C6662]" />
              </Link>
            ))}
            <Link
              href="/book"
              className="py-3 text-base font-medium text-[#1E4D44] border-b border-[#DFDBD2] min-h-[48px] flex items-center justify-between"
            >
              <span>{copy.nav.bookVisit}</span>
              <ArrowRight className="w-4 h-4 text-[#1E4D44]" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuPath(null);
              openEmergencyModal();
            }}
            className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-[#FEF2F2] border border-[#A61B29]/25 text-[#A61B29] text-sm font-medium flex items-center justify-center gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.nav.urgentPain}</span>
          </button>
        </div>
      )}
    </header>
  );
}
