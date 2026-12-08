/**
 * The one declaration of the price. The landing page, the checkout, the
 * Razorpay amount and every Meta / GA4 `value` read the derived values below.
 *
 * `Number(x) || 97`: a .env.local copied from .env.example ships the key
 * present but blank, and Number('') is 0.
 */
export const site = {
  checkoutUrl: '/checkout',
  feeInr: Number(process.env.NEXT_PUBLIC_PRICE_RUPEES ?? '97') || 97,
  /** The checkout's optional order bump (four guides), in rupees. Read from
   *  NEXT_PUBLIC_BUMP_FEE. Unset, blank or 0 SWITCHES THE BUMP OFF: the card,
   *  the docked toggle and the summary line do not render, and create-order
   *  ignores any bump flag. NEXT_PUBLIC_, so a change needs a rebuild. */
  bumpInr: Math.max(0, Math.round(Number(process.env.NEXT_PUBLIC_BUMP_FEE) || 0)),
  /** "OFFER ENDS IN : TIMER OF 5 HOURS" */
  offerHours: 5,
};

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export const feePaise = site.feeInr * 100;
export const feeLabel = rupees(site.feeInr);

/* The bump follows the same law as the fee: `site.bumpInr` is its only
   declaration, and the browser only ever says whether it was ticked. */
export const bumpEnabled = site.bumpInr > 0;
export const bumpPaise = site.bumpInr * 100;
export const bumpLabel = rupees(site.bumpInr);

/** What the order comes to, with or without the bump. */
export const totalInr = (withBump: boolean) =>
  site.feeInr + (withBump && bumpEnabled ? site.bumpInr : 0);
export const totalLabel = (withBump: boolean) => rupees(totalInr(withBump));

/** The copy's CTA, verbatim. */
export const CTA_LABEL = 'Click Here To Get Your Personalized Fatty Liver Reversal Roadmap';
