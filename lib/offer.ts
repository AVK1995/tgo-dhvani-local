/**
 * What is being sold, read by the checkout, the booking page, the thank-you and
 * the policy pages.
 *
 * The ₹97 is a non-refundable booking fee for the initial consultation with
 * Dhvani Shah (Results Guarantee Policy + Atul, 2026-10-22). No call length is
 * stated on the page, by Atul's call.
 */
export const OFFER_PENDING = false;

/** The checkout line item and the payment sheet. The CTA's own words. */
export const START_TITLE = 'Your Personalized Fatty Liver Reversal Roadmap';

/** Who the buyer meets. FAQ 6 says it depends on the programme format. */
export const START_WITH = 'With Dhvani Shah';

/** How long the call runs. Empty: not stated anywhere on the page. */
export const START_DURATION = '';

/** What the consultation covers, as line items. Approved by Atul 2026-10-22:
 *  items 1-3 from the Results Guarantee Policy's assessment list (confirmed to
 *  happen in the consultation), item 4 is the CTA's own promise. */
export const START_COVERS: string[] = [
  'A review of your liver reports, scans and fatty liver grade',
  'A look at your digestion, cholesterol, lifestyle and daily routine',
  'A first read through the Five Intelligence Method: Food, Gut, Organ, Rhythm and Emotional',
  'Your Personalized Fatty Liver Reversal Roadmap: what to work on first',
  'Clarity on whether the 90-Day Programme is the right next step for you',
];

/** The checkout's numbered "what's included" list: a short title over each
 *  approved START_COVERS line, which stays verbatim as the description. */
export const START_INCLUDED: { title: string; body: string }[] = [
  { title: 'Your reports, reviewed', body: START_COVERS[0] },
  { title: 'Your daily patterns', body: START_COVERS[1] },
  { title: 'Your Five Intelligence read', body: START_COVERS[2] },
  { title: 'Your personalised roadmap', body: START_COVERS[3] },
  { title: 'Your choice, after the call', body: START_COVERS[4] },
];

/** The checkout's "your consultation is with" card. Every fact is from the
 *  landing page's Expert section (app/_landing/Expert.tsx). */
export const EXPERT = {
  name: 'Dhvani Shah',
  credential: 'Registered Dietitian · PG in Nutrition',
  photo: '/dhvani-shah.webp',
} as const;

/** What the fee is and is not, in the client's terms. */
export const START_SCOPE =
  'The ₹97 is a one-time booking fee that secures your initial consultation. Because it reserves your consultation slot, it is non-refundable. It is separate from any programme you may choose to enrol into after your consultation.';

/* ── THE ORDER BUMP ─────────────────────────────────────────────────────
   Four PDF guides offered as a one-time add-on on the checkout. Priced by
   NEXT_PUBLIC_BUMP_FEE (lib/site.ts); unset or 0 hides it entirely. */
export const BUMP_FLAG = 'Recommended';
export const BUMP_KICKER = 'One-time add-on';
export const BUMP_LEDE = '4 ready-to-use guides for your liver & gut health.';
/** Short name for the summary line, the docked toggle and fulfilment. */
export const BUMP_TITLE = '4 Liver & Gut Health Guides';
/* Thumbnails: the client's covers from public/guides-thumbnails (1254px PNG,
   ~2MB each), resized to 240px WebP (~15KB) in public/checkout/guides. */
export const BUMP_COVER = '/checkout/guides/bundle.webp';
export const BUMP_ITEMS: { title: string; sub: string; thumb: string }[] = [
  {
    title: 'Liver-Friendly Grocery Guide',
    sub: 'What to buy, swap & skip on every shop',
    thumb: '/checkout/guides/grocery.webp',
  },
  {
    title: '5 Potent Remedies to Heal Your Gut Lining',
    sub: 'Simple remedies with everyday ingredients',
    thumb: '/checkout/guides/gut-remedies.webp',
  },
  {
    title: '7-Day Liver Detox Protocol',
    sub: 'A clear day-by-day plan for one week',
    thumb: '/checkout/guides/detox-7-day.webp',
  },
  {
    title: 'Understanding Your Liver Reports',
    sub: 'What the numbers on your reports mean',
    thumb: '/checkout/guides/liver-reports.webp',
  },
];
/** Added under START_SCOPE while the bump is in the order. */
export const BUMP_SCOPE =
  'The 4 Liver & Gut Health Guides are a separate one-time purchase of digital PDF guides, added to this payment.';

/* Neutral labels for Razorpay's sheet, the GA4 item and Pabbly. They never reach
   Meta, and are kept apart from START_TITLE so a condition word cannot leak into
   a tracked payload when that is edited. */
export const PRODUCT_LABEL = 'Personalised Plan Booking';
export const GA4_ITEM_ID = 'dhvani-start';
export const BUMP_PRODUCT_LABEL = 'Health Guides Bundle';
export const BUMP_ITEM_ID = 'dhvani-guides';

/* ── Verbatim from funnel-copy/01-landing-vsl.md ─────────────────────────── */

export const PROGRAMME_TITLE = '90-Day Programme';

export const PROGRAMME_COMPONENTS = [
  '1-ON-1 BODY-CONSTITUTION & ROOT-ORGAN ASSESSMENT',
  'PERSONALISED NUTRITION & DEEP HYDRATION PLAN',
  'PATTERN CORRECTION & BODY-RHYTHM ALIGNMENT',
  'TAILORED RECOVERY PLAN',
  'WEEKLY PROGRESS REVIEWS',
  'DAILY WHATSAPP SUPPORT',
  'REAL-LIFE FOOD GUIDES & RECIPES',
  'SUPPLEMENT & SOS REMEDY GUIDES',
] as const;

export const GUARANTEE_NAME = '100% RESULTS GUARANTEE';

export const GUARANTEE_TERMS =
  'Improve Your Agreed Liver Health Markers In 90 Days, Or We Keep Working With You Until You Do.';

export const GUARANTEE_ASKS: { title: string; body?: string }[] = [
  {
    title: 'Your starting point is assessed on Day 1.',
    body: 'We establish your baseline using your liver reports, scans, fatty liver grade, digestion, lifestyle and other relevant health markers.',
  },
  {
    title: 'Your 90-day plan is built around your baseline.',
    body: 'Your personalised protocol is created based on what your reports and Five Intelligence assessment show needs attention first.',
  },
  {
    title: 'You follow the programme consistently.',
    body: 'You follow your nutrition and lifestyle protocol, attend the required reviews, share progress updates and implement the agreed recommendations consistently.',
  },
  {
    title: 'Your progress is tracked throughout the 90 days.',
    body: 'Your results are reviewed against your starting baseline, with your plan adjusted based on how your body responds.',
  },
  { title: 'The 90 days run from your programme start date.' },
];

/** FAQ 6, verbatim. Who the buyer works with. */
export const FAQ_WHO = {
  q: 'Will I Be Working Directly With Dhvani?',
  a: 'Team FIMS Clinic offers different programme formats. Depending on the programme you choose, you may work directly with Dhvani 1-on-1, or receive a combination of Dhvani’s involvement and ongoing support from the FIMS team throughout your journey.',
};

/** FAQ 4, verbatim. */
export const FAQ_TRAVEL = {
  q: 'I travel frequently and have an unpredictable work schedule. Will I still be able to follow the programme?',
  a: 'Yes. The programme is personalised around your actual routine rather than an ideal lifestyle. Food, movement and daily practices will be prescribed around your specific work, travel and social commitments.',
};
