'use client';

import React from 'react';
import { useBookingModal } from '@/components/Common/BookingModalContext';

export default function BookNowModalButton({
  className = 'underline underline-offset-2 text-blue-300 hover:text-blue-400 cursor-pointer',
  children = 'Book Now',
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const { openBooking } = useBookingModal();

  return (
    <button type="button" onClick={openBooking} className={className}>
      {children}
    </button>
  );
}
