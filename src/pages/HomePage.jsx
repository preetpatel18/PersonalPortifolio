import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { profile } from "../data/profile";
import { experiences } from "../data/experience";
import { projects } from "../data/projects";
import { education, certifications } from "../data/education";
import { skillGroups } from "../data/skills";
import {
  ClippedCharacters,
  Magnetic,
  PageTransition,
  RevealText,
} from "../components/motion/MotionPrimitives";
import HeroPhysicsStage from "../components/interactive/HeroPhysicsStage";

export default function HomePage({
  onOpenResume,
  initialSection,
}) {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    document.title = "preet patel";
  }, []);

  useEffect(() => {
    if (initialSection) {
      const el = document.getElementById(initialSection);
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 120);
      }
    }
  }, [initialSection]);

  const handleHeroMouseMove = (e) => {
    if (prefersReduced || !heroRef.current) return;
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
    const ny = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
    mouseX.set(nx * 12);
    mouseY.set(ny * 8);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const edu = education[0];

  return (
    <PageTransition>
      <main id="top" className="page-shell">
        {/* HERO */}
        <section
          ref={heroRef}
          className="hero-section"
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
          aria-labelledby="hero-name"
        >
          {/* Minimal hand-drawn doodle backdrop */}
          <svg
            className="hero-doodle-bg"
            viewBox="0 0 1200 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M40 90 Q90 40 140 90 T240 90"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle
              cx="1090"
              cy="110"
              r="34"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M1040 340 L1056 320 L1072 340 L1088 320"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="container">
            <div className="hero-meta-bar">
              <span className="eyebrow">{profile.location}</span>
              <span className="eyebrow">i just love building stuff</span>
              <span className="eyebrow">rutgers &apos;28</span>
            </div>

            <div className="hero-centerpiece">
              <span className="doodle-note" style={{ display: "inline-block", marginBottom: 8 }}>
                hey, i&apos;m
              </span>

              <motion.h1
                id="hero-name"
                className="hero-name-lockup"
                style={prefersReduced ? {} : { x: smoothX, y: smoothY }}
              >
                <span className="hero-name-word">
                  <ClippedCharacters text={profile.firstName} />
                </span>
                <span className="hero-name-word is-boxed">
                  <ClippedCharacters text={profile.lastName} delay={0.12} />
                </span>
              </motion.h1>

              <svg
                className="hero-underline-doodle"
                viewBox="0 0 260 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 11 Q68 2 132 10 T256 7"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>

              <p className="hero-subtitle">{profile.headline}</p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: 10,
                  marginTop: 20,
                }}
              >
                <Magnetic strength={0.16}>
                  <button
                    type="button"
                    className="doodle-btn is-solid"
                    onClick={onOpenResume}
                  >
                    resume
                  </button>
                </Magnetic>
                <Magnetic strength={0.16}>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="doodle-btn"
                  >
                    github ↗
                  </a>
                </Magnetic>
                <Magnetic strength={0.16}>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="doodle-btn"
                  >
                    linkedin ↗
                  </a>
                </Magnetic>
                <Magnetic strength={0.16}>
                  <a
                    href={`mailto:${profile.email}`}
                    className="doodle-btn"
                  >
                    email me ↗
                  </a>
                </Magnetic>
              </div>
            </div>

            <HeroPhysicsStage onOpenResume={onOpenResume} />
          </div>
        </section>

        {/* EXPERIENCE (CONCISE — FULL DETAILS ON RESUME) */}
        <section id="experience" className="section-pad" aria-labelledby="exp-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="doodle-note">where i&apos;ve worked</span>
                <h2 id="exp-heading" className="section-title">
                  experience
                </h2>
              </div>

              <button
                type="button"
                className="doodle-btn"
                onClick={onOpenResume}
              >
                details on resume →
              </button>
            </div>

            <RevealText>
              <div className="doodle-box">
                {experiences.map((exp) => (
                  <div key={exp.id} className="doodle-row">
                    <div style={{ maxWidth: 640 }}>
                      <div className="doodle-row-title">{exp.company.toLowerCase()}</div>
                      <div className="doodle-row-sub">{exp.title.toLowerCase()}</div>
                      <p
                        style={{
                          margin: "6px 0 0",
                          fontSize: "0.9rem",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {exp.summary}
                      </p>
                    </div>
                    <div className="doodle-row-meta">
                      <div>{exp.dates.toLowerCase()}</div>
                      <div>{exp.location.toLowerCase()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </RevealText>
          </div>
        </section>

        {/* PROJECTS (ONLY TIMELINE, SKILLS, GITHUB LINK) */}
        <section id="projects" className="section-pad" aria-labelledby="projects-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="doodle-note">things i&apos;ve built</span>
                <h2 id="projects-heading" className="section-title">
                  projects
                </h2>
              </div>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="doodle-btn"
              >
                all on github ↗
              </a>
            </div>

            <div className="projects-doodle-grid">
              {projects.map((proj) => (
                <article key={proj.slug} className="project-doodle-card">
                  <div>
                    <span className="eyebrow">{proj.timeline}</span>
                    <h3 className="project-doodle-title">{proj.title}</h3>
                    <p
                      style={{
                        margin: "8px 0 0",
                        fontSize: "0.88rem",
                        color: "var(--ink-muted)",
                      }}
                    >
                      {proj.summary}
                    </p>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {proj.skills.map((skill) => (
                      <span key={skill} className="tech-chip">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="doodle-btn"
                    >
                      github ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT, EDUCATION & SKILLS (NO FACE PHOTO) */}
        <section id="about" className="section-pad" aria-labelledby="about-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="doodle-note">school &amp; stack</span>
                <h2 id="about-heading" className="section-title">
                  about
                </h2>
              </div>
            </div>

            <div className="doodle-box">
              <div className="doodle-row">
                <div>
                  <div className="doodle-row-title">
                    {edu.institution.toLowerCase()}
                  </div>
                  <div className="doodle-row-sub">
                    {edu.degree.toLowerCase()}
                  </div>
                </div>
                <div className="doodle-row-meta">
                  <div>{edu.period.toLowerCase()}</div>
                  <div>gpa {edu.gpa}</div>
                </div>
              </div>
            </div>

            <div className="skills-doodle-grid">
              {skillGroups.map((group) => (
                <div key={group.id} className="skill-doodle-panel">
                  <p className="eyebrow" style={{ margin: "0 0 10px" }}>
                    {group.title}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {group.items.map((item) => (
                      <span key={item} className="tech-chip">
                        {item.toLowerCase()}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="skill-doodle-panel">
                <p className="eyebrow" style={{ margin: "0 0 10px" }}>
                  certifications
                </p>
                <div style={{ display: "grid", gap: 6, fontSize: "0.86rem" }}>
                  {certifications.map((c) => (
                    <div key={c.title} style={{ textTransform: "lowercase" }}>
                      <strong>{c.issuer}:</strong> {c.title}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
