import React, { useEffect, useRef } from 'react';
import MetaRule from './MetaRule';

// One definition for every section title, so they cannot drift apart in size
// or colour again.
//
// The hover effect: these headings are already gradient-filled text
// (background-clip: text), so a second background layer - a soft white circle
// parked at the cursor - paints light onto the letters it passes over.
//
// The pointer is tracked on the window, not on the heading, so the glow eases
// in while the cursor is still APPROACHING the words. Listening on the
// element itself meant the light could only switch on once the pointer was
// already over a letter, which read as a flicker.
const BASE = 'linear-gradient(to right, rgb(96 165 250), rgb(165 243 252))';

// How far away the cursor starts to register, in px.
const RANGE = 320;

export default function SectionHeading({
  children,
  align = 'center',
  index,            // '01' - printed in the margin like a plate number
  label,            // 'AWARDS' - the monospace section tag
  meta,             // right-hand micro-copy
  bare = false,     // render the h2 alone, no masthead
  className = '',       // classes for the h2 itself
  wrapperClassName = '', // classes for the masthead block
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let onScreen = false;

    // Six headings each measuring on every pointer move would be wasteful, so
    // only the one(s) actually in view do any work.
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (!onScreen) el.style.setProperty('--ho', '0');
      },
      { rootMargin: `${RANGE}px 0px` }
    );
    io.observe(el);

    const onMove = (e) => {
      if (!onScreen || frame) return;
      const { clientX, clientY } = e;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = el.getBoundingClientRect();

        // Distance from the cursor to the nearest point of the heading's box:
        // zero while inside it, growing as the pointer moves away.
        const dx = Math.max(r.left - clientX, 0, clientX - r.right);
        const dy = Math.max(r.top - clientY, 0, clientY - r.bottom);
        const distance = Math.hypot(dx, dy);

        // smoothstep, so the glow does not arrive with a hard edge
        const t = Math.min(1, distance / RANGE);
        const strength = 1 - t * t * (3 - 2 * t);

        el.style.setProperty('--hx', `${clientX - r.left}px`);
        el.style.setProperty('--hy', `${clientY - r.top}px`);
        el.style.setProperty('--ho', strength.toFixed(3));
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, []);

  const heading = (
    <h2
      ref={ref}
      // cursor-default + select-none: display type is a graphic here, not a
      // text field, so the I-beam and the drag-select highlight both read as
      // a bug. leading-[1.18] + pb-1: with background-clip:text the paint
      // stops at the element box, so at line-height 1 the descender of "j" in
      // "Projects" came out sliced.
      className={`section-heading cursor-default select-none bg-clip-text pb-1 font-display text-6xl font-extrabold leading-[1.12] tracking-[-0.015em] text-transparent md:text-7xl md:leading-[1.12] ${
        align === 'left' ? 'text-left' : 'text-center'
      } ${className}`}
      style={{
        backgroundImage: `radial-gradient(22rem circle at var(--hx, -999px) var(--hy, -999px), rgba(255,255,255,calc(0.92 * var(--ho, 0))), rgba(255,255,255,0) 70%), ${BASE}`,
      }}
    >
      {children}
    </h2>
  );

  // `bare` is for the pinned projects rail, where every pixel of height is
  // already spoken for.
  if (bare) return heading;

  return (
    <div className={wrapperClassName}>
      <MetaRule index={index} label={label} meta={meta} weight="strong" />
      <div className="mt-4">{heading}</div>
    </div>
  );
}
