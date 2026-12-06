import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Lock, LogOut, Shield } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import scrollToSection from "../utils/scrollToSection";

// Gallery and studio sites set navigation as small, wide-tracked type with a
// hairline marking the current section - no pill, no glass, no glow. The
// chrome is meant to disappear and leave the work on screen.
const NavLink = ({ name, active, onClick }) => (
  <button
    onClick={onClick}
    className={`group relative py-2 font-gilroy text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
      active ? "text-white" : "text-white/45 hover:text-white"
    }`}
  >
    {name}
    {active && (
      <motion.span
        layoutId="nav-rule"
        transition={{ type: "spring", stiffness: 420, damping: 38 }}
        className="absolute -bottom-0.5 left-0 right-0 h-px bg-gradient-to-r from-blue-400 to-cyan-200"
      />
    )}
    {!active && (
      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-white/30 transition-all duration-300 group-hover:w-full" />
    )}
  </button>
);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === "/") {
        setActiveSection("home");
        return;
      }

      if (location.pathname === "/portfolio") {
        // Must match the render order in MainContent, and must list every
        // section that has a nav item - "experience" was missing here, which
        // is why that item never lit up.
        const sections = [
          "about",
          "experience",
          "skills",
          "activities",
          "projects",
          "awards",
        ];

        let currentSection = "";
        const viewportMiddle = window.innerHeight / 3;

        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            if (element.getBoundingClientRect().top <= viewportMiddle) {
              currentSection = section;
            }
          }
        }

        if (currentSection) setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const handleNavClick = (href) => {
    const targetId = href.substring(1);
    setIsMenuOpen(false);

    if (href === "#home") {
      setActiveSection("home");
      if (location.pathname !== "/") navigate("/");
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setActiveSection(targetId);

    if (location.pathname !== "/portfolio") {
      // Hand the target to the page instead of racing it with a timeout: the
      // route mounts behind a 0.7s transition, so nothing exists to scroll to
      // yet. MainContent performs the jump once it has laid out.
      navigate("/portfolio", { state: { scrollTo: targetId } });
      return;
    }

    scrollToSection(targetId);
  };

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Activities", href: "#activities" },
    { name: "Projects", href: "#projects" },
    { name: "Awards", href: "#awards" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* A scrim rather than a blurred bar: it keeps the type legible over
          whatever is underneath without drawing a panel across the page. */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/85 via-black/45 to-transparent" />

      <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-10 px-6 py-6 md:px-12">
        <div
          onClick={() => handleNavClick("#home")}
          className="cursor-pointer select-none bg-gradient-to-r from-blue-400 to-cyan-200 bg-clip-text font-gilroy text-xl font-bold tracking-tight text-transparent transition-opacity hover:opacity-70"
        >
          phuochb
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              {...item}
              active={activeSection === item.href.substring(1)}
              onClick={() => handleNavClick(item.href)}
            />
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <button
                onClick={() => navigate("/restricted")}
                className="hidden text-green-400/70 transition-colors hover:text-green-300 md:block"
                title="Restricted Area"
              >
                <Shield size={16} />
              </button>
              <button
                onClick={handleLogout}
                className="hidden text-red-400/70 transition-colors hover:text-red-300 md:block"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/secret")}
              className="hidden text-white/35 transition-colors hover:text-white md:block"
              title="Secret Feature (Locked)"
            >
              <Lock size={16} />
            </button>
          )}

          <button
            className="text-white md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="mx-6 flex flex-col gap-1 border-t border-white/10 bg-black/95 p-4 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.href)}
              className={`px-2 py-3 text-left font-gilroy text-xs uppercase tracking-[0.18em] transition-colors ${
                activeSection === item.href.substring(1)
                  ? "text-white"
                  : "text-white/45 hover:text-white"
              }`}
            >
              {item.name}
            </button>
          ))}
          {isAuthenticated ? (
            <>
              <button
                onClick={() => {
                  navigate("/restricted");
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-2 px-2 py-3 text-xs uppercase tracking-[0.18em] text-green-400/80"
              >
                <Shield size={14} /> Restricted Area
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-2 py-3 text-xs uppercase tracking-[0.18em] text-red-400/80"
              >
                <LogOut size={14} /> Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                navigate("/secret");
                setIsMenuOpen(false);
              }}
              className="flex items-center gap-2 px-2 py-3 text-xs uppercase tracking-[0.18em] text-white/45"
            >
              <Lock size={14} /> Secret (Locked)
            </button>
          )}
        </div>
      )}
    </header>
  );
}
