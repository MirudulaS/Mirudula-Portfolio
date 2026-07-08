import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const QUICK_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>
              Mirudula S
            </h3>
            <p className="footer-tagline">
              Final-year IT student building full stack web applications with
              React, Node.js, and SQL.
            </p>
          </div>

          <div>
            <p className="footer-heading">Quick Links</p>
            <div className="footer-links">
              {QUICK_LINKS.map((l) => (
                <button key={l.id} onClick={() => goTo(l.id)}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="footer-heading">Connect</p>
            <div className="footer-socials">
              <a href="https://github.com/MirudulaS" target="_blank" rel="noreferrer" aria-label="GitHub">
                <FiGithub size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/mirudulas/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={17} />
              </a>
              <a href="mailto:mirudulait@gmail.com" aria-label="Email">
                <FiMail size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Mirudula S. All rights reserved.</span>
          <span>Built with React &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
