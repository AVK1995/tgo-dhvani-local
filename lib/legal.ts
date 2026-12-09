/**
 * Every business fact the footer, the policy pages, the checkout sheet and the
 * booking fallback need, in one place.
 *
 * ⚠️ EVERY `[TODO]` IS A LAUNCH BLOCKER AND RENDERS ON THE PAGE. None may be
 * invented. Razorpay's merchant review looks for the entity, address, phone
 * and email ON THE SITE, not inside one policy page.
 */
export const LEGAL = {
  /** The legal person on the PAN and the Razorpay merchant record: the
   *  proprietor's own name for a sole proprietorship, or the Pvt Ltd / LLP name. */
  entity: 'FIMS CLINIQ',
  /** The name the buyer recognises. Empty: the business trades under its
   *  registered name, and every "trading as" phrase is omitted. */
  tradeName: '',
  /** As it should read in a sentence, lower case: 'a sole proprietorship',
   *  'a private limited company'. Empty means the terms page names no structure. */
  structure: '',
  address: '2A, Krishna Niwas Building, Chandawarkar Road, Opposite Napoo Hall, Matunga (E), Mumbai 400019',
  /** As it should be read, e.g. '98XXX XXXXX'. */
  phone: '+91 83299 81385',
  /** Digits with the country code, e.g. '+9198XXXXXXXX'. Empty disables tel: and wa.me links. */
  phoneHref: '+918329981385',
  /** Refund and data requests land here. Empty disables mailto: links. */
  email: 'fimscliniq@gmail.com',
  /** As supplied by the client: the state. Read as "the courts in …". */
  jurisdiction: 'Maharashtra',
  /** The date the policies are published under. */
  effectiveDate: '22 October 2026',
  brand: 'Dhvani Shah',
} as const;

export const EMAIL_LABEL = LEGAL.email || '[TODO: email]';
export const PHONE_DIGITS = LEGAL.phoneHref.replace(/\D/g, '');
export const STRUCTURE_KNOWN = LEGAL.structure.trim().length > 0;

/**
 * FIMS supplied no disclaimer; this standard wording was approved by Atul on
 * 2026-10-22. Swap in FIMS's own text if they send one.
 */
export const LEGAL_DISCLAIMER =
  'The information on this website is for general educational purposes and is not a substitute for medical advice, diagnosis or treatment. FIMS CLINIQ’s programmes are nutrition and lifestyle support and do not replace care from your doctor. Do not stop or change any prescribed medication without consulting your doctor. Results shown are individual client outcomes and are not typical or guaranteed; what anyone achieves depends on their health history, adherence and other factors. This website is not affiliated with or endorsed by Meta. FACEBOOK and INSTAGRAM are trademarks of Meta Platforms, Inc.';
