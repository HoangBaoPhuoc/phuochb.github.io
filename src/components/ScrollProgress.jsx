import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Replaces the native scrollbar: a gradient hairline flush to the right edge
// that fills as the page advances. Purely an indicator - it is not draggable,
// which is the trade the studio sites make for a clean edge.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-0 top-0 z-[60] h-full w-[2px] bg-white/5"
    >
      <motion.div
        style={{ scaleY, transformOrigin: 'top' }}
        className="h-full w-full bg-gradient-to-b from-blue-400 to-cyan-200"
      />
    </div>
  );
}
