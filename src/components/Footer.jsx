import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

const QUICK_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>
              Mirudula<span>.</span>
            </h3>
            <p className="footer-tagline">
              Final-year IT student building full stack web applications with
              React, Node.js and SQL.
            </p>
            <button className="footer-top-btn" onClick={() => goTo("home")}>
              Back to top <FiArrowUp size={15} />
            </button>
          </div>

          <div>
            <p className="footer-heading mono">Quick Links</p>
            <div className="footer-links">
              {QUICK_LINKS.map((l) => (
                <button key={l.id} onClick={() => goTo(l.id)}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="footer-heading mono">Connect</p>
            <div className="footer-socials">
              <a href="https://github.com/MirudulaS" target="_blank" rel="noreferrer" aria-label="GitHub">
                <FiGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/mirudulas/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={18} />
              </a>
              <a href="mailto:mirudulait@gmail.com" aria-label="Email">
                <FiMail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-word" aria-hidden="true">
          MIRUDULA S
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Mirudula S. All rights reserved.</span>
          <span className="mono">Built with React &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
