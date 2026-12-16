import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../../data/profile";
import { education } from "../../data/education";
import { experiences } from "../../data/experience";
import { projects } from "../../data/projects";
import { skillGroups } from "../../data/skills";
import { MOTION_EASE } from "../motion/MotionPrimitives";

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const edu = education[0];
  const resumeProjects = projects.slice(0, 3);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            className="modal-sheet"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="eyebrow" style={{ margin: "0 0 6px" }}>
                  {profile.citizenship} · {profile.phone}
                </p>
                <h2
                  id="resume-modal-title"
                  className="display-title"
                  style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
                >
                  preet patel — resume
                </h2>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <a
                  href={profile.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                >
                  open pdf ↗
                </a>
                <a
                  href={profile.resumePdf}
                  download={profile.resumeFilename}
                  className="pill-btn is-solid"
                >
                  download pdf
                </a>
                <button
                  type="button"
                  className="modal-close"
                  onClick={onClose}
                  aria-label="Close resume preview"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="resume-sheet-preview">
              <div className="resume-sheet-section">
                <p className="eyebrow" style={{ margin: "0 0 10px" }}>
                  work experience
                </p>
                <div style={{ display: "grid", gap: 14 }}>
                  {experiences.map((exp) => (
                    <div key={exp.id}>
                      <div className="resume-sheet-row">
                        <div>
                          <strong>{exp.company}</strong> — {exp.title}
                        </div>
                        <span className="eyebrow">
                          {exp.dates} · {exp.location}
                        </span>
                      </div>
                      <ul className="resume-sheet-bullets">
                        {exp.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="resume-sheet-section">
                <p className="eyebrow" style={{ margin: "0 0 10px" }}>
                  projects
                </p>
                <div style={{ display: "grid", gap: 10 }}>
                  {resumeProjects.map((proj) => (
                    <div key={proj.slug} className="resume-sheet-row">
                      <div>
                        <strong>{proj.title}</strong>{" "}
                        <span style={{ color: "var(--ink-muted)", fontSize: "0.88rem" }}>
                          ({proj.skills.join(", ")})
                        </span>
                      </div>
                      <span className="eyebrow">{proj.timeline}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="resume-sheet-section">
                <p className="eyebrow" style={{ margin: "0 0 8px" }}>
                  education
                </p>
                <div className="resume-sheet-row">
                  <div>
                    <strong>{edu.institution}</strong>
                    <div style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>
                      {edu.degree} · GPA {edu.gpa}
                    </div>
                  </div>
                  <span className="eyebrow">{edu.period}</span>
                </div>
              </div>

              <div className="resume-sheet-section" style={{ borderBottom: 0, paddingBottom: 0 }}>
                <p className="eyebrow" style={{ margin: "0 0 10px" }}>
                  skills
                </p>
                <div style={{ display: "grid", gap: 6, fontSize: "0.9rem" }}>
                  {skillGroups.map((group) => (
                    <div key={group.id}>
                      <strong>{group.title}:</strong>{" "}
                      <span style={{ color: "var(--ink-muted)" }}>
                        {group.items.join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
