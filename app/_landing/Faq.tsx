import { SectionMasthead } from './SectionMasthead';
import { PlusIcon } from './icons';

/**
 * BEAT 10 · FAQ (§5 ruled ledger, LIGHT). Native <details>, so it works
 * with no JS. Q1 opens on load. No "Most asked" pill: nobody has measured
 * which question is asked most.
 */
const QA = [
  {
    q: 'Will I have to follow a strict diet or stop eating the foods I enjoy?',
    a: 'No. The approach is not built around calorie counting or long lists of forbidden foods. Your nutrition protocol focuses on the right foods, combinations and timings for your body while keeping the plan practical for real life.',
  },
  {
    q: 'What makes this different from a regular fatty liver diet plan?',
    a: 'Instead of starting with a standard diet, the Five Intelligence Method looks at Food, Gut, Organ, Rhythm and Emotional Intelligence together to understand what may be out of alignment and what should be worked on first.',
  },
  {
    q: 'Can this help if I also have high cholesterol or digestive issues?',
    a: 'These concerns can sometimes appear alongside fatty liver. Your reports, digestion and overall health picture are reviewed together so the plan can account for what is relevant in your case.',
  },
  {
    q: 'I travel frequently and have an unpredictable work schedule. Will I still be able to follow the programme?',
    a: 'Yes. The programme is personalised around your actual routine rather than an ideal lifestyle. Food, movement and daily practices will be prescribed around your specific work, travel and social commitments.',
  },
  {
    q: 'How much exercise will I need to do?',
    a: 'The programme does not depend on extreme workouts. Movement is personalised to your body and starting point, alongside nutrition, sleep, breathwork and other recovery practices.',
  },
  {
    q: 'Will I Be Working Directly With Dhvani?',
    a: 'Team FIMS Clinic offers different programme formats. Depending on the programme you choose, you may work directly with Dhvani 1-on-1, or receive a combination of Dhvani’s involvement and ongoing support from the FIMS team throughout your journey.',
  },
  {
    q: 'What if I follow the programme and don’t see the agreed improvement?',
    a: 'The programme comes with a 100% results guarantee, subject to the agreed baseline, consistent participation and programme terms outlined above.',
  },
] as const;

export function Faq() {
  return (
    <section id="faq" className="sdp-faq sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              Frequently Asked <em>Questions</em>
            </>
          }
          delay=".06s"
        />

        <div className="sdp-faq-list">
          {QA.map((item, i) => (
            <details className="sdp-q" key={item.q} open={i === 0}>
              <summary className="sdp-q-head">
                <span className="sdp-q-text">
                  <span className="qn">Q.{String(i + 1).padStart(2, '0')}</span>
                  {item.q}
                </span>
                <span className="ic" aria-hidden>
                  <PlusIcon />
                </span>
              </summary>
              <div className="sdp-q-inner">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
