'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calendar, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageContext';
import { useBooking } from '@/components/providers/BookingContext';
import { DOCTORS } from '@/lib/data/doctors';
import { BRANCHES, getBranchById } from '@/lib/data/branches';
import { BranchId } from '@/lib/schemas';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ClinicalImage } from '@/components/ui/ClinicalImage';

const SPECIALTIES = ['All', 'Sp.Pros', 'Sp.Ort', 'Sp.KG', 'Sp.B.M.M.', 'Sp.KGA', 'Sp.Perio'] as const;

export function DoctorsView() {
  const { locale, copy, t } = useLanguage();
  const { openBookingDrawer } = useBooking();

  const [specialty, setSpecialty] = useState<(typeof SPECIALTIES)[number]>('All');
  const [branchFilter, setBranchFilter] = useState<'all' | BranchId>('all');

  const filtered = useMemo(() => {
    return DOCTORS.filter((doc) => {
      if (specialty !== 'All' && doc.specialtyCode !== specialty) return false;
      if (branchFilter !== 'all' && !doc.branches.includes(branchFilter)) return false;
      return true;
    });
  }, [specialty, branchFilter]);

  return (
    <div className="pt-24 md:pt-28 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs
            items={[
              { label: locale === 'id' ? 'Beranda' : 'Home', href: '/' },
              { label: copy.nav.doctors },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#7D5E2A] mb-2">
              {locale === 'id' ? 'Kredensial Terverifikasi PDGI & Kolegium' : 'Verified PDGI & Specialist Credentials'}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#16211E]">
              {locale === 'id'
                ? 'Tim Dokter Gigi Spesialis Alba Dental Studio'
                : 'Meet Our Verified Specialist Dental Team'}
            </h1>
            <p className="mt-4 text-base text-[#43504B] leading-relaxed">
              {locale === 'id'
                ? 'Seluruh dokter spesialis kami memiliki STR aktif Konsil Kedokteran Indonesia serta SIP resmi di setiap cabang praktik.'
                : 'Every specialist holds an active Indonesian Medical Council STR registration and branch-specific SIP practice license.'}
            </p>
          </div>
        </div>

        {/* Multi-Filter Bar */}
        <div className="bg-white border border-[#DFDBD2] rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="group"
            aria-label={locale === 'id' ? 'Filter spesialisasi' : 'Filter by specialty'}
            className="flex flex-wrap gap-1.5"
          >
            {SPECIALTIES.map((sp) => (
              <button
                key={sp}
                type="button"
                aria-pressed={specialty === sp}
                onClick={() => setSpecialty(sp)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors min-h-[42px] whitespace-nowrap ${
                  specialty === sp
                    ? 'bg-[#1E4D44] text-[#FAF9F6]'
                    : 'bg-[#FAF9F6] border border-[#DFDBD2] text-[#43504B] hover:border-[#969086]'
                }`}
              >
                {sp === 'All' ? (locale === 'id' ? 'Semua Spesialis' : 'All Specialties') : sp}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="doctor-branch-filter" className="text-xs font-medium text-[#5C6662] whitespace-nowrap">
              {locale === 'id' ? 'Cabang:' : 'Branch:'}
            </label>
            <select
              id="doctor-branch-filter"
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value as 'all' | BranchId)}
              className="min-h-[44px] px-3.5 rounded-lg border border-[#DFDBD2] bg-[#FAF9F6] text-sm text-[#16211E] focus:outline-none focus:border-[#1E4D44]"
            >
              <option value="all">{locale === 'id' ? 'Semua 4 Cabang' : 'All 4 Branches'}</option>
              {BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.shortName}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Doctor Grid */}
        {filtered.length === 0 ? (
          <div className="p-10 rounded-xl bg-white border border-[#DFDBD2] text-center space-y-3">
            <p className="text-base text-[#43504B]">
              {locale === 'id'
                ? 'Tidak ada dokter dengan kombinasi spesialisasi dan cabang tersebut.'
                : 'No specialists match this specialty and branch combination.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSpecialty('All');
                setBranchFilter('all');
              }}
              className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1E4D44] text-white text-sm font-medium"
            >
              {locale === 'id' ? 'Reset Filter' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((doc) => (
              <article
                key={doc.slug}
                className="bg-white border border-[#DFDBD2] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <Link href={`/doctors/${doc.slug}`} className="block relative aspect-[3/4] bg-[#F2EFE9]">
                    <ClinicalImage
                      src={doc.image}
                      alt={doc.name}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top"
                    />
                  </Link>
                  <div className="p-6 space-y-2.5">
                    <p className="text-xs font-medium text-[#7D5E2A]">
                      {doc.specialtyCode} · {doc.college}
                    </p>
                    <h2 className="font-editorial text-2xl text-[#16211E] leading-snug">
                      <Link href={`/doctors/${doc.slug}`} className="hover:text-[#1E4D44]">
                        {doc.name}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#43504B]">{t(doc.specialtyName)}</p>

                    <div className="pt-2 space-y-1 text-xs text-[#5C6662]">
                      <p className="tabular-data">STR {doc.strNumber}</p>
                      <p>
                        {doc.education} · {doc.experienceYears} {locale === 'id' ? 'Tahun' : 'Years'} · {doc.languages.join(' / ')}
                      </p>
                      <p className="text-[#16211E] font-medium">
                        {doc.branches.map((b) => getBranchById(b).shortName).join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#DFDBD2] flex items-center justify-between gap-3">
                  <Link
                    href={`/doctors/${doc.slug}`}
                    className="min-h-[44px] py-2 text-sm font-medium text-[#43504B] hover:text-[#16211E] inline-flex items-center"
                  >
                    {locale === 'id' ? 'Lihat Profil & SIP' : 'View Profile & SIP'}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openBookingDrawer({
                        doctorSlug: doc.slug,
                        branchId:
                          branchFilter !== 'all' && doc.branches.includes(branchFilter)
                            ? branchFilter
                            : doc.branches[0],
                        treatmentSlug: doc.eligibleTreatments[0],
                        initialStep: 4,
                      })
                    }
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1E4D44] text-[#FAF9F6] hover:bg-[#153831] text-sm font-medium inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{locale === 'id' ? 'Buat Janji' : 'Book Doctor'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Credential Verification Explainer */}
        <section className="bg-[#EDF4F2] border border-[#1E4D44]/20 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start">
          <ShieldCheck className="w-7 h-7 text-[#1E4D44] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#16211E]">
              {locale === 'id'
                ? 'Mengapa Kami Menampilkan Nomor STR & SIP Secara Terbuka?'
                : 'Why We Publish Every Specialist’s STR & SIP Openly'}
            </h2>
            <p className="text-sm text-[#43504B] leading-relaxed max-w-4xl">
              {locale === 'id'
                ? 'Surat Tanda Registrasi (STR) membuktikan kompetensi resmi dokter gigi spesialis di bawah Konsil Kedokteran Indonesia (KKI), sedangkan Surat Izin Praktik (SIP) memastikan dokter berizin sah berpraktik di alamat cabang terkait. Seluruh spesialis Alba merupakan anggota aktif PDGI dan kolegium spesialisasi masing-masing (IPROSI, IKORTI, IKORGI, PABMI, IDGAI, IPERI).'
                : 'An STR verifies national specialist accreditation under the Indonesian Medical Council (KKI), while a branch-specific SIP confirms legal practice authorization at each clinic address. All Alba specialists are active members of PDGI and their respective specialist colleges.'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
