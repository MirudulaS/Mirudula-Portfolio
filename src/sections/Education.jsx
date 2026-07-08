import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import { education } from "../data/education.js";

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div className="timeline">
          {education.map((item, i) => (
            <motion.div
              className="timeline-item"
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
            >
              <span className="timeline-dot" />
              <h3>{item.degree}</h3>
              <p className="timeline-school">{item.school}</p>
              <div className="timeline-meta">
                <span>{item.period}</span>
                {item.detail && <span>{item.detail}</span>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
