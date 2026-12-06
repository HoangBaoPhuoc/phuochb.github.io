import React from 'react';
import { Maximize2 } from 'lucide-react';

// One definition of the zoom affordance, shared by the project cards and the
// credential plates. Same action, same control - and defining it twice is how
// the two drifted apart in the first place.
//
// The trigger element must carry `group/zoom`; this reveals itself on that
// element's hover, so it works wherever it is dropped in.
export default function ZoomHint() {
  return (
    <span className="pointer-events-none absolute bottom-5 right-5 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-xs text-gray-200 opacity-0 transition-opacity duration-300 group-hover/zoom:opacity-100">
      <Maximize2 size={13} /> Click to zoom
    </span>
  );
}
