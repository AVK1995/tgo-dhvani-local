'use client';

/**
 * /checkout
 *
 *   mount            -> trackBeginCheckout() + trackAddToCart()
 *   submit           -> trackInitiateCheckout() (+ QualifiedLead)
 *                    -> POST /api/razorpay/create-order
 *                    -> new window.Razorpay({...}).open()
 *   handler(payment) -> /book-a-call?p=<payment_id>
 *
 * The handler only navigates. Purchase belongs to the webhook.
 */

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

import { bumpEnabled, bumpLabel, feeLabel, totalLabel } from '@/lib/site';
import { LEGAL } from '@/lib/legal';
import {
  BUMP_COVER,
  BUMP_FLAG,
  BUMP_ITEMS,
  BUMP_KICKER,
  BUMP_LEDE,
  BUMP_TITLE,
  EXPERT,
  GUARANTEE_NAME,
  OFFER_PENDING,
  START_INCLUDED,
  START_TITLE,
} from '@/lib/offer';
import { collectSignals } from '@/lib/client-signals';
import { trackAddToCart, trackBeginCheckout, trackInitiateCheckout } from '@/lib/track';
import { asset } from '@/app/_landing/asset-version';
import { SiteFooter } from '@/components/shared/SiteFooter';
import { PaymentLogos } from '@/components/shared/PaymentLogos';
import { ThemedSelect } from './ThemedSelect';
import {
  ArrowRightIcon,
  CaretDownIcon,
  LockIcon,
  ShieldCheckIcon,
  StarIcon,
} from '@/components/shared/icons';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

/** ⚠️ No square logo supplied. Razorpay renders `image` in its own iframe, so
 *  it must be an absolute url: `${window.location.origin}${asset(SQUARE_LOGO)}`. */
const SQUARE_LOGO = '';

const RZP_SDK = 'https://checkout.razorpay.com/v1/checkout.js';

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(false);
    if (window.Razorpay) return resolve(true);
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${RZP_SDK}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const el = document.createElement('script');
    el.src = RZP_SDK;
    el.async = true;
    el.onload = () => resolve(true);
    el.onerror = () => resolve(false);
    document.body.appendChild(el);
  });
}

/* ISO-2 travels with the dial code: Meta wants the country as alpha-2. */
const COUNTRIES: { iso: string; dial: string; label: string }[] = [
  { iso: 'in', dial: '+91', label: 'India (+91)' },
  { iso: 'sg', dial: '+65', label: 'Singapore (+65)' },
  { iso: 'ae', dial: '+971', label: 'UAE (+971)' },
  { iso: 'sa', dial: '+966', label: 'Saudi Arabia (+966)' },
  { iso: 'qa', dial: '+974', label: 'Qatar (+974)' },
  { iso: 'om', dial: '+968', label: 'Oman (+968)' },
  { iso: 'kw', dial: '+965', label: 'Kuwait (+965)' },
  { iso: 'bh', dial: '+973', label: 'Bahrain (+973)' },
  { iso: 'us', dial: '+1', label: 'USA (+1)' },
  { iso: 'ca', dial: '+1', label: 'Canada (+1)' },
  { iso: 'gb', dial: '+44', label: 'UK (+44)' },
  { iso: 'au', dial: '+61', label: 'Australia (+61)' },
  { iso: 'nz', dial: '+64', label: 'New Zealand (+64)' },
  { iso: 'my', dial: '+60', label: 'Malaysia (+60)' },
  { iso: 'hk', dial: '+852', label: 'Hong Kong (+852)' },
  { iso: 'de', dial: '+49', label: 'Germany (+49)' },
  { iso: 'za', dial: '+27', label: 'South Africa (+27)' },
];

/* The QualifiedLead split. ⚠️ Which half qualifies is the house default and
   unconfirmed with the client: one comparison in lib/track.ts and one in
   app/api/meta/event/route.ts. */
const OCCUPATIONS = [
  { value: 'working_professional', label: 'Working professional' },
  { value: 'homemaker', label: 'Homemaker' },
] as const;

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  country: string;
  phone: string;
  occupation: string;
};

export default function CheckoutPage() {
  const [f, setF] = useState<Fields>({
    firstName: '',
    lastName: '',
    email: '',
    city: '',
    country: 'in',
    phone: '',
    occupation: '',
  });
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState('');
  const [ack, setAck] = useState(false);
  /* The order bump. Off by default: an add-on the buyer did not choose is a
     chargeback waiting to happen. Only this flag travels to the server, which
     prices the order itself. */
  const [bump, setBump] = useState(false);
  const total = totalLabel(bump);

  /* The only Meta event a direct arrival gets. Ref-guarded against StrictMode. */
  const arrived = useRef(false);
  useEffect(() => {
    if (arrived.current) return;
    arrived.current = true;
    trackBeginCheckout();
    trackAddToCart();
  }, []);

  const v = useMemo(() => {
    const digits = f.phone.replace(/\D/g, '');
    return {
      firstName: f.firstName.trim().length > 1,
      lastName: f.lastName.trim().length > 0,
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()),
      city: f.city.trim().length > 1,
      /* Subscriber number only, the dial code comes from the picker. */
      phone: f.country === 'in' ? digits.length === 10 : digits.length >= 7 && digits.length <= 12,
      occupation: f.occupation !== '',
    };
  }, [f]);
  const valid = v.firstName && v.lastName && v.email && v.city && v.phone && v.occupation;

  const dial = COUNTRIES.find((c) => c.iso === f.country)?.dial ?? '+91';
  const e164 = `${dial}${f.phone}`.replace(/\D/g, '');

  /* A pay click with something missing. The docked bar's button sits far
     from the form, so an error line at the form's foot is never seen: take
     the buyer to the first missing field, focus it, and pulse every missing
     one. Runs after React paints the aria-invalid flags set by `touched`. */
  const formRef = useRef<HTMLFormElement>(null);
  const [nudge, setNudge] = useState(0);

  /* Ticked (or unticked) from the docked bar: bring the bump card into view
     and flash it, so the buyer sees what they just added or removed. The
     card is found in the form rather than passed a ref, to keep OrderBump
     self-contained. Re-adding the class restarts the flash. */
  const showBumpCard = () => {
    /* After React has re-rendered the card's on/off class, which would
       otherwise wipe the flash class added here. */
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const card = formRef.current?.querySelector<HTMLElement>('.pay-bump');
        if (!card) return;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('pay-bump-flash');
        void card.offsetWidth;
        card.classList.add('pay-bump-flash');
      }),
    );
  };

  /* THE SUMMARY COLUMN'S STICKY OFFSET (desktop). Taller than the screen
     (the bump adds ~200px), a column pinned at top:26px never shows its own
     total. So the offset becomes viewport - column - 26: the column scrolls
     with the page until its bottom is in view, then pins there. Recomputed
     whenever the column or the window changes size. */
  const sumRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const col = sumRef.current;
    if (!col) return;
    const fit = () => {
      const gap = 26;
      const top = Math.min(gap, window.innerHeight - col.offsetHeight - gap);
      col.style.setProperty('--sum-top', `${top}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(col);
    window.addEventListener('resize', fit);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);
  const showMissing = () => {
    setNudge((n) => n + 1);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        if (!first) return;
        first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        first.focus({ preventScroll: true });
      }),
    );
  };

  const startPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    setFailed('');
    if (busy) return;
    if (!valid || !ack) {
      showMissing();
      return;
    }
    setBusy(true);

    trackInitiateCheckout({
      email: f.email.trim(),
      phone: e164,
      firstName: f.firstName.trim(),
      lastName: f.lastName.trim(),
      city: f.city.trim(),
      country: f.country,
      occupation: f.occupation,
    }, bump);

    try {
      const sdk = await loadRazorpay();
      if (!sdk) throw new Error('sdk');

      const res = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          firstName: f.firstName.trim(),
          lastName: f.lastName.trim(),
          email: f.email.trim(),
          phone: e164,
          city: f.city.trim(),
          country: f.country,
          occupation: f.occupation,
          dialCode: dial,
          /* A flag, never a price: create-order works out the amount. */
          bump,
          ...collectSignals(),
        }),
      });
      const order = await res.json();

      if (!res.ok || !order?.ok) {
        setBusy(false);
        setFailed(
          order?.reason === 'not-configured'
            ? 'Payments are not switched on yet. Nothing has been charged.'
            : 'We could not start the payment. Please try again.',
        );
        return;
      }

      const rzp = new window.Razorpay!({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        /* The REGISTERED name: it is what appears on the card statement. */
        name: LEGAL.entity,
        ...(SQUARE_LOGO ? { image: `${window.location.origin}${asset(SQUARE_LOGO)}` } : {}),
        description: START_TITLE,
        prefill: {
          name: `${f.firstName.trim()} ${f.lastName.trim()}`.trim(),
          email: f.email.trim(),
          contact: e164,
        },
        theme: { color: readToken('--brand', '#8FC641') },
        modal: { ondismiss: () => setBusy(false) },
        handler: (r: { razorpay_payment_id: string }) => {
          /* `b=1` lets the browser-side GA4 purchase report the bumped total. */
          window.location.href = `/book-a-call?p=${encodeURIComponent(r.razorpay_payment_id)}${
            order.bump ? '&b=1' : ''
          }`;
        },
      });
      rzp.open();
    } catch {
      setBusy(false);
      setFailed('We could not start the payment. Please try again.');
    }
  };

  return (
    <div className="dh-pay">
      <div className="checkout-announce" role="region" aria-label="Checkout trust">
        <span className="checkout-announce-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Secure Checkout
        </span>
        <span className="checkout-announce-dot" aria-hidden />
        <span className="checkout-announce-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 2l8 3v7c0 4.97-3.35 9.26-8 10-4.65-.74-8-5.03-8-10V5l8-3z" />
            <polyline points="9 12 11 14 15 10" />
          </svg>
          100% Results Guarantee
        </span>
        <span className="checkout-announce-dot" aria-hidden />
        <span className="checkout-announce-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          Razorpay Verified · 256-bit SSL
        </span>
      </div>

      <section className="pay-body">
        <div className="wrap">
          {OFFER_PENDING && (
            <div className="pay-pending" role="note">
              <b>Pre-launch · not ready to take money</b>
              <p>
                What this {feeLabel} buys (the call, who takes it, how long it runs and whether
                it is refundable) has not been supplied, so placeholders stand where it should
                be described. Fill <code>lib/offer.ts</code> and set <code>OFFER_PENDING</code>{' '}
                to false.
              </p>
            </div>
          )}

          <div className="pay-mast">
            <span className="pay-pill">
              <ShieldCheckIcon size={13} />
              {GUARANTEE_NAME}
            </span>
            <h1>
              Get your <em>roadmap</em> started
            </h1>
            <p className="pay-deck">
              Your details are used to arrange your call and send your receipt. The plan is
              built from your reports, not from assumptions.
            </p>
          </div>

          <div className="pay-grid">
            {/* id is load-bearing: the mobile docked bar submits this form by `form="pay-form"`. */}
            <form
              id="pay-form"
              ref={formRef}
              /* Re-keyed class restarts the pulse on every missing-field click. */
              className={nudge ? `pay-card pay-nudge pay-nudge-${nudge % 2}` : 'pay-card'}
              onSubmit={startPayment}
              noValidate
            >
              <p className="pay-eyebrow">YOUR DETAILS</p>
              <h2>Where should we reach you?</h2>
              <p className="pay-hint">We use these to arrange your call and send your receipt.</p>

              <div className="pay-fields">
                <div className="pay-two">
                  <Field
                    label="First name"
                    type="text"
                    autoComplete="given-name"
                    placeholder="First name"
                    value={f.firstName}
                    onChange={(x) => setF((s) => ({ ...s, firstName: x }))}
                    bad={touched && !v.firstName}
                  />
                  <Field
                    label="Last name"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Last name"
                    value={f.lastName}
                    onChange={(x) => setF((s) => ({ ...s, lastName: x }))}
                    bad={touched && !v.lastName}
                  />
                </div>

                <Field
                  label="Email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={f.email}
                  onChange={(x) => setF((s) => ({ ...s, email: x }))}
                  bad={touched && !v.email}
                  note="Your receipt and booking details go here."
                />

                <Field
                  label="Town / City"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="Your town or city"
                  value={f.city}
                  onChange={(x) => setF((s) => ({ ...s, city: x }))}
                  bad={touched && !v.city}
                />

                {/* <div>, not <label>: a label forwards every click inside it to
                    the dropdown's button, which would re-open the list on pick. */}
                <div className="pay-field">
                  <label className="f-label" htmlFor="pay-phone-input" id="pay-phone-label">
                    WhatsApp number
                  </label>
                  <div className="pay-phone">
                    <ThemedSelect
                      className="tsel-dial"
                      ariaLabel="Country dialling code"
                      value={f.country}
                      onChange={(x) => setF((s) => ({ ...s, country: x }))}
                      options={COUNTRIES.map((c) => ({ value: c.iso, label: c.label }))}
                    />
                    <input
                      id="pay-phone-input"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder="98XXX XXXXX"
                      value={f.phone}
                      onChange={(e) => setF((s) => ({ ...s, phone: e.target.value }))}
                      aria-invalid={(touched && !v.phone) || undefined}
                    />
                  </div>
                  <span className="f-note">We will contact you on this number.</span>
                </div>

                <div className="pay-field">
                  <span className="f-label" id="pay-occ-label">
                    You are currently
                  </span>
                  <ThemedSelect
                    labelledBy="pay-occ-label"
                    placeholder="Please choose"
                    value={f.occupation}
                    onChange={(x) => setF((s) => ({ ...s, occupation: x }))}
                    options={OCCUPATIONS.map((o) => ({ value: o.value, label: o.label }))}
                    invalid={touched && !v.occupation}
                  />
                  <span className="f-note">So your plan is built around the hours you actually have.</span>
                </div>
              </div>

              {/* THE ORDER BUMP: after the last field, before the
                  acknowledgement, the last thing read before paying. Not
                  rendered at all when NEXT_PUBLIC_BUMP_FEE is unset or 0. */}
              {bumpEnabled && <OrderBump on={bump} onChange={setBump} disabled={busy} />}

              <label className="pay-ack">
                <input
                  type="checkbox"
                  checked={ack}
                  onChange={(e) => setAck(e.target.checked)}
                  aria-invalid={(touched && !ack) || undefined}
                />
                <span>
                  I understand that after payment, I&rsquo;ll wait up to <strong>10 seconds</strong>{' '}
                  for the booking page to open, then pick my preferred date and time.
                </span>
              </label>

              {touched && !valid && (
                <p className="pay-error">
                  Please add your name, a working email, your city, a valid number and choose one
                  option.
                </p>
              )}
              {touched && valid && !ack && (
                <p className="pay-error">
                  Please tick the box above so we know to expect you on the booking page.
                </p>
              )}
              {failed && <p className="pay-error">{failed}</p>}

              <button type="submit" className="pay-cta" disabled={busy}>
                <span>{busy ? 'Taking you to payment' : `Pay ${total} & Continue`}</span>
                <span className="arrow" aria-hidden>
                  <ArrowRightIcon size={13} />
                </span>
              </button>

              <div className="pay-points">
                <span>
                  <LockIcon />
                  Razorpay Secured
                </span>
                <span className="sep" aria-hidden>
                  &middot;
                </span>
                <span>SSL Encrypted</span>
                <span className="sep" aria-hidden>
                  &middot;
                </span>
                <span>
                  <Link href="/refund">Refund &amp; cancellation policy</Link>
                </span>
              </div>

              <p className="pay-privacy">
                Your personal data is used to process this payment, to arrange your booking, and
                for the purposes described in our <Link href="/privacy">privacy policy</Link>.
                Your health information is handled under the same policy.
              </p>

              <div className="pay-methods">
                <span className="pay-methods-label">100% secure and safe payments</span>
                <PaymentLogos />
              </div>
            </form>

            <div className="pay-sum-col" ref={sumRef}>
              <OrderSummary bump={bump} onRemoveBump={() => setBump(false)} />
            </div>
          </div>
        </div>
      </section>

      <div className="pay-stuck" aria-hidden={busy ? true : undefined}>
        {/* THE BUMP, IN THE BAR. On a phone the bump card is one screen among
            many, and this bar is always in view, so the choice lives here too.
            Same state as the card: ticking either ticks both. */}
        {bumpEnabled && (
          <label className={bump ? 'pay-stuck-bump on' : 'pay-stuck-bump'}>
            <input
              type="checkbox"
              checked={bump}
              onChange={(e) => {
                setBump(e.target.checked);
                showBumpCard();
              }}
              disabled={busy}
            />
            <span className="pay-stuck-bump-text">
              <b>{bump ? `${BUMP_TITLE} added` : `Add ${BUMP_TITLE}`}</b> &middot; +{bumpLabel}
            </span>
          </label>
        )}
        <div className="pay-stuck-inner">
          <span className="pay-stuck-fig">
            <span className="pay-stuck-cap">Total due today</span>
            <strong key={total} className="pay-stuck-total">
              {total}
            </strong>
          </span>
          <button type="submit" form="pay-form" className="pay-stuck-go" disabled={busy}>
            <span>{busy ? 'Taking you to payment' : 'Pay & book'}</span>
            <span className="arrow" aria-hidden>
              <ArrowRightIcon size={12} />
            </span>
          </button>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}

/* Razorpay's sheet takes a literal hex; reading the token keeps it on-theme. */
function readToken(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return /^#[0-9a-f]{3,8}$/i.test(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

/**
 * THE SUMMARY COLUMN: three stacked cards.
 *   1. who the consultation is with (always visible)
 *   2. what the fee includes (accordion below 1000px, open above it)
 *   3. the total, with the bump's line while it is on (desktop only: on a
 *      phone the docked bar carries the total and the bump toggle)
 */
function OrderSummary({ bump, onRemoveBump }: { bump: boolean; onRemoveBump: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sum-stack">
      <div className="sum-expert">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="sum-expert-photo"
          src={asset(EXPERT.photo)}
          alt={EXPERT.name}
          width={720}
          height={960}
          decoding="async"
        />
        <div className="sum-expert-body">
          <span className="sum-expert-kicker">Your consultation is with</span>
          <span className="sum-expert-name">{EXPERT.name}</span>
          <span className="sum-expert-cred">{EXPERT.credential}</span>
          <p className="sum-expert-bio">
            Creator of the <b>Five Intelligence Method</b>. Has worked with{' '}
            <b>25,000+ clients</b> across <b>20+ countries</b> and authored <b>7 books</b>.
          </p>
        </div>
      </div>

      <div className="sum-inc">
        <button
          type="button"
          className="sum-inc-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="sum-details"
        >
          <span>What&rsquo;s included in your {feeLabel} consultation</span>
          <span className="sum-caret" aria-hidden>
            <CaretDownIcon />
          </span>
        </button>
        <ol id="sum-details" className={open ? 'sum-inc-list open' : 'sum-inc-list'}>
          {START_INCLUDED.map((it, i) => (
            <li key={it.title}>
              <span className="sum-inc-n" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>
                <b>{it.title}</b>
                <span>{it.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="sum-pay">
        {/* The bump's own line, only while it is on, with a way to take it
            back off from here. */}
        {bump && (
          <div className="sum-lines">
            <div className="sum-line">
              <span>Consultation</span>
              <span>{feeLabel}</span>
            </div>
            <div className="sum-line sum-line-bump">
              <span className="sum-bundle">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="sum-guide-thumb sum-guide-thumb-lg"
                  src={asset(BUMP_COVER)}
                  alt=""
                  width={240}
                  height={240}
                  decoding="async"
                />
                <span>
                  {BUMP_TITLE}
                  <button type="button" className="sum-bump-remove" onClick={onRemoveBump}>
                    Remove
                  </button>
                </span>
              </span>
              <span>{bumpLabel}</span>
            </div>
            <ul className="sum-guides">
              {BUMP_ITEMS.map((it) => (
                <li key={it.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="sum-guide-thumb"
                    src={asset(it.thumb)}
                    alt=""
                    width={240}
                    height={240}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{it.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="sum-total">
          <span className="sum-total-label">Total</span>
          <span key={totalLabel(bump)} className="sum-total-fig">
            {totalLabel(bump)}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * THE ORDER BUMP CARD.
 *
 * One <label> around one real checkbox, so the whole card is the tap target
 * and keyboard, screen readers and form semantics come for free. Every child
 * is a <span> because a label may only hold phrasing content; the list is
 * announced through role="list".
 *
 * The bottom strip is the visible "button": it restates the price and flips
 * to an "added" state, so the buyer always sees which way the order stands.
 */
function OrderBump({
  on,
  onChange,
  disabled,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className={on ? 'pay-bump on' : 'pay-bump'}>
      <input
        type="checkbox"
        className="bump-input"
        checked={on}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        aria-describedby="bump-lede"
      />

      <span className="bump-flag">
        <StarIcon size={11} />
        {BUMP_FLAG}
      </span>

      <span className="bump-head">
        <span className="bump-kicker">{BUMP_KICKER}</span>
        <span className="bump-price">+ {bumpLabel}</span>
      </span>
      <span id="bump-lede" className="bump-lede">
        {BUMP_LEDE}
      </span>

      <span className="bump-list" role="list">
        {BUMP_ITEMS.map((it) => (
          <span className="bump-item" role="listitem" key={it.title}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="bump-thumb"
              src={asset(it.thumb)}
              alt=""
              width={240}
              height={240}
              decoding="async"
            />
            <span>
              <b>{it.title}</b>
              <span>{it.sub}</span>
            </span>
          </span>
        ))}
      </span>

      <span className="bump-go" aria-hidden>
        <span className="bump-box" />
        <span className="bump-go-label">
          {on ? `Added to your order · ${bumpLabel}` : `Tap to add for ${bumpLabel} more`}
        </span>
      </span>
    </label>
  );
}

function Field({
  label,
  type,
  autoComplete,
  placeholder,
  value,
  onChange,
  bad,
  note,
}: {
  label: string;
  type: string;
  autoComplete: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  bad: boolean;
  note?: string;
}) {
  return (
    <label>
      <span className="f-label">{label}</span>
      <input
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={bad || undefined}
      />
      {note && <span className="f-note">{note}</span>}
    </label>
  );
}
