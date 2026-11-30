'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { BranchId, TreatmentSlug } from '@/lib/schemas';

export interface BookingPrefill {
  branchId?: BranchId;
  treatmentSlug?: TreatmentSlug;
  doctorSlug?: string;
  dateIso?: string;
  slotStartMin?: number;
  isEmergency?: boolean;
  triageNotes?: string;
  estimateSummary?: string;
  initialStep?: 1 | 2 | 3 | 4 | 5;
}

interface BookingContextValue {
  isDrawerOpen: boolean;
  isEmergencyOpen: boolean;
  prefill: BookingPrefill;
  openBookingDrawer: (nextPrefill?: BookingPrefill) => void;
  closeBookingDrawer: () => void;
  openEmergencyModal: () => void;
  closeEmergencyModal: () => void;
  clearPrefill: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});

  const openBookingDrawer = useCallback((nextPrefill?: BookingPrefill) => {
    if (nextPrefill) {
      setPrefill(nextPrefill);
    }
    setIsEmergencyOpen(false);
    setIsDrawerOpen(true);
  }, []);

  const closeBookingDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const openEmergencyModal = useCallback(() => {
    setIsEmergencyOpen(true);
  }, []);

  const closeEmergencyModal = useCallback(() => {
    setIsEmergencyOpen(false);
  }, []);

  const clearPrefill = useCallback(() => {
    setPrefill({});
  }, []);

  return (
    <BookingContext.Provider
      value={{
        isDrawerOpen,
        isEmergencyOpen,
        prefill,
        openBookingDrawer,
        closeBookingDrawer,
        openEmergencyModal,
        closeEmergencyModal,
        clearPrefill,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return ctx;
}
