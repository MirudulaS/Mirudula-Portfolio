import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading.jsx";
import { achievements } from "../data/achievements.js";

export default function Achievements() {
  return (
    <section id="achievements" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Achievements"
          title="Competitions & events"
          subtitle="I enjoy testing what I build outside of coursework — hackathons and paper presentations have been a steady way to do that."
        />

        <div className="achievements-list">
          {achievements.map((a, i) => (
            <motion.div
              className="achievement-row"
              key={a.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
            >
              <span className="achievement-icon">
                <FiAward size={18} />
              </span>
              <span className="achievement-title">{a.title}</span>
              <span className="achievement-type">{a.type}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
