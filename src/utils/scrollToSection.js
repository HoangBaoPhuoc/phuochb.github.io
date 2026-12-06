// Shared by the header and by the cross-route jump.
//
// Two things this handles that scrollIntoView does not:
//   - the section's own scroll-margin-top, read from CSS rather than
//     hard-coded, so the fixed header never covers the heading;
//   - long jumps. `html { scroll-behavior: smooth }` applies to every
//     programmatic scroll, and a jump from the top of the page to Awards has
//     to crawl through the pinned projects rail, which owns about 3000px of
//     scroll. Animating through it looks like the page has frozen and is
//     dragging sideways, so anything past two screens is taken instantly.
export default function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return false;

  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const target = el.getBoundingClientRect().top + window.scrollY - margin;
  const isFar = Math.abs(target - window.scrollY) > window.innerHeight * 2;

  if (isFar) {
    const root = document.documentElement;
    // Remove the property afterwards rather than restoring a saved value: an
    // instant scroll applies synchronously, so there is nothing to wait for,
    // and a saved value would be the wrong one if two far jumps overlapped -
    // the second would save 'auto' and put smooth scrolling back as 'auto'
    // for good.
    root.style.setProperty('scroll-behavior', 'auto');
    window.scrollTo({ top: target, behavior: 'auto' });
    root.style.removeProperty('scroll-behavior');
  } else {
    window.scrollTo({ top: target, behavior: 'smooth' });
  }

  return true;
}
