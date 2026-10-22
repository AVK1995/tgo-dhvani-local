import type { CSSProperties } from 'react';
import { feeLabel } from '@/lib/site';
import { CtaLockup } from './CtaLockup';
import { ArrowDownIcon, StarIcon } from './icons';
import { VslFrame } from './VslFrame';

/**
 * BEAT 1 · hero / VSL (§8 focal media, the heaviest composite).
 *
 * Copy order, fixed: audience pill → three-tier H1 → deck → lead →
 * condition chips (the copy's 3 + 4 rows) → watch cue → VSL → CTA lockup →
 * credibility table. The copy has no outcome-pill row, so none is built.
 */
const CHIP_ROWS = [
  ['Grades 1, 2 or 3 Fatty Liver', 'Belly Fat', 'High Cholesterol'],
  ['Constipation', 'IBS', 'Insulin Resistance', 'High BP'],
] as const;

const d = (s: string) => ({ '--d': s }) as CSSProperties;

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
                <span className="sdp-marker-chip" key={m}>
                  <span className="sdp-marker-dot" aria-hidden />
                  {m}
                </span>
              ))}
            </div>
          ))}
        </div>

        <a className="sdp-above-vsl" href="#vsl" data-sdp-reveal style={d('.20s')}>
          Watch the short video below
          <span className="sdp-above-vsl-arrow" aria-hidden>
            <ArrowDownIcon />
          </span>
        </a>

        <VslFrame />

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
