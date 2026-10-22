import type { CSSProperties } from 'react';
import { ExhibitRails, type Exhibit } from './ExhibitRails';
import { SectionMasthead } from './SectionMasthead';
import { StarIcon } from './icons';

/**
 * BEATS 3 / 4 · proof A: client stories (LIGHT-ALT).
 *
 * Two forms, as the copy separates them:
 *  · the exhibits: two rails, row 1 left to right, row 2 right to left
 *    (the copy's own instruction), mixing before/afters, reports and the
 *    two testimonial videos.
 *  · the two named case files: case cards, STATIC, side by side. Each
 *    figure strip is §4 magnitude, so it renders as a small ledger with the
 *    result lit. Static on purpose: two cards do not need a marquee, and it
 *    breaks the run of moving rows between the rails and the wall below.
 *
 * TO FILL: give each exhibit its `src` (or `vimeoId` + `poster`) and its
 * real pixel `w`/`h`. Encode images ~2x the drawn height (300px desktop →
 * ~600px tall WebP). Bump ASSET_V in the same pass.
 */
const BA = { kind: 'before-after', w: 1080, h: 1080 } as const;
const REPORT = { kind: 'report', w: 1000, h: 1414 } as const;
const VIDEO = { kind: 'video', w: 1920, h: 1080 } as const;

const ROW_A: Exhibit[] = [
  { ...BA, w: 692, h: 600, src: '/before-after/ba-01.webp', label: 'Client before and after 1' },
  { ...VIDEO, label: 'Testimonial 1' },
  { ...BA, w: 799, h: 600, src: '/before-after/ba-02.webp', label: 'Client before and after 2' },
  { ...VIDEO, label: 'Testimonial 2' },
  { ...BA, w: 900, h: 600, src: '/before-after/ba-03.webp', label: 'Client before and after 3' },
  { ...REPORT, label: 'Report 1' },
];
const ROW_B: Exhibit[] = [
  { ...BA, w: 628, h: 600, src: '/before-after/ba-04.webp', label: 'Client before and after 4' },
  { ...REPORT, label: 'Report 2' },
  { ...BA, w: 601, h: 600, src: '/before-after/ba-05.webp', label: 'Client before and after 5' },
  { ...REPORT, label: 'Report 3' },
  { ...BA, w: 463, h: 600, src: '/before-after/ba-06.webp', label: 'Client before and after 6' },
  { ...BA, w: 450, h: 600, src: '/before-after/ba-07.webp', label: 'Client before and after 7' },
];

type Cell = { k: string; v?: string; from?: string; to?: string; outcome?: boolean };
type Case = { name: string; meta: string; story: string; cells: Cell[] };

const CASES: Case[] = [
  {
    name: 'Nishank',
    meta: '38 | Singapore',
    story:
      'In just 4 months, Nishank went from 97 kg to 86 kg, losing 11 kg while also seeing major improvement in the digestive issues that had been affecting him for years. His acid reflux, bloating and post-meal discomfort reduced significantly, his energy improved, and he reached his lowest body weight in 15 years while continuing to stay active and play sports.',
    cells: [
      { from: '97', to: '86 KG', k: 'Weight' },
      { v: '11 KG', k: 'Lost', outcome: true },
      { v: 'Significantly Improved', k: 'Acid Reflux & Bloating' },
      { v: '15-Year Low', k: 'Body Weight' },
      { v: '4 Months', k: 'Duration' },
    ],
  },
  {
    name: 'Rupesh Kamdar',
    meta: '54',
    story:
      'In just 6 months, Rupesh saw a dramatic improvement in his fatty liver, with his liver fat fraction reducing from approximately 28.3% to 2.8–3.3% on MRI. Alongside this, his weight reduced from 102.6 kg to 93.3 kg, his digestion improved, and he was able to comfortably tolerate higher-protein foods again while continuing to manage a demanding work and travel schedule.',
    cells: [
      { from: '28.3%', to: '2.8–3.3%', k: 'Liver Fat Fraction', outcome: true },
      { from: '102.6', to: '93.3 KG', k: 'Weight' },
      { v: '9.3 KG', k: 'Weight Loss' },
      { v: 'Improved', k: 'Digestion & Protein Tolerance' },
      { v: '6 Months', k: 'Duration' },
    ],
  },
];

function Arrow() {
  return (
    <svg
      className="sdp-case-arrow"
      viewBox="0 0 24 24"
      aria-label="to"
      role="img"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function CaseCard({ c, i }: { c: Case; i: number }) {
  return (
    <article className="sdp-case" data-sdp-reveal style={{ '--d': `${0.06 + i * 0.08}s` } as CSSProperties}>
      <header className="sdp-case-head">
        <div>
          <h3 className="sdp-case-name">{c.name}</h3>
          <span className="sdp-case-meta">{c.meta}</span>
        </div>
        <span className="sdp-case-stars" role="img" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((s) => (
            <StarIcon key={s} size={14} />
          ))}
        </span>
      </header>

      <p className="sdp-case-story">{c.story}</p>

      <dl className="sdp-case-ledger">
        {c.cells.map((cell, n) => (
          <div
            className={`sdp-case-cell${cell.outcome ? ' is-outcome' : ''}${n === 0 ? ' is-wide' : ''}`}
            key={cell.k}
          >
            <dt className="sdp-case-k">{cell.k}</dt>
            <dd className="sdp-case-v">
              {cell.from ? (
                <>
                  <span className="from">{cell.from}</span>
                  <Arrow />
                  <span className="to">{cell.to}</span>
                </>
              ) : (
                cell.v
              )}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function Stories() {
  return (
    <section id="stories" className="sdp-proof sdp-light-alt">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              What If Your Next Scan Looked Different? <br className="sdp-br-desk" />
              These Client Stories Show What’s <em>Possible.</em>
            </>
          }
          delay=".06s"
        />
      </div>

      <div data-sdp-reveal style={{ '--d': '.1s' } as CSSProperties}>
        <ExhibitRails rowA={ROW_A} rowB={ROW_B} />
      </div>

      <div className="sdp-wrap">
        <div className="sdp-case-grid">
          {CASES.map((c, i) => (
            <CaseCard c={c} i={i} key={c.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
