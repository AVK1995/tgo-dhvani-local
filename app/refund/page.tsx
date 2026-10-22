import type { Metadata } from 'next';

import '../legal.css';
import { LegalPage, type Clause } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Results Guarantee Policy',
  description: 'The ₹97 booking fee and our 100% Results Guarantee.',
  robots: { index: false, follow: false },
};

/* The client's Results Guarantee Policy, verbatim (supplied 2026-10-22).
   LegalPage numbers the clauses itself, so the copy's "1." to "10." prefixes
   are carried by that ordinal rather than repeated in the headings. */
const CLAUSES: Clause[] = [
  {
    id: 'booking-fee',
    heading: 'The ₹97 Booking Fee',
    body: (
      <>
        <p>
          The ₹97 paid on this website is a one-time booking fee used to secure your initial
          consultation.
        </p>
        <p>Because this amount reserves your consultation slot, it is non-refundable.</p>
        <p>
          This booking fee is separate from any programme you may choose to enrol into after your
          consultation.
        </p>
      </>
    ),
  },
  {
    id: 'guarantee',
    heading: 'Our 100% Results Guarantee',
    body: (
      <>
        <p>At the beginning of your programme, your starting point is assessed using areas such as:</p>
        <ul>
          <li>Liver reports</li>
          <li>Ultrasound, FibroScan, MRI or other relevant scans where available</li>
          <li>Fatty liver grade</li>
          <li>Relevant liver health markers</li>
          <li>Cholesterol where applicable</li>
          <li>Digestive health</li>
          <li>Current health concerns</li>
          <li>Lifestyle and daily routine</li>
          <li>Other information relevant to your individual case</li>
        </ul>
        <p>
          Your Five Intelligence assessment may also be used to understand what needs attention
          across Food, Gut, Organ, Rhythm and Emotional Intelligence.
        </p>
        <p>
          Based on your assessment, the specific liver health markers and improvements we will work
          towards during your programme will be agreed upon with you.
        </p>
        <p>
          If you complete the full 90-day programme, follow the agreed protocol consistently, and the
          agreed liver health markers have still not improved as planned, we will continue working
          with you beyond the initial 90 days until the agreed result is achieved.
        </p>
        <p>
          There is no additional programme fee for this extended support, provided all eligibility
          requirements below have been met.
        </p>
      </>
    ),
  },
  {
    id: 'eligibility',
    heading: 'Eligibility For The Results Guarantee',
    nav: 'Eligibility',
    body: (
      <>
        <p>To remain eligible for the Results Guarantee, you must:</p>
        <ul>
          <li>Follow your personalised nutrition and lifestyle protocol consistently.</li>
          <li>Attend the required reviews and check-ins.</li>
          <li>Submit requested progress updates and information on time.</li>
          <li>
            Provide relevant reports, scans, measurements or other requested progress data where
            applicable.
          </li>
          <li>
            Follow the agreed nutrition, movement, hydration, sleep, breathwork and recovery
            recommendations.
          </li>
          <li>Implement adjustments made to your programme as your body responds.</li>
          <li>Complete the initial 90-day programme from your official start date.</li>
          <li>Remain actively engaged throughout the programme.</li>
        </ul>
        <p>
          The Results Guarantee applies when the agreed programme has been followed consistently and
          in full.
        </p>
      </>
    ),
  },
  {
    id: 'markers',
    heading: 'Your Agreed Liver Health Markers',
    nav: 'Your agreed markers',
    body: (
      <>
        <p>The same markers or outcomes will not be appropriate for every client.</p>
        <p>Depending on your starting point, the agreed focus may include areas such as:</p>
        <ul>
          <li>Fatty liver grade</li>
          <li>Liver fat percentage where available</li>
          <li>Relevant liver-related reports</li>
          <li>Cholesterol</li>
          <li>Digestive health indicators</li>
          <li>Other measurable markers identified from your reports and assessment</li>
        </ul>
        <p>
          Your specific markers and the improvement being worked towards will therefore be based on
          your individual baseline, rather than one blanket result being promised to every client.
        </p>
        <p>These agreed markers form the basis of your 100% Results Guarantee.</p>
      </>
    ),
  },
  {
    id: 'progress',
    heading: 'How Your Progress Is Measured',
    nav: 'How progress is measured',
    body: (
      <>
        <p>
          Your progress is reviewed throughout the initial 90 days against the baseline established at
          the beginning of your programme.
        </p>
        <p>Depending on your individual case, this may include:</p>
        <ul>
          <li>Updated liver reports</li>
          <li>Repeat scans where appropriate</li>
          <li>Changes in agreed health markers</li>
          <li>Digestive improvements</li>
          <li>Relevant measurements</li>
          <li>Other agreed indicators of progress</li>
        </ul>
        <p>
          Your protocol may be adjusted throughout the programme based on how your body is responding
          and what needs attention next.
        </p>
      </>
    ),
  },
  {
    id: 'not-achieved',
    heading: 'What Happens If The Agreed Result Is Not Achieved In 90 Days?',
    nav: 'If the result is not achieved',
    body: (
      <>
        <p>If, after completing the initial 90 days:</p>
        <ul>
          <li>You have followed your agreed protocol consistently,</li>
          <li>Completed the required reviews and progress tracking,</li>
          <li>Implemented the recommendations provided,</li>
          <li>Supplied the reports and information required to assess your progress,</li>
        </ul>
        <p>
          and the agreed liver health markers have not improved as planned, your support will be
          extended beyond the initial 90 days without an additional programme fee until the agreed
          result is achieved.
        </p>
        <p>This is the basis of our 100% Results Guarantee.</p>
      </>
    ),
  },
  {
    id: 'does-not-apply',
    heading: 'When The Results Guarantee Does Not Apply',
    nav: 'When it does not apply',
    body: (
      <>
        <p>The Results Guarantee does not apply if:</p>
        <ul>
          <li>Required reviews or check-ins are repeatedly missed.</li>
          <li>Requested reports, scans, progress updates or other information are not provided.</li>
          <li>The personalised nutrition or lifestyle protocol is not followed consistently.</li>
          <li>Agreed recommendations or programme adjustments are repeatedly not implemented.</li>
          <li>The programme is discontinued before completing the initial 90 days.</li>
          <li>There is insufficient information available to objectively assess progress.</li>
          <li>You voluntarily pause, suspend or interrupt the programme without prior agreement.</li>
        </ul>
        <p>
          The guarantee is based on consistent participation from both sides. If the agreed process is
          not followed, continued support under the Results Guarantee cannot be provided.
        </p>
      </>
    ),
  },
  {
    id: 'not-identical',
    heading: 'Results Guarantee Does Not Mean Identical Results',
    nav: 'Not identical results',
    body: (
      <>
        <p>
          The Results Guarantee relates to the specific liver health improvements agreed upon for your
          individual case.
        </p>
        <p>It does not mean that every client is guaranteed:</p>
        <ul>
          <li>Complete fatty liver reversal within exactly 90 days</li>
          <li>The same reduction in fatty liver grade</li>
          <li>The same change in cholesterol</li>
          <li>The same timeline or degree of improvement</li>
        </ul>
        <p>
          Your starting health, severity, medical history and other individual factors may affect the
          nature and timeline of your progress.
        </p>
        <p>
          This is why your guarantee is based on agreed individual health markers, rather than one
          universal outcome.
        </p>
      </>
    ),
  },
  {
    id: 'medical-care',
    heading: 'Medical Care',
    body: (
      <>
        <p>
          The programme is designed to support the liver health markers and underlying health factors
          identified as relevant to your case.
        </p>
        <p>
          It is not a replacement for medical diagnosis, prescribed medication, scans or treatment
          from your doctor or another qualified healthcare professional.
        </p>
        <p>
          You should not stop, reduce or alter prescribed medication without consulting the
          healthcare professional responsible for your medical care.
        </p>
      </>
    ),
  },
  {
    id: 'commitment',
    heading: 'Our Commitment',
    body: (
      <>
        <p>We believe results require commitment from both sides.</p>
        <p>
          From our side, we commit to providing a personalised programme, regular reviews, ongoing
          guidance and adjustments based on how your body responds.
        </p>
        <p>
          From your side, we ask that you follow the agreed programme consistently and complete the
          required participation steps.
        </p>
        <p>
          If you do that and the agreed liver health markers have not improved as planned within the
          initial 90 days, we keep working with you until the agreed result is achieved.
        </p>
        <p>That is our 100% Results Guarantee.</p>
      </>
    ),
  },
];

export default function RefundPage() {
  return (
    <LegalPage
      eyebrow="Results Guarantee"
      title={
        <>
          Results Guarantee <em>Policy</em>
        </>
      }
      lede={
        <>
          <p>
            Our goal is to help you improve the liver health markers identified as relevant to your
            individual starting point through a personalised 90-day nutrition, lifestyle and
            metabolic health programme.
          </p>
          <p>
            Every client begins with a different fatty liver grade, scan history, digestion pattern,
            lifestyle and overall health profile. That is why we do not set the exact same outcome for
            every person.
          </p>
          <p>
            Instead, your starting point is assessed, the relevant liver health markers are
            identified, and the specific improvements we will work towards are agreed upon before or at
            the beginning of your programme.
          </p>
          <p>
            When the agreed programme is followed consistently, your journey is backed by our 100%
            Results Guarantee.
          </p>
        </>
      }
      updated="26 September 2026"
      clauses={CLAUSES}
      close={{
        heading: (
          <>
            Questions about the <em>guarantee</em>?
          </>
        ),
        body: 'Write to us at the email address below.',
      }}
    />
  );
}
