import { motion } from "framer-motion";

export default function SkillCard({ group, index = 0, delay = 0 }) {
  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      <div className="skill-card-top">
        <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
        <h3>{group.title}</h3>
      </div>
      <div className="skill-items">
        {group.items.map((item) => (
          <span className="skill-chip" key={item.name}>
            {item.name}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
