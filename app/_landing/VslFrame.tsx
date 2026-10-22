import type { CSSProperties } from 'react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { PlayIcon } from './icons';

/**
 * BEAT 1 focal · the VSL frame (§8).
 *
 * No video yet: a 16:9 placeholder with an INERT, unlit disc (a play button
 * that plays nothing is a lie). Put the Vimeo id in VIMEO_ID and the player
 * mounts directly with its own controls. If the film is not 16:9, change
 * `.sdp-vsl` aspect-ratio in landing.css in the same pass.
 */
const VIMEO_ID = '';

export function VslFrame() {
  return (
    <div className="sdp-vsl-frame" id="vsl" data-sdp-reveal style={{ '--d': '.22s' } as CSSProperties}>
      {VIMEO_ID ? (
        <div className="sdp-vsl playing">
          <iframe
            src={`https://player.vimeo.com/video/${VIMEO_ID}?title=0&byline=0&portrait=0&dnt=1`}
            title="Watch the short video"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="sdp-vsl">
          <MediaPlaceholder ratio="16 / 9" kind="film" label="VSL video · Dhvani Shah" note="16:9 · Vimeo link" />
          <span className="sdp-vsl-disc pending" aria-hidden>
            <PlayIcon />
          </span>
        </div>
      )}
    </div>
  );
}
