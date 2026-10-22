import type { CSSProperties } from 'react';
import { asset } from './asset-version';
import { CtaLockup } from './CtaLockup';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 4b · proof B: the conversation wall (§6 volume, LIGHT).
 * The claim is the count, so the form is the counter-scrolling wall: two
 * rows, row 1 left to right, row 2 right to left, as the copy asks.
 *
 * Screenshots are public/client-results/cr-NN.webp, 520px tall, shown at
 * their own ratio (fixed height, nothing cropped).
 *
 * Twenty screenshots, ten per row, each row then repeating its first four. A
 * row loops by sliding half its track, so one set must be wider than the
 * screen: the repeats take both rows past ~2,600px at 260px tall. Near-
 * duplicate captures of the same chat (13/14, 16/19, 9/17, 10/12/18) sit in
 * different rows or far apart.
 */
type Shot = { n: number; w: number; h: number };

const SHOTS: Record<number, Shot> = {
  1: { n: 1, w: 547, h: 520 },
  2: { n: 2, w: 812, h: 520 },
  3: { n: 3, w: 345, h: 520 },
  4: { n: 4, w: 391, h: 520 },
  5: { n: 5, w: 239, h: 520 },
  6: { n: 6, w: 239, h: 520 },
  7: { n: 7, w: 418, h: 520 },
  8: { n: 8, w: 239, h: 520 },
  9: { n: 9, w: 239, h: 520 },
  10: { n: 10, w: 239, h: 520 },
  11: { n: 11, w: 300, h: 520 },
  12: { n: 12, w: 290, h: 520 },
  13: { n: 13, w: 375, h: 520 },
  14: { n: 14, w: 517, h: 520 },
  15: { n: 15, w: 401, h: 520 },
  16: { n: 16, w: 293, h: 520 },
  17: { n: 17, w: 308, h: 520 },
  18: { n: 18, w: 274, h: 520 },
  19: { n: 19, w: 239, h: 520 },
  20: { n: 20, w: 239, h: 520 },
};

/* Wide and tall alternate so the row does not bunch up. */
const ORDER_1 = [2, 9, 1, 13, 5, 16, 4, 12, 20, 11];
const ORDER_2 = [7, 10, 14, 3, 17, 6, 15, 19, 8, 18];
const ROW_1: Shot[] = [...ORDER_1, ...ORDER_1.slice(0, 4)].map((n) => SHOTS[n]);
const ROW_2: Shot[] = [...ORDER_2, ...ORDER_2.slice(0, 4)].map((n) => SHOTS[n]);

function Card({ shot }: { shot: Shot }) {
  const id = String(shot.n).padStart(2, '0');
  const label = `Client conversation ${id}`;
  return (
    <div className="sdp-wa-card" style={{ '--ar': (shot.w / shot.h).toFixed(4) } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(`/client-results/cr-${id}.webp`)}
        alt={label}
        width={shot.w}
        height={shot.h}
        loading="eager"
        fetchPriority="low"
        decoding="async"
      />
    </div>
  );
}

function Row({ items, dir }: { items: Shot[]; dir: 'ltr' | 'rtl' }) {
  return (
    <div className={`sdp-wa-row ${dir}`}>
      <div className="sdp-wa-track">
        {items.map((shot, i) => (
          <Card key={`a${i}`} shot={shot} />
        ))}
        <div className="sdp-wa-dup" aria-hidden>
          {items.map((shot, i) => (
            <Card key={`b${i}`} shot={shot} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ConversationWall() {
  return (
    <section id="conversations" className="sdp-wa sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              Thousands Of Conversations. <br className="sdp-br-desk" />
              Hundreds Of Real Health <em>Breakthroughs.</em>
            </>
          }
          delay=".06s"
        />
      </div>

      <div className="sdp-wa-rows" data-sdp-reveal style={{ '--d': '.12s' } as CSSProperties}>
        <Row items={ROW_1} dir="ltr" />
        <Row items={ROW_2} dir="rtl" />
      </div>

      <div className="sdp-wrap">
        <div className="sdp-proof-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
