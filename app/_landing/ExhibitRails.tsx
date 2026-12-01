'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { asset } from './asset-version';
import { MediaPlaceholder } from './MediaPlaceholder';
import { CloseIcon, PlayIcon } from './icons';

/**
 * Two counter-scrolling rails of mixed exhibits: before/after images,
 * reports and testimonial videos (§6 counter-rotating rails + lightbox).
 *
 * Posters, not players: a video tile is a button, and the ONE lightbox
 * mounts the player only while open, so closing it stops playback and two
 * copies of a tile can never play the same clip twice. Rails pause on
 * hover, on focus-within and while the lightbox is open.
 *
 * Tiles are fixed HEIGHT with width from the file's own w/h, so supplied
 * artwork is never cropped (the supplied-asset rule).
 */
export type Exhibit = {
  kind: 'before-after' | 'report' | 'video';
  label: string;
  /** pixel size of the real file, or of the assumed ratio until it lands */
  w: number;
  h: number;
  src?: string;
  vimeoId?: string;
  poster?: string;
};

const NOTE: Record<Exhibit['kind'], string> = {
  'before-after': 'Before / after image · 1:1 assumed',
  report: 'Report scan · A4 portrait assumed',
  video: 'Testimonial video · 16:9 assumed',
};

function Tile({ ex, inert, onPlay }: { ex: Exhibit; inert?: boolean; onPlay: (ex: Exhibit) => void }) {
  const style = { '--ar': (ex.w / ex.h).toFixed(4) } as CSSProperties;

  if (ex.kind === 'video' && ex.vimeoId) {
    return (
      <button
        type="button"
        className="sdp-ex sdp-ex-video"
        style={style}
        onClick={() => onPlay(ex)}
        tabIndex={inert ? -1 : 0}
        aria-label={`Play ${ex.label}`}
      >
        {ex.poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(ex.poster)} alt="" loading="eager" fetchPriority="low" decoding="async" />
        ) : (
          <span className="sdp-ex-film">{ex.label}</span>
        )}
        <span className="sdp-ex-disc" aria-hidden>
          <PlayIcon size={20} />
        </span>
      </button>
    );
  }

  if (ex.kind === 'report' && ex.src) {
    return (
      <button
        type="button"
        className="sdp-ex sdp-ex-report"
        style={style}
        onClick={() => onPlay(ex)}
        tabIndex={inert ? -1 : 0}
        aria-label={`Enlarge ${ex.label}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(ex.src)} alt={ex.label} width={ex.w} height={ex.h} loading="eager" fetchPriority="low" decoding="async" />
      </button>
    );
  }

  return (
    <div className="sdp-ex" style={style}>
      {ex.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(ex.src)}
          alt={ex.label}
          width={ex.w}
          height={ex.h}
          loading="eager"
          fetchPriority="low"
          decoding="async"
        />
      ) : (
        <MediaPlaceholder
          ratio={`${ex.w} / ${ex.h}`}
          kind={ex.kind === 'video' ? 'film' : 'image'}
          label={ex.label}
          note={NOTE[ex.kind]}
        />
      )}
    </div>
  );
}

function Rail({ items, dir, onPlay }: { items: Exhibit[]; dir: 'ltr' | 'rtl'; onPlay: (ex: Exhibit) => void }) {
  return (
    <div className={`sdp-wa-row sdp-ex-row ${dir}`}>
      <div className="sdp-wa-track">
        {items.map((ex, i) => (
          <Tile key={`a${i}`} ex={ex} onPlay={onPlay} />
        ))}
        <div className="sdp-wa-dup" aria-hidden>
          {items.map((ex, i) => (
            <Tile key={`b${i}`} ex={ex} inert onPlay={onPlay} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExhibitRails({ rowA, rowB }: { rowA: Exhibit[]; rowB: Exhibit[] }) {
  const [open, setOpen] = useState<Exhibit | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    const html = document.documentElement;
    html.style.overflow = open ? 'hidden' : '';
    return () => {
      html.style.overflow = '';
    };
  }, [open]);

  return (
    <div className={`sdp-ex-rails${open ? ' is-paused' : ''}`}>
      <Rail items={rowA} dir="ltr" onPlay={setOpen} />
      <Rail items={rowB} dir="rtl" onPlay={setOpen} />

      <dialog
        ref={dialog}
        className="sdp-lb"
        aria-label={open?.label ?? 'Client proof'}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {open?.vimeoId && (
          <div className="sdp-lb-frame" style={{ '--ar': (open.w / open.h).toFixed(4) } as CSSProperties}>
            <iframe
              src={`https://player.vimeo.com/video/${open.vimeoId}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
              title={open.label}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
        {open && !open.vimeoId && open.src && (
          <div className="sdp-lb-frame is-image" style={{ '--ar': (open.w / open.h).toFixed(4) } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(open.src)} alt={open.label} width={open.w} height={open.h} decoding="async" />
          </div>
        )}
        <button type="button" className="sdp-lb-close" onClick={() => setOpen(null)} aria-label="Close">
          <CloseIcon />
        </button>
      </dialog>
    </div>
  );
}
