'use client';

import React, { createContext, useContext, useState } from 'react';
import { Locale } from '@/lib/schemas';
import { getCopy } from '@/lib/i18n';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  copy: ReturnType<typeof getCopy>;
  t: (localized: { id: string; en: string }) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('id');

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
    }
  };

  const toggleLocale = () => {
    setLocale(locale === 'id' ? 'en' : 'id');
  };

  const copy = getCopy(locale);
  const t = (localized: { id: string; en: string }) => localized[locale];

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, copy, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
