import type { CSSProperties } from 'react';
import { CtaLockup } from './CtaLockup';
import { CheckIcon } from './icons';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 2 · this is for you if (§2, one-sided ✓ self-recognition list).
 * The copy disqualifies nobody, so no ✗ column. Each row's opening clause is
 * set bold at the sentence's own seam; every word is the copy's.
 */
const ITEMS = [
  {
    head: 'Your ultrasound or FibroScan has already shown Grade 1, Grade 2 or Grade 3 fatty liver,',
    body: 'and you don’t want to wait until the next report gets worse before doing something about it.',
  },
  {
    head: 'You’re underweight or otherwise feel fit, eat well and exercise regularly,',
    body: 'yet your reports still show fatty liver.',
  },
  {
    head: 'Despite being on medication for high cholesterol or BP or diabetes, your reports are still not normal',
    body: 'and you’re being asked to increase the dose further.',
  },
  {
    head: 'You’re constantly bloated, acidic, constipated or uncomfortable after certain foods,',
    body: 'and you’ve been treating it like a separate gut issue instead of asking whether your liver and digestion are part of the same problem.',
  },
  {
    head: 'You’ve been told to lose weight, avoid oily food and exercise more.',
    body: 'You’ve tried some or all of it, but no one has really explained why the fat is accumulating in your liver in the first place.',
  },
  {
    head: 'Your cholesterol keeps coming back high or borderline,',
    body: 'and every conversation seems to end at “watch your diet” or “start medication,” without anyone connecting it back to what may be happening with your liver.',
  },
] as const;

export function ForYouIf() {
  return (
    <section id="for-you" className="sdp-who sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          eyebrow="For Men & Women Diagnosed With Fatty Liver Who Want To Reverse It Naturally"
          title={
            <>
              This Is For You <em>if:</em>
            </>
          }
          delay=".06s"
        />

        <ul className="sdp-who-list">
          {ITEMS.map((it, i) => (
            <li key={it.head} data-sdp-reveal style={{ '--d': `${0.04 + i * 0.05}s` } as CSSProperties}>
              <span className="ck" aria-hidden>
                <CheckIcon />
              </span>
              <span>
                <strong>{it.head}</strong> {it.body}
              </span>
            </li>
          ))}
        </ul>

        <div className="sdp-who-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
