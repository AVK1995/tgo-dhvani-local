'use client';

import { useEffect } from 'react';

import { PAY_KEY } from '@/lib/booking';
import { trackSchedule } from '@/lib/track';

/**
 * hashboard's booking redirect lands /thank-you INSIDE the calendar iframe on
 * /book-a-call. Same origin as the parent, so this page can move the whole tab
 * to itself, flagged booked=1, keeping hashboard's query params. At the top
 * level a booked=1 visit fires Schedule once, with the payment id saved by
 * /book-a-call. A direct visit without booked=1 fires nothing.
 */
export function BookingHandoff() {
  useEffect(() => {
    if (window.top && window.top !== window.self) {
      const url = new URL(window.location.href);
      url.searchParams.set('booked', '1');
      try {
        window.top.location.href = url.toString();
      } catch {
        /* framed by a foreign origin: nothing to break out to */
      }
      return;
    }

    const sp = new URLSearchParams(window.location.search);
    if (sp.get('booked') !== '1') return;
    let paymentId = sp.get('p') ?? '';
    try {
      paymentId = paymentId || sessionStorage.getItem(PAY_KEY) || '';
    } catch {
      /* private mode */
    }
    trackSchedule(paymentId);
  }, []);

  return null;
}
