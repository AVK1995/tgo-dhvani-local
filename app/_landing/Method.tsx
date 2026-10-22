import { asset } from './asset-version';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 6 · the signature method (LIGHT-ALT).
 *
 * The client's own Five Intelligence Method infographic, then the copy's
 * pull-quote as the convergence.
 */
export function Method() {
  return (
    <section id="method" className="sdp-mech sdp-light-alt">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              The Signature Method Behind <br className="sdp-br-desk" />
              Dhvani’s <em>Root-Cause Approach</em>
            </>
          }
          sub="The Five Intelligence Method looks at Food, Gut, Organ, Rhythm and Emotional Intelligence together to understand where your body is out of alignment and what needs to change first."
          delay=".06s"
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="sdp-method-img"
          src={asset('/five-intelligence-method.webp')}
          alt="The Five Intelligence Method: Food, Gut, Organ, Rhythm and Emotional Intelligence"
          width={1536}
          height={1024}
          loading="lazy"
          decoding="async"
          data-sdp-reveal
        />

        <blockquote className="sdp-pull" data-sdp-reveal>
          <p>
            The liver may be where the problem shows up. <em>The Five Intelligence Method helps us understand what is feeding it.</em>
          </p>
        </blockquote>
      </div>
    </section>
  );
}
