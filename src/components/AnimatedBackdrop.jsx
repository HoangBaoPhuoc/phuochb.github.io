import React from 'react';

// Three slow-drifting colour fields plus a film-grain layer - the standard
// art-studio backdrop. Everything animates on transform only, so each layer is
// rasterised once (blur is expensive to recompute, cheap to re-composite) and
// the pinned projects rail keeps its frame rate.
// A single still field of light in the top-left corner. It is not animated:
// it is there to balance the composition, not to draw attention.
const BLOBS = [
  {
    className: 'aurora-blob',
    style: {
      top: '-15%',
      left: '-10%',
      width: '55vw',
      height: '55vw',
      background:
        'radial-gradient(circle, rgba(56,189,248,0.55) 0%, rgba(56,189,248,0) 70%)',
    },
  },
];

export default function AnimatedBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {BLOBS.map((blob, i) => (
        <div key={i} className={blob.className} style={blob.style} />
      ))}

      {/* Grain sits on top of the colour so it reads as one film stock rather
          than a texture floating over a gradient. */}
      <div className="grain-layer" />

      {/* Vignette: pulls the eye to the middle and buys contrast for the
          glass panels near the edges. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </div>
  );
}
