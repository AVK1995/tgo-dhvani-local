import { CtaLockup } from './CtaLockup';
import { CheckIcon, ShieldCheckIcon } from './icons';

/**
 * BEAT 8 · guarantee (seal card, DARK: risk).
 * The promise is an assurance, so it is type. "What We Ask In Return" is a
 * set of terms, so it earns rows. The fifth term has no explanation in the
 * copy and gets none.
 */
const ASKS = [
  {
    head: 'Your starting point is assessed on Day 1.',
    body: 'We establish your baseline using your liver reports, scans, fatty liver grade, digestion, lifestyle and other relevant health markers.',
  },
  {
    head: 'Your 90-day plan is built around your baseline.',
    body: 'Your personalised protocol is created based on what your reports and Five Intelligence assessment show needs attention first.',
  },
  {
    head: 'You follow the programme consistently.',
    body: 'You follow your nutrition and lifestyle protocol, attend the required reviews, share progress updates and implement the agreed recommendations consistently.',
  },
  {
    head: 'Your progress is tracked throughout the 90 days.',
    body: 'Your results are reviewed against your starting baseline, with your plan adjusted based on how your body responds.',
  },
  { head: 'The 90 days run from your programme start date.' },
] as const;

export function Guarantee() {
  return (
    <section id="guarantee" className="sdp-guar sdp-dark">
      <div className="sdp-wrap">
        <div className="sdp-guarantee-card" data-sdp-reveal>
          <div className="sdp-guarantee-icon" aria-hidden>
            <ShieldCheckIcon size={42} />
          </div>

          <h2 className="sdp-h2 sdp-guarantee-h">
            100% <em>Results</em> Guarantee
          </h2>

          <p className="sdp-guarantee-promise">
            Improve Your Agreed Liver Health Markers In 90 Days, Or We Keep Working With You Until You Do.
          </p>

          <div className="sdp-ask">
            <h3 className="sdp-ask-title">What We Ask In Return</h3>
            <ul>
              {ASKS.map((a) => (
                <li className="sdp-ask-row" key={a.head}>
                  <span className="sdp-ask-ck" aria-hidden>
                    <CheckIcon />
                  </span>
                  <div>
                    <strong className="sdp-ask-head">{a.head}</strong>
                    {'body' in a && <p>{a.body}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sdp-guar-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
