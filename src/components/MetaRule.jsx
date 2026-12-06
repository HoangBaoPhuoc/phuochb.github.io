import React from 'react';

// The hairline + monospace caption that labels a block. One definition, used
// by every section masthead and by the rows on the landing page, so the three
// rule weights stay meaningful:
//   strong - the top edge of a section
//   base   - between sibling blocks
//   faint  - inside a block
const WEIGHTS = {
  strong: 'border-white/[0.18]',
  base: 'border-white/10',
  faint: 'border-white/[0.07]',
};

export default function MetaRule({
  index,
  label,
  meta,
  weight = 'strong',
  className = '',
}) {
  return (
    <div className={className}>
      <div className={`border-t ${WEIGHTS[weight] || WEIGHTS.strong}`} />
      <div className="flex items-baseline justify-between gap-6 pt-3 font-mono text-[10px] uppercase tracking-[0.28em] text-gray-500">
        <span className="flex items-center gap-3">
          {index && <span className="text-gray-400">{index}</span>}
          {index && label && <span className="text-white/20">/</span>}
          {label && <span>{label}</span>}
        </span>
        {meta && <span className="shrink-0 text-right">{meta}</span>}
      </div>
    </div>
  );
}
