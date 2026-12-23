"use client";

import React, { createContext, useContext, useState } from "react";
import { useOptionalBookingModal } from "@/components/Common/BookingModalContext";
import BookingRegionModal from "@/components/Home2/BookingRegionModal";
import { MicrosoftBooking } from "@/components/DentalMarketing/Variant_C/Microsoft_Booking";

const NavbarBookingContext = createContext<() => void>(() => {});

export const useNavbarBooking = () => useContext(NavbarBookingContext);

export function NavbarBookingProvider({ children }: { children: React.ReactNode }) {
  const existing = useOptionalBookingModal();
  const [isRegionOpen, setIsRegionOpen] = useState(false);
  const [activeBookingUrl, setActiveBookingUrl] = useState<string | null>(null);

  const openBooking = () => {
    if (existing) {
      existing.openBooking();
      return;
    }
    setIsRegionOpen(true);
  };

  return (
    <NavbarBookingContext.Provider value={openBooking}>
      {children}
      {!existing && (
        <>
          <BookingRegionModal
            open={isRegionOpen}
            onClose={() => setIsRegionOpen(false)}
            onSelectBookingUrl={(url) => {
              setIsRegionOpen(false);
              setActiveBookingUrl(url);
            }}
          />
          <MicrosoftBooking
            showBooking={Boolean(activeBookingUrl)}
            setShowBooking={(show: boolean) => {
              if (!show) setActiveBookingUrl(null);
            }}
            bookingUrl={activeBookingUrl || undefined}
            title="Schedule a 1-on-1 Consultation"
          />
        </>
      )}
    </NavbarBookingContext.Provider>
  );
}
