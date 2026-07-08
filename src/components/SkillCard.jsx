import { motion } from "framer-motion";

export default function SkillCard({ group, delay = 0 }) {
  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      <h3>{group.title}</h3>
      {group.items.map((item) => (
        <div className="skill-row" key={item.name}>
          <span className="skill-name">{item.name}</span>
        </div>
      ))}
    </motion.div>
  );
}