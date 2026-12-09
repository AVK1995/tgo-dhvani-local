'use client';

/**
 * A dropdown drawn in the site's theme. A native <select> opens the browser's
 * own grey option list, which no stylesheet can reach, so this replaces it
 * with a button + listbox following the ARIA "select-only combobox" pattern:
 *
 *   click / Enter / Space / Alt+Down   open
 *   Up / Down / Home / End              move the highlight
 *   Enter / Space                       choose
 *   Esc / Tab / click outside           close
 *   typing letters                      jump to the first match
 *
 * The button carries aria-invalid, so the checkout's missing-field nudge
 * (which looks for [aria-invalid="true"]) finds, focuses and pulses it the
 * same way it does an input.
 *
 * Never put this inside a <label>: a click anywhere in a label is forwarded
 * to its first labelable child (this button), so picking an option would
 * re-open the list. Name it with aria-labelledby instead.
 */

import { useEffect, useId, useRef, useState } from 'react';

export type ThemedOption = { value: string; label: string };

/* Height kept clear at the bottom of the screen: the phone's docked pay bar. */
const BOTTOM_CLEARANCE = 150;
const LIST_MAX = 300;

export function ThemedSelect({
  value,
  onChange,
  options,
  placeholder,
  labelledBy,
  ariaLabel,
  invalid,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  options: ThemedOption[];
  placeholder?: string;
  labelledBy?: string;
  ariaLabel?: string;
  invalid?: boolean;
  className?: string;
}) {
  const id = useId();
  const listId = `${id}-list`;
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const selectedIdx = options.findIndex((o) => o.value === value);
  const [active, setActive] = useState(Math.max(0, selectedIdx));
  const typed = useRef({ s: '', t: 0 });

  const current = options[selectedIdx];

  const openList = () => {
    /* Open upward when there is not room below (above the docked bar). */
    const r = btnRef.current?.getBoundingClientRect();
    if (r) {
      const below = window.innerHeight - r.bottom - BOTTOM_CLEARANCE;
      const need = Math.min(LIST_MAX, options.length * 44 + 12);
      setUp(below < need && r.top > below);
    }
    setActive(Math.max(0, selectedIdx));
    setOpen(true);
  };

  const choose = (i: number) => {
    const o = options[i];
    if (o) onChange(o.value);
    setOpen(false);
    btnRef.current?.focus();
  };

  /* Close on a press outside. */
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  /* Keep the highlighted option in view inside the scrolling list. */
  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.children[active] as HTMLElement | undefined;
    el?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.min(last, a + 1));
        return;
      case 'ArrowUp':
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.max(0, a - 1));
        return;
      case 'Home':
        if (open) {
          e.preventDefault();
          setActive(0);
        }
        return;
      case 'End':
        if (open) {
          e.preventDefault();
          setActive(last);
        }
        return;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (open) choose(active);
        else openList();
        return;
      case 'Escape':
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        return;
      case 'Tab':
        setOpen(false);
        return;
    }
    /* Type-ahead: letters typed within 700ms build one search string. */
    if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const now = Date.now();
      const t = typed.current;
      t.s = now - t.t > 700 ? e.key.toLowerCase() : t.s + e.key.toLowerCase();
      t.t = now;
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(t.s));
      if (hit >= 0) {
        if (open) setActive(hit);
        else onChange(options[hit].value);
      }
    }
  };

  return (
    <div ref={wrapRef} className={['tsel', open && 'open', up && 'up', className].filter(Boolean).join(' ')}>
      <button
        ref={btnRef}
        type="button"
        className="tsel-btn"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : ariaLabel}
        aria-activedescendant={open ? `${id}-o${active}` : undefined}
        aria-invalid={invalid || undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span className={current ? 'tsel-value' : 'tsel-value tsel-ph'}>
          {current ? current.label : placeholder}
        </span>
        <svg className="tsel-caret" viewBox="0 0 24 24" aria-hidden>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul ref={listRef} id={listId} className="tsel-list" role="listbox" tabIndex={-1}>
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-o${i}`}
              role="option"
              aria-selected={i === selectedIdx}
              className={i === active ? 'tsel-opt active' : 'tsel-opt'}
              onPointerEnter={() => setActive(i)}
              /* pointerdown would blur the button first; select on click. */
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              <span>{o.label}</span>
              {i === selectedIdx && (
                <svg className="tsel-tick" viewBox="0 0 24 24" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
