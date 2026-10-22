import './landing.css';

import { AnnounceStrip } from './AnnounceStrip';
import { ConversationWall } from './ConversationWall';
import { Expert } from './Expert';
import { Faq } from './Faq';
import { Finale } from './Finale';
import { ForYouIf } from './ForYouIf';
import { Guarantee } from './Guarantee';
import { Hero } from './Hero';
import { Included } from './Included';
import { Method } from './Method';
import { ScrollReveal } from './ScrollReveal';
import { StickyCta } from './StickyCta';
import { Stories } from './Stories';
import { TrustRow } from './TrustRow';

/**
 * Dhvani Shah · fatty liver VSL landing page. SDP VSL skin, beat by beat:
 *
 *   0a announcement strip   §11 chrome            brand bar
 *   0b trust row            §12                   light-alt strip
 *   1  hero / VSL           §8 focal media        stage
 *   2  this is for you if   §2 one-sided ✓ list   LIGHT
 *   3/4 client stories      §6 rails + §4 cases   LIGHT-ALT
 *   4b conversation wall    §6 volume             LIGHT
 *   5  specialist           TEXT + contact sheet  DARK
 *   6  signature method     five lenses + pull    LIGHT-ALT
 *   7  what's included      §3 programme grid     LIGHT
 *   8  guarantee            seal card + terms     DARK
 *   10 faq                  §5 ruled ledger       LIGHT
 *   11 finale               the peak              DARK
 *   12 sticky cta           chrome
 *
 * Beat 9 (Two Choices) is absent: the copy has no decision beat.
 */
export default function LandingPage() {
  return (
    <main className="sdp-root">
      <ScrollReveal />
      <AnnounceStrip />
      <TrustRow />
      <Hero />
      <ForYouIf />
      <Stories />
      <ConversationWall />
      <Expert />
      <Method />
      <Included />
      <Guarantee />
      <Faq />
      <Finale />
      <StickyCta />
    </main>
  );
}
