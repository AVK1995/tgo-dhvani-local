'use client';

import { bumpEnabled, site, totalInr } from '@/lib/site';
import { BUMP_ITEM_ID, BUMP_PRODUCT_LABEL, GA4_ITEM_ID, PRODUCT_LABEL } from '@/lib/offer';
import { collectSignals } from '@/lib/client-signals';
import type { SendableEvent } from '@/lib/meta-capi';
import {
  ga4AddPaymentInfo,
  ga4AddToCart,
  ga4BeginCheckout,
  ga4GenerateLead,
  ga4Purchase,
  ga4ViewItem,
  once,
  type Ga4Item,
} from '@/lib/ga4';

/**
 * The one place a page records something: Meta by its standard name through
 * the CAPI route, GA4 by its own recommended name. The value is the start fee;
 * the programme is sold on the call, so it is never reported here.
 */

const VALUE = site.feeInr;

/* GA4 only. The item name never reaches Meta. */
const ITEM: Ga4Item = {
  item_id: GA4_ITEM_ID,
  item_name: PRODUCT_LABEL,
  price: VALUE,
  quantity: 1,
};
const money = { value: VALUE, currency: 'INR', items: [ITEM] };

/* The order bump as its own GA4 line, so its take-rate can be read. */
const BUMP_ITEM: Ga4Item = {
  item_id: BUMP_ITEM_ID,
  item_name: BUMP_PRODUCT_LABEL,
  price: site.bumpInr,
  quantity: 1,
};
const moneyWith = (bump: boolean) =>
  bump && bumpEnabled
    ? { value: totalInr(true), currency: 'INR', items: [ITEM, BUMP_ITEM] }
    : money;

type Person = {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  city?: string;
  country?: string;
  occupation?: string;
  paymentId?: string;
  bump?: boolean;
};

/** Fire-and-forget, keepalive so it survives the navigation a click causes. */
function capi(eventName: SendableEvent, person: Person = {}) {
  const s = collectSignals();
  try {
    void fetch('/api/meta/event', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ eventName, ...s, ...person }),
      keepalive: true,
    });
  } catch {
    /* ignore */
  }
}

/** The offer has been seen. Once per SESSION. */
export function trackViewItem() {
  once('view_item', () => {
    capi('ViewContent');
    ga4ViewItem(money);
  });
}

/** Checkout ARRIVAL, from the checkout's mount only. Never a CTA click. */
export function trackAddToCart() {
  capi('AddToCart');
  ga4AddToCart(money);
}

export function trackBeginCheckout() {
  ga4BeginCheckout(money);
}

/**
 * Details valid and the sheet is opening. QualifiedLead is its own call, for
 * the qualifying answer only: Meta dedupes on name + id and the route derives
 * a different id per name.
 */
export function trackInitiateCheckout(person: Person, bump = false) {
  /* `bump` is a flag only: the route prices it. */
  capi('InitiateCheckout', { ...person, bump });
  if (person.occupation === 'working_professional') {
    capi('QualifiedLead', person);
  }
  const m = moneyWith(bump);
  ga4AddPaymentInfo({ value: m.value, currency: 'INR', items: m.items });
}

/** GA4 only. Meta's Purchase comes from the webhook. */
export function trackPurchase(transactionId: string, withBump = false) {
  once(`purchase_${transactionId}`, () => {
    ga4Purchase({ transactionId, ...moneyWith(withBump) });
  });
}

/** Booked, from Cal's bookingSuccessful callback only. No value: the fee counted on Purchase. */
export function trackSchedule(paymentId: string) {
  once(`schedule_${paymentId || 'anon'}`, () => {
    capi('Schedule', { paymentId });
    ga4GenerateLead({ value: 0, currency: 'INR' });
  });
}
