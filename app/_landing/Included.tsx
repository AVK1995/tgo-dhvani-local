import type { CSSProperties, ReactNode } from 'react';
import { CtaLockup } from './CtaLockup';
import {
  BookIcon,
  CalendarCheckIcon,
  CapsuleIcon,
  ChatSupportIcon,
  ClipboardPulseIcon,
  CycleIcon,
  DropletIcon,
  MoonIcon,
} from './icons';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 7 · what's included (§3 accumulation, LIGHT).
 * Eight components that run together, so one distinct glyph per card and
 * NO ordinal (blueprint beat 7). Titles and descriptions verbatim. The
 * closing line is a stance, so it is set as type, not a component.
 */
const ITEMS: { title: string; desc: string; icon: ReactNode }[] = [
  {
    title: '1-ON-1 BODY-CONSTITUTION & ROOT-ORGAN ASSESSMENT',
    desc: 'Your journey begins with a personalised assessment to understand your body constitution, current health patterns and the root organ that needs attention first.',
    icon: <ClipboardPulseIcon />,
  },
  {
    title: 'PERSONALISED NUTRITION & DEEP HYDRATION PLAN',
    desc: 'Your plan is built around your body type, digestion, routine, food preferences and liver health, with personalised food combinations, timings and deep hydration strategies.',
    icon: <DropletIcon />,
  },
  {
    title: 'PATTERN CORRECTION & BODY-RHYTHM ALIGNMENT',
    desc: 'We work on the everyday patterns that influence how your body functions, including hunger cues, cravings, recovery hours, productivity patterns, movement, breath and sleep rhythms.',
    icon: <CycleIcon />,
  },
  {
    title: 'TAILORED RECOVERY PLAN',
    desc: 'You receive personalised guidance around movement, breathwork, sleep and recovery practices based on what your body needs, without forcing you into extreme workouts or rigid routines.',
    icon: <MoonIcon />,
  },
  {
    title: 'WEEKLY PROGRESS REVIEWS',
    desc: 'Your progress is reviewed every week by Dhvani or her team, so your plan can be refined based on how your body is responding, your lifestyle and your ongoing results.',
    icon: <CalendarCheckIcon />,
  },
  {
    title: 'DAILY WHATSAPP SUPPORT',
    desc: 'You get ongoing WhatsApp support for questions, implementation challenges and day-to-day guidance, so you are not left figuring out the plan on your own.',
    icon: <ChatSupportIcon />,
  },
  {
    title: 'REAL-LIFE FOOD GUIDES & RECIPES',
    desc: 'You get access to recipe guides and an eating-out guide so you know what to choose at home, at restaurants or while travelling without feeling like the programme only works in a perfect routine.',
    icon: <BookIcon />,
  },
  {
    title: 'SUPPLEMENT & SOS REMEDY GUIDES',
    desc: 'You also receive a supplement guide and SOS remedy guide for common ailments, giving you practical support for situations that come up during and even after the programme.',
    icon: <CapsuleIcon />,
  },
];

export function Included() {
  return (
    <section id="included" className="sdp-prog sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              What’s Included In Your <em>90-Day</em> Programme
            </>
          }
          sub="Everything you need to understand what is driving your fatty liver and systematically work on it from the root."
          delay=".06s"
        />

        <div className="sdp-prog-grid">
          {ITEMS.map((it, i) => (
            <article
              className="sdp-prog-card"
              key={it.title}
              data-sdp-reveal
              style={{ '--d': `${0.04 + (i % 4) * 0.06}s` } as CSSProperties}
            >
              <span className="sdp-prog-icon" aria-hidden>
                {it.icon}
              </span>
              <h3 className="sdp-prog-title">{it.title}</h3>
              <p className="sdp-prog-desc">{it.desc}</p>
            </article>
          ))}
        </div>

        <p className="sdp-prog-close" data-sdp-reveal>
          We Cover You <em>For Life,</em> Not Just For 3 Months.
        </p>

        <div className="sdp-prog-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
