import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiArrowUpRight } from "react-icons/fi";
import Button from "./Button.jsx";

/**
 * Renders one project as an editorial case-study spread.
 * `project.featured` gives it a larger, highlighted treatment.
 * `project.preview` (an imported image) is optional.
 */
export default function ProjectCard({ project, index = 0 }) {
  const {
    title,
    tagline,
    description,
    stack,
    highlights,
    challenges,
    impact,
    github,
    live,
    preview,
    featured,
  } = project;

  return (
    <motion.article
      className={`project-card ${featured ? "project-card-featured" : ""}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="project-rail">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        {featured && <span className="project-flag">Featured</span>}
      </div>

      <div className="project-main">
        <header className="project-head">
          <h3 className="project-title">
            {title}
            <FiArrowUpRight className="project-title-arrow" size={28} aria-hidden="true" />
          </h3>
          {tagline && <p className="project-tagline">{tagline}</p>}
        </header>

        <p className="project-desc">{description}</p>

        {preview && (
          <div className="project-preview">
            <img src={preview} alt={`${title} preview`} loading="lazy" />
          </div>
        )}

        <div className="project-highlights">
          {highlights.map((h) => (
            <span key={h} className="pill">
              {h}
            </span>
          ))}
        </div>

        <div className="project-meta">
          <div className="project-meta-col">
            <span className="project-meta-label">The Challenge</span>
            <p>{challenges}</p>
          </div>
          <div className="project-meta-col">
            <span className="project-meta-label">What I Built</span>
            <p>{impact}</p>
          </div>
        </div>

        <div className="project-footer">
          <div className="project-stack">
            {stack.map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>

          <div className="project-actions">
            {github && (
              <Button variant="ghost" icon={FiGithub} href={github} target="_blank" rel="noreferrer">
                Source Code
              </Button>
            )}
            {live && (
              <Button variant="primary" icon={FiExternalLink} href={live} target="_blank" rel="noreferrer">
                Live Demo
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
