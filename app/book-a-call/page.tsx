'use client';

/**
 *   checkout -> PAYMENT -> /book-a-call?p=<payment_id> -> BOOKING -> /thank-you
 *
 * The first page after a payment: it fires GA4's purchase keyed on the payment
 * id (Meta's Purchase is the webhook's) and saves the payment id for
 * /thank-you, which fires Schedule after hashboard's booking redirect.
 */

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';

import { SiteFooter } from '@/components/shared/SiteFooter';
import { feeLabel } from '@/lib/site';
import { EMAIL_LABEL, LEGAL, PHONE_DIGITS } from '@/lib/legal';
import { FAQ_TRAVEL, FAQ_WHO, START_TITLE } from '@/lib/offer';
import { AlertIcon, WhatsappIcon } from '@/components/shared/icons';
import { trackPurchase, trackViewItem } from '@/lib/track';
import { PAY_KEY } from '@/lib/booking';

/** The client's booking page (hashboard, supplied 2026-10-22). Plain iframe:
 *  hashboard has no embed script or booking callback. Its event-type redirect
 *  must point at /thank-you, which breaks out of this iframe and fires Schedule
 *  (components/shared/BookingHandoff.tsx). */
const BOOKING_URL = 'https://cal.hashboard.in/fimscliniq/discovery-call-with-dhvani';

/* The "cannot find a time" section uses the site-wide number (lib/legal.ts). */
const RESCUE_WA_DIGITS = PHONE_DIGITS;
const RESCUE_WA_LABEL = LEGAL.phone;

const RESCUE_WA_TEXT = encodeURIComponent(
  "Hi, I've paid but none of the listed slots work for me. My details: Name: | Email: | Phone: | Preferred day and time:",
);
const RESCUE_MAILTO = LEGAL.email
  ? `mailto:${LEGAL.email}?subject=${encodeURIComponent('Booking: preferred slot request')}&body=${encodeURIComponent(
      'Name:\nEmail:\nPhone:\nPreferred day and time:\n',
    )}`
  : '';

const REASSURANCES = [
  ['Confirmation by email', 'It arrives the moment you book, with the joining details.'],
  ['Reschedule if life happens', 'Your confirmation email carries the link to move your slot.'],
] as const;

/* The guarantee's own baseline list, from the landing copy, in its order. */
const HAVE_READY = [
  { title: 'Your liver reports and scans', body: 'Your ultrasound or FibroScan, and your fatty liver grade if it has been given.' },
  { title: 'Your other reports', body: 'Cholesterol and any other recent blood work you have.' },
  { title: 'Your digestion and lifestyle', body: 'How you eat, sleep and move on a normal day, not an ideal one.' },
] as const;

const FAQS = [FAQ_WHO, FAQ_TRAVEL];

export default function BookACallPage() {
  return (
    <Suspense fallback={null}>
      <BookACall />
    </Suspense>
  );
}

function BookACall() {
  const params = useSearchParams();
  const paymentId = params.get('p') ?? '';
  /* Set by the checkout when the order bump was in the paid order, so this
     browser-side GA4 purchase reports the same total as the webhook's. */
  const withBump = params.get('b') === '1';
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    if (paymentId) trackPurchase(paymentId, withBump);
  }, [paymentId, withBump]);

  /* A UPI buyer can come back hours later straight onto this page. */
  const arrived = useRef(false);
  useEffect(() => {
    if (arrived.current) return;
    arrived.current = true;
    trackViewItem();
  }, []);

  useEffect(() => {
    if (!paymentId) return;
    try {
      sessionStorage.setItem(PAY_KEY, paymentId);
    } catch {
      /* private mode: Schedule still fires, without the payment id */
    }
  }, [paymentId]);

  /* The iframe's load event is the only readiness signal a cross-origin
     frame gives. No load in 12s: show the direct link. */
  useEffect(() => {
    const t = window.setTimeout(() => setState((s) => (s === 'ready' ? s : 'failed')), 12000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="dh-book">
      <div className="bk-strip">
        <span className="bk-strip-tick" aria-hidden>
          ✓
        </span>
        Payment received
        <span className="bk-strip-sep" aria-hidden>
          ·
        </span>
        1 step left
      </div>

      <section className="bk-body">
        <div className="wrap">
          <ol className="bk-steps" aria-label="Progress">
            <li className="done">
              <span className="bk-dot" aria-hidden>
                ✓
              </span>
              Paid
            </li>
            <li className="now" aria-current="step">
              <span className="bk-dot" aria-hidden>
                2
              </span>
              Pick your time
            </li>
          </ol>

          <div className="bk-mast">
            <span className="bk-pill">One step left</span>
            <h1>
              Pick a time. <em>Bring your reports.</em>
            </h1>
            <p className="bk-deck">
              Your {feeLabel} is in. Now put a date against it, so your plan can start from your
              actual reports rather than assumptions.
            </p>
          </div>

          <div className="bk-card bk-wide" id="calendar">
            <div className="bk-card-head">
              <h2>Pick a slot that works for you</h2>
              <p>All times are shown in your own time zone.</p>
            </div>

            <div className={state === 'ready' ? 'bk-cal-inset ready' : 'bk-cal-inset'}>
              {state !== 'ready' && (
                <p className={state === 'loading' ? 'bk-cal-note' : `bk-cal-note ${state}`}>
                  {state === 'failed'
                    ? 'The calendar could not load here. Use the direct link below and your booking will work exactly the same.'
                    : 'Loading the calendar.'}
                </p>
              )}
              <div className="bk-cal">
                <iframe
                  src={BOOKING_URL}
                  title="Book 45 min Discovery call"
                  style={{ width: '100%', height: '750px', border: 0, borderRadius: '12px' }}
                  loading="lazy"
                  allow="camera; microphone; fullscreen"
                  onLoad={() => setState('ready')}
                />
              </div>
            </div>

            <p className="bk-direct">
              Calendar not showing?{' '}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Open the booking page directly
              </a>
              .
            </p>

            <ul className="bk-reassure">
              {REASSURANCES.map(([t, b]) => (
                <li key={t}>
                  <span className="bk-check" aria-hidden>
                    ✓
                  </span>
                  <span>
                    <b>{t}.</b> {b}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bk-rescue bk-wide">
            <span className="bk-rescue-eyebrow">
              <AlertIcon size={14} />
              Preferred slot not available?
            </span>
            <h2>Cannot find a time that works for you?</h2>
            <p>
              You have already paid and your place is held, so you will not lose it. If none of
              the times above suit you, send us your{' '}
              <strong>name, email, phone number and your preferred day and time</strong>, and we
              will set up your slot personally.
            </p>
            <div className="bk-rescue-acts">
              <a
                className="bk-rescue-wa"
                href={`https://wa.me/${RESCUE_WA_DIGITS}?text=${RESCUE_WA_TEXT}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsappIcon size={17} />
                Message us on WhatsApp
              </a>
              {RESCUE_MAILTO ? (
                <a className="bk-rescue-mail" href={RESCUE_MAILTO}>
                  Email us
                </a>
              ) : null}
            </div>
            <p className="bk-rescue-direct">
              <a href={`https://wa.me/${RESCUE_WA_DIGITS}`} target="_blank" rel="noopener noreferrer">
                {RESCUE_WA_LABEL}
              </a>
              <span aria-hidden> · </span>
              {LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : EMAIL_LABEL}
            </p>
          </div>

          <h2 className="bk-h2">
            What to have <em>ready</em>
          </h2>
          <p className="bk-h2-sub">The baseline your plan is built from.</p>
          <ol className="bk-value">
            {HAVE_READY.map((w, i) => (
              <li key={w.title}>
                <span className="bk-ord">{String(i + 1).padStart(2, '0')}</span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </li>
            ))}
          </ol>

          <div className="bk-nudge">
            <h2>
              The slot is the part people leave <em>for Monday.</em>
            </h2>
            <p>
              Paying was the decision. Booking is the one that puts a date on it. {START_TITLE}{' '}
              is already paid for; it just needs a time against it.
            </p>
            <a className="bk-btn" href="#calendar">
              Pick my slot
              <span aria-hidden>&nbsp;&rarr;</span>
            </a>
          </div>

          <h2 className="bk-h2">Two quick questions before you book</h2>
          <div className="bk-faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          <div className="bk-final">
            <h2>
              You&rsquo;ve paid. Now <em>lock the time.</em>
            </h2>
            <p>One slot. Then the reading of your reports begins.</p>
            <a className="bk-btn lg" href="#calendar">
              Take me to the calendar
              <span aria-hidden>&nbsp;&rarr;</span>
            </a>
          </div>

          <p className="bk-help">
            Trouble booking? Write to{' '}
            {LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : EMAIL_LABEL} or call{' '}
            {LEGAL.phoneHref ? <a href={`tel:${LEGAL.phoneHref}`}>{LEGAL.phone}</a> : LEGAL.phone}.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
