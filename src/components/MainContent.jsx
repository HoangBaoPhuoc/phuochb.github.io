import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import Activities from './Activities';
import Projects from './Projects';
import Awards from './Awards';
import Footer from './Footer';
import scrollToSection from '../utils/scrollToSection';

export default function MainContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const requested = location.state?.scrollTo;

  useEffect(() => {
    if (!requested) return;

    // The page mounts behind a 0.7s AnimatePresence transition, so the header
    // cannot scroll on click - the target does not exist yet. Doing it here,
    // after layout, is the only point where the section is measurable.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        scrollToSection(requested);
        // Clear it so a reload or a back-navigation does not jump again.
        navigate(location.pathname, { replace: true, state: null });
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [requested, navigate, location.pathname]);

  return (
    <div className="pt-20">
      <About />
      <Experience />
      <Skills />
      <Activities />
      <Projects />
      <Awards />
      <Footer />
    </div>
  );
}
