/**
 * Line glyphs for the landing page. The copy's emoji become one-colour
 * glyphs; the labels beside them stay verbatim.
 */

type IconProps = { size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': true as const,
  focusable: false as const,
});

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function StarIcon({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} fill="currentColor">
      <path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z" />
    </svg>
  );
}

/** 💵 */
export function CashIcon({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <rect x="2.6" y="6" width="18.8" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 9.4v.01M18 14.6v.01" />
    </svg>
  );
}

/** 🌍 */
export function GlobeIcon({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

/** 🛡️ */
export function ShieldCheckIcon({ size = 18 }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.5l8 3v6.7c0 4.9-3.4 9.2-8 10-4.6-.8-8-5.1-8-10V5.5l8-3z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

export function UsersIcon({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.2 20c0-3.2 2.6-5.6 5.8-5.6s5.8 2.4 5.8 5.6" />
      <path d="M15.6 5.2a3.2 3.2 0 0 1 0 6M17.6 14.6c1.9.7 3.2 2.6 3.2 5.4" />
    </svg>
  );
}

export function CheckIcon({ size = 13 }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 14 }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDownIcon({ size = 14 }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v14M6 13l6 6 6-6" />
    </svg>
  );
}

export function PlayIcon({ size = 26 }: IconProps) {
  return (
    <svg {...base(size)} fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export function PlusIcon({ size = 14 }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CloseIcon({ size = 18 }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ImageGlyph({ size = 30 }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <circle cx="8.5" cy="10" r="1.6" />
      <path d="M4 17l4.8-4.6a2 2 0 0 1 2.7-.1L20 19" />
    </svg>
  );
}

export function FilmGlyph({ size = 30 }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M2.5 9h19M2.5 15h19M7.5 5v14M16.5 5v14" />
    </svg>
  );
}

/* ── The five intelligences ─────────────────────────────────────── */

export function FoodIcon({ size = 24 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M15.4 8.8c0 3-2 5.2-4.8 5.4-.6-2.9 1.3-5.2 4.8-5.4z" />
      <path d="M10.6 14.2c-.5-1.6-1.4-2.6-2.6-3.2" />
    </svg>
  );
}

export function GutIcon({ size = 24 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M7 4.5v2.2c0 1.5 1.2 2.7 2.7 2.7h4.6a2.6 2.6 0 0 1 0 5.2H9.6a2.6 2.6 0 0 0 0 5.2H17" />
      <path d="M17 17.2v2.6" />
    </svg>
  );
}

export function OrganIcon({ size = 24 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M3.6 9.4c0-2.5 2.2-4 5-4h9.2c1.6 0 2.6 1 2.6 2.5 0 4.4-5.2 9.6-11.6 10.7-3 .5-5.2-1.4-5.2-4.4z" />
      <path d="M12.6 5.4c-.6 2.8-.4 5.4.8 8" />
    </svg>
  );
}

export function RhythmIcon({ size = 24 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M2.8 12h3.4l2.2-5.4 3.4 10.8 2.6-7.2 1.6 1.8h5.2" />
    </svg>
  );
}

export function HeartIcon({ size = 24 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M12 20s-7.6-4.6-7.6-10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.6 2.4C19.6 15.4 12 20 12 20z" />
    </svg>
  );
}

/* ── The eight programme components, in the copy's order ────────── */

export function ClipboardPulseIcon({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M9 4.5h6M8.5 3.2h7a1.3 1.3 0 0 1 1.3 1.3v.9h1.4A1.8 1.8 0 0 1 20 7.2v12a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19.2v-12a1.8 1.8 0 0 1 1.8-1.8h1.4v-.9A1.3 1.3 0 0 1 8.5 3.2z" />
      <path d="M7.6 14h2.2l1.3-2.6 1.8 5 1.3-2.4h2.2" />
    </svg>
  );
}

export function DropletIcon({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M12 3.2c3 3.4 5.2 6.1 5.2 8.8a5.2 5.2 0 0 1-10.4 0c0-2.7 2.2-5.4 5.2-8.8z" />
      <path d="M9.6 12.4a2.6 2.6 0 0 0 2.6 2.6" />
    </svg>
  );
}

export function CycleIcon({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M19.6 12a7.6 7.6 0 0 1-13.2 5.1M4.4 12a7.6 7.6 0 0 1 13.2-5.1" />
      <path d="M17.8 3.6v3.6h-3.6M6.2 20.4v-3.6h3.6" />
    </svg>
  );
}

export function MoonIcon({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M19.6 14.4A8 8 0 1 1 9.6 4.4a6.4 6.4 0 0 0 10 10z" />
    </svg>
  );
}

export function CalendarCheckIcon({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <rect x="3.6" y="5" width="16.8" height="15.4" rx="1.8" />
      <path d="M3.6 9.6h16.8M8.2 3.4v3.2M15.8 3.4v3.2" />
      <path d="M9 14.8l2.2 2.2 4-4.2" />
    </svg>
  );
}

export function ChatSupportIcon({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M20.4 12.6c0 3.8-3.8 6.9-8.4 6.9a10 10 0 0 1-2.6-.34L4.6 20.7l1.3-3.4A6.4 6.4 0 0 1 3.6 12.6c0-3.8 3.8-6.9 8.4-6.9s8.4 3.1 8.4 6.9z" />
      <path d="M8.8 12.4h.01M12 12.4h.01M15.2 12.4h.01" />
    </svg>
  );
}

export function BookIcon({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M12 6.4c-1.8-1.4-4.6-2-8-1.8v13.2c3.4-.2 6.2.4 8 1.8 1.8-1.4 4.6-2 8-1.8V4.6c-3.4-.2-6.2.4-8 1.8z" />
      <path d="M12 6.4v13.2" />
    </svg>
  );
}

export function CapsuleIcon({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M10.6 20.2a4.8 4.8 0 0 1-6.8-6.8l9.6-9.6a4.8 4.8 0 0 1 6.8 6.8z" />
      <path d="M8.6 8.6l6.8 6.8" />
    </svg>
  );
}
