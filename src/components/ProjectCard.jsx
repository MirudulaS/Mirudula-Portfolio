import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import Button from "./Button.jsx";

/**
 * Renders one project. `project.preview` (an imported image) is optional —
 * if you don't have a real screenshot yet, a generated placeholder banner
 * is shown instead. Swap in real screenshots as you take them.
 */
export default function ProjectCard({ project, reverse = false }) {
  const {
    title,
    description,
    stack,
    highlights,
    challenges,
    impact,
    github,
    live,
    preview,
  } = project;

  return (
    <motion.article
      className="project-card"
      style={reverse ? { flexDirection: "row-reverse" } : undefined}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="project-preview">
        {preview ? (
          <img src={preview} alt={`${title} preview`} loading="lazy" />
        ) : (
          <div className="project-preview-placeholder" aria-hidden="true">
            <span className="ppp-dot" />
            <span className="ppp-dot" />
            <span className="ppp-dot" />
            <div className="ppp-lines">
              <span style={{ width: "70%" }} />
              <span style={{ width: "45%" }} />
              <span style={{ width: "60%" }} />
            </div>
          </div>
        )}
      </div>

      <div className="project-body">
        <h3>{title}</h3>
        <p className="project-desc">{description}</p>

        <div className="project-highlights">
          {highlights.map((h) => (
            <span key={h} className="pill">
              {h}
            </span>
          ))}
        </div>

        <div className="project-meta">
          <div>
            <span className="project-meta-label">Challenge</span>
            <p>{challenges}</p>
          </div>
          <div>
            <span className="project-meta-label">Impact</span>
            <p>{impact}</p>
          </div>
        </div>

        <div className="project-stack">
          {stack.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <Button variant="ghost" icon={FiGithub} href={github} target="_blank" rel="noreferrer">
            Code
          </Button>
          {live && (
            <Button variant="primary" icon={FiExternalLink} href={live} target="_blank" rel="noreferrer">
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
