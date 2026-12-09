import type { CSSProperties } from 'react';
import { feeLabel } from '@/lib/site';
import { asset } from './asset-version';
import { CtaLockup } from './CtaLockup';
import { StarIcon } from './icons';

/**
 * BEAT 1 · hero.
 *
 * Copy order, fixed: audience pill → three-tier H1 → deck → lead →
 * condition chips (the copy's 3 + 4 rows) → Dhvani's credential infographic →
 * CTA lockup → credibility table. The copy has no outcome-pill row, so none is built.
 */
const CHIP_ROWS = [
  ['Grades 1, 2 or 3 Fatty Liver', 'Belly Fat', 'High Cholesterol'],
  ['Constipation', 'IBS', 'Insulin Resistance', 'High BP'],
] as const;

/* Phone layout (≤640px only), as 3 lines: CSS `order` regroups the same chips,
   with two zero-height breaks between the lines. Desktop keeps CHIP_ROWS. */
const MOBILE_ORDER: Record<string, number> = {
  'Grades 1, 2 or 3 Fatty Liver': 1,
  'Belly Fat': 2,
  'High Cholesterol': 4,
  IBS: 5,
  'High BP': 6,
  Constipation: 8,
  'Insulin Resistance': 9,
};

const d =(s: string) => ({ '--d': s }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="sdp-hero">
      <div className="sdp-wrap sdp-hero-inner">
        <div className="sdp-eyebrow-pill">
          <span className="glowdot" aria-hidden />
          <span>
            For men &amp; women with grade 1, 2 or 3 fatty liver who want to improve their liver health
            naturally
          </span>
        </div>

        <h1 className="sdp-h1" data-sdp-reveal style={d('.06s')}>
          <span className="sdp-h1-l1">
            Reverse Fatty Liver <em>Naturally,</em>
          </span>
          <span className="sdp-h1-l2">
            Even With <mark className="sdp-h1-mark">High Cholesterol</mark>
          </span>
          <span className="sdp-h1-l3">
            or <mark className="sdp-h1-mark">Chronic Gut Issues</mark>
          </span>
        </h1>

        <p className="sdp-hero-sub" data-sdp-reveal style={d('.12s')}>
          Through A Personalised <strong>Root-Cause Approach</strong> Designed To Improve Liver Health
          Naturally.
        </p>

        <p className="sdp-hero-lead" data-sdp-reveal style={d('.15s')}>
          <strong>25,000+ clients across 20+ countries</strong> have reversed fatty liver and improved the
          metabolic concerns that often show up alongside it, including:
        </p>

        <div
          className="sdp-hero-markers"
          data-sdp-reveal
          style={d('.17s')}
          aria-label="Concerns clients were dealing with"
        >
          {CHIP_ROWS.map((row, r) => (
            <div className="sdp-hero-markers-row" key={r}>
              {row.map((m) => (
                <span
                  className="sdp-marker-chip"
                  key={m}
                  style={{ '--m-order': MOBILE_ORDER[m] ?? 99 } as CSSProperties}
                >
                  <span className="sdp-marker-dot" aria-hidden />
                  {m}
                </span>
              ))}
            </div>
          ))}
          <span className="sdp-marker-break" style={{ '--m-order': 3 } as CSSProperties} aria-hidden />
          <span className="sdp-marker-break" style={{ '--m-order': 7 } as CSSProperties} aria-hidden />
        </div>

        <div className="sdp-hero-portrait" data-sdp-reveal style={d('.22s')}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset('/health-achiever-infographic.webp')}
            alt="Dhvani Shah: 25,000+ clients in 20+ countries, Indian Achievers Forum 40 Under 40, 17+ years in liver, gut and metabolic health"
            width={1200}
            height={900}
            decoding="async"
          />
        </div>

        <div data-sdp-reveal style={d('.26s')}>
          <CtaLockup />
        </div>

        <div className="sdp-cred-row" data-sdp-reveal style={d('.34s')}>
          <div className="sdp-cred-card">
            <div className="sdp-cred-num">25,000+ Clients</div>
            <div className="sdp-cred-lbl">Coached Globally</div>
          </div>
          <div className="sdp-cred-card">
            <div className="sdp-cred-num">20+</div>
            <div className="sdp-cred-lbl">Countries</div>
          </div>
          <div className="sdp-cred-card">
            <div className="sdp-cred-num">
              5.0{' '}
              <span className="sdp-cred-star" aria-hidden>
                <StarIcon size={20} />
              </span>
            </div>
            <div className="sdp-cred-lbl">Client Rating</div>
          </div>
          <div className="sdp-cred-card is-price">
            <div className="sdp-cred-num">{feeLabel}</div>
            <div className="sdp-cred-lbl">To Start</div>
          </div>
        </div>
      </div>
    </section>
  );
}
