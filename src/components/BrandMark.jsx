import React, { useState } from 'react';

// Renders a brand logo from /public/images/logos/. Until that file exists it
// falls back to a monospace letter plate, so the layout is never broken and
// nothing on the page pretends to be a logo it is not.
//
// Logos are trademarks: drop the official asset in yourself rather than
// having one drawn. Sources are listed in public/images/logos/README.md.
export default function BrandMark({
  src,
  alt,
  fallback,
  size = 'md',
  className = '',
}) {
  const extension = src && src.match(/\.(?:png|svg)$/i);
  const sources = extension
    ? [`${src.slice(0, -extension[0].length)}.png`, `${src.slice(0, -extension[0].length)}.svg`]
    : src
      ? [src]
      : [];
  const [attempt, setAttempt] = useState({ src, index: 0 });
  const sourceIndex = attempt.src === src ? attempt.index : 0;
  const failed = !src || sourceIndex >= sources.length;

  const box =
    size === 'lg'
      ? 'h-14 w-14 text-sm'
      : size === 'sm'
        ? 'h-8 w-8 text-[9px]'
        : 'h-8 w-8 text-[10px]';
  const padding = size === 'sm' ? 'p-1' : 'p-1.5';

  if (failed) {
    return (
      <span
        aria-label={alt}
        title={alt}
        className={`grid shrink-0 place-items-center border border-white/15 bg-white/[0.04] font-mono uppercase tracking-wider text-gray-400 ${box} ${className}`}
      >
        {fallback}
      </span>
    );
  }

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden border border-white/10 bg-white/[0.06] ${padding} ${box} ${className}`}
    >
      <img
        src={sources[sourceIndex]}
        alt={alt}
        loading="lazy"
        onError={() => {
          if (sourceIndex + 1 < sources.length) {
            setAttempt({ src, index: sourceIndex + 1 });
          } else {
            setAttempt({ src, index: sources.length });
          }
        }}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
