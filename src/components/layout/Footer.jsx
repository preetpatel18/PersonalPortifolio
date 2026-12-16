import { profile } from "../../data/profile";

export default function Footer({ onOpenResume }) {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid" style={{ paddingTop: 0, borderTop: 0 }}>
          <div>
            <h2 className="footer-heading">get in touch</h2>
            <p className="footer-email-callout">
              want to build or reach out with an opportunity? email me at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="footer-email-highlight"
              >
                {profile.email}
              </a>
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a
                href={`mailto:${profile.email}`}
                className="pill-btn"
                style={{
                  background: "var(--accent)",
                  borderColor: "var(--accent)",
                  color: "var(--ink)",
                  boxShadow: "3px 3px 0 rgba(255,255,255,0.28)",
                }}
              >
                email me ↗
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="pill-btn"
                style={{
                  borderColor: "rgba(255,255,255,0.45)",
                  background: "transparent",
                  color: "var(--footer-ink)",
                  boxShadow: "3px 3px 0 rgba(255,255,255,0.28)",
                }}
              >
                resume
              </button>
            </div>
          </div>

          <div>
            <p className="footer-col-label">sections</p>
            <div className="footer-list">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="footer-link"
              >
                top
              </a>
              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("experience");
                }}
                className="footer-link"
              >
                experience
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("projects");
                }}
                className="footer-link"
              >
                projects
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("about");
                }}
                className="footer-link"
              >
                about
              </a>
            </div>
          </div>

          <div>
            <p className="footer-col-label">links</p>
            <div className="footer-list">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                github ↗
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                linkedin ↗
              </a>
              <a
                href={profile.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                leetcode ↗
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {profile.name} · {profile.location}
          </span>
          <span>{profile.availability}</span>
        </div>
      </div>
    </footer>
  );
}
