import type { CSSProperties } from 'react';
import { asset } from './asset-version';
import { MediaPlaceholder } from './MediaPlaceholder';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEATS 5a / 5b · meet your metabolic health specialist (DARK: authority).
 *
 * 5b, the bio, is TEXT: prose set as prose. Its third paragraph is a
 * credential list, but it is written as a sentence, so the figures are set
 * in bold inside it rather than lifted into pills that would repeat it.
 *
 * 5a is the nine pictures: a contact sheet, fixed height and natural width,
 * so nothing a picture carries (a book cover, an award, a caption) is
 * cropped. Static wrapped grid on desktop; on phones one auto-scrolling row
 * (the second set is the loop's duplicate, hidden on desktop).
 *
 * The pictures are public/media-release/media-NN.webp, 360px tall (2x the
 * drawn 180px), ordered award, TV, press, then events.
 */
const PHOTO = { src: '/dhvani-shah.webp', w: 720, h: 960 };

type Pic = { src: string; w: number; h: number; alt: string };
const PICS: Pic[] = [
  { src: '/media-release/media-01.webp', w: 360, h: 360, alt: 'Dhvani Shah recognised among the Indian Achievers’ Club 40 Under 40, 2024' },
  { src: '/media-release/media-02.webp', w: 288, h: 360, alt: 'Dhvani Shah featured on ET Now Swadesh, Consumer Is King' },
  { src: '/media-release/media-03.webp', w: 291, h: 360, alt: 'Dhvani Shah featured in a Gujarati newspaper health page' },
  { src: '/media-release/media-04.webp', w: 391, h: 360, alt: 'Dhvani Shah’s article in a Gujarati newspaper' },
  { src: '/media-release/media-05.webp', w: 116, h: 360, alt: 'Dhvani Shah in a newspaper health column' },
  { src: '/media-release/media-06.webp', w: 540, h: 360, alt: 'Dhvani Shah being honoured at an Aahaar Arogyam event' },
  { src: '/media-release/media-07.webp', w: 480, h: 360, alt: 'Dhvani Shah speaking at AASPICON 2025' },
  { src: '/media-release/media-08.webp', w: 540, h: 360, alt: 'Dhvani Shah at a community career guidance event' },
  { src: '/media-release/media-09.webp', w: 202, h: 360, alt: 'Dhvani Shah receiving an award on stage' },
];

function SheetPic({ p }: { p: Pic }) {
  return (
    <div className="sdp-sheet-pic" style={{ '--ar': (p.w / p.h).toFixed(4) } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(p.src)} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
    </div>
  );
}

export function Expert() {
  return (
    <section id="expert" className="sdp-coach sdp-dark">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              Meet Your <br className="sdp-br-desk" />
              <em>Metabolic Health Specialist</em>
            </>
          }
          delay=".06s"
        />

        <div className="sdp-coach-grid">
          <div className="sdp-coach-photo" data-sdp-reveal>
            {PHOTO.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={asset(PHOTO.src)}
                alt="Dhvani Shah"
                width={PHOTO.w}
                height={PHOTO.h}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <MediaPlaceholder ratio={`${PHOTO.w} / ${PHOTO.h}`} label="Dhvani’s photo" note="Portrait · 3:4 assumed" />
            )}
          </div>

          <div className="sdp-coach-body" data-sdp-reveal style={{ '--d': '.1s' } as CSSProperties}>
            <p className="lede">
              <strong>Dhvani Shah</strong> is a Registered Dietitian with a post-graduation in Nutrition and
              the creator of the <strong>Five Intelligence Method</strong>, a personalised system that looks
              at Food, Gut, Organ, Rhythm and Emotional Intelligence together to identify what the body is
              struggling with at the root level.
            </p>
            <p>
              Her approach combines modern nutrition with Indian and Asian health systems, including
              acupuncture, elemental nutrition and the six-taste system, to build highly individualised
              strategies around each client’s health, lifestyle and body patterns.
            </p>
            <p>
              She has worked with <strong>25,000+ clients</strong> across <strong>20+ countries</strong>,
              conducted <strong>600+ workshops</strong>, authored <strong>7 books</strong> and developed{' '}
              <strong>60+ health food products</strong> for brands, while also being recognised by the{' '}
              <strong>Indian Achievers Forum’s 40 Under 40</strong>.
            </p>
          </div>
        </div>

        <div className="sdp-sheet" aria-label="Pictures of Dhvani’s work" data-sdp-reveal>
          <div className="sdp-sheet-track">
            {PICS.map((p, i) => (
              <SheetPic key={i} p={p} />
            ))}
            <div className="sdp-sheet-dup" aria-hidden>
              {PICS.map((p, i) => (
                <SheetPic key={i} p={{ ...p, alt: '' }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
