import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, state } = useLocation();
  const lastPath = useRef(null);

  useEffect(() => {
    // React to a real route change only. location.state also changes when a
    // page clears its one-shot scroll target, and reacting to that was
    // yanking the view back to the top right after the jump landed.
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;

    // A navigation carrying a target section is asking to land there.
    if (state?.scrollTo) return;

    window.scrollTo(0, 0);
  }, [pathname, state]);

  return null;
}
