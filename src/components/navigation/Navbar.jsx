import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../../data/profile";
import { Magnetic, MOTION_EASE } from "../motion/MotionPrimitives";

const SECTION_LINKS = [
  { label: "experience", id: "experience" },
  { label: "projects", id: "projects" },
  { label: "about", id: "about" },
];

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["experience", "projects", "about"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("top");
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <>
      <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="site-nav-inner">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("top");
            }}
            className="nav-brand"
            aria-label="preet patel home"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3 C17 3, 21 7, 21 12 C21 17, 17 21, 12 21 C7 21, 3 17, 3 12 C3 7, 7 3, 12 3 Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="12" cy="12" r="3.5" fill="var(--accent)" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>{profile.handle}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {SECTION_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`nav-link ${active ? "is-active" : ""}`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="nav-link-underline"
                      transition={{ duration: 0.25, ease: MOTION_EASE }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <Magnetic strength={0.18}>
              <button
                type="button"
                className="nav-cta"
                onClick={onOpenResume}
              >
                resume
              </button>
            </Magnetic>
            <Magnetic strength={0.18}>
              <a
                href={`mailto:${profile.email}`}
                className="nav-cta is-primary"
              >
                email me
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
          >
            {SECTION_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`nav-mobile-link ${
                  activeSection === item.id ? "is-active" : ""
                }`}
              >
                <span>{item.label}</span>
                <span>→</span>
              </a>
            ))}
            <div className="nav-mobile-actions">
              <button
                type="button"
                className="doodle-btn"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenResume();
                }}
              >
                resume
              </button>
              <a
                href={`mailto:${profile.email}`}
                className="doodle-btn is-solid"
                onClick={() => setMenuOpen(false)}
              >
                email me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
