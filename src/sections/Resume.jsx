import { motion } from "framer-motion";
import { FiDownload, FiEye } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading.jsx";
import Button from "../components/Button.jsx";

export default function Resume() {
  return (
    <section id="resume" className="section resume">
      <div className="container">
        <SectionHeading
          index="07"
          eyebrow="Resume"
          title={
            <>
              The short <em>version</em>.
            </>
          }
        />

        <motion.div
          className="resume-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="resume-left">
            <div className="resume-paper" aria-hidden="true">
              <span className="resume-paper-tag mono">PDF — 1 PAGE</span>
              <span className="resume-paper-lines">
                <i style={{ width: "60%" }} />
                <i style={{ width: "90%" }} />
                <i style={{ width: "82%" }} />
                <i style={{ width: "70%" }} />
                <i style={{ width: "88%" }} />
                <i style={{ width: "54%" }} />
              </span>
            </div>
            <div className="resume-text">
              <h3>Mirudula S &mdash; Resume</h3>
              <p>
                Education, skills, hackathons and three full stack projects in one
                page &mdash; updated for Software Development and Full Stack roles.
              </p>
            </div>
          </div>

          <div className="resume-actions">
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
