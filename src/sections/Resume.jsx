import { motion } from "framer-motion";
import { FiDownload, FiEye } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading.jsx";
import Button from "../components/Button.jsx";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <SectionHeading eyebrow="Resume" title="Take a closer look" />

        <motion.div
          className="resume-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="resume-info">
            <div className="resume-preview" aria-hidden="true" />
            <div className="resume-text">
              <h3>Mirudula S — Resume</h3>
              <p>
                Education, projects, and skills in one page — updated for
                Software Development and Full Stack roles.
              </p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button variant="ghost" icon={FiEye} href="/resume.pdf" target="_blank" rel="noreferrer">
              Preview
            </Button>
            <Button variant="primary" icon={FiDownload} href="/resume.pdf" download>
              Download Resume
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
