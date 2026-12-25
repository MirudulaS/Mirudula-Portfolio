import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import { education } from "../data/education.js";

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Education"
          title={
            <>
              The academic <em>groundwork</em>.
            </>
          }
        />

        <div className="timeline">
          {education.map((item, i) => (
            <motion.div
              className="timeline-item"
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
            >
              <div className="timeline-meta">
                <span className="timeline-period mono">{item.period}</span>
                {item.detail && <span className="timeline-detail">{item.detail}</span>}
              </div>
              <div className="timeline-body">
                <h3>{item.degree}</h3>
                <p className="timeline-school">{item.school}</p>
              </div>
              <span className="timeline-index mono">0{i + 1}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
