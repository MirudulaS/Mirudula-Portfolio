import { motion } from "framer-motion";

export default function SectionHeading({ index, eyebrow, title, subtitle, align = "left" }) {
  return (
    <motion.div
      className="section-head"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={align === "center" ? { textAlign: "center", justifyItems: "center" } : undefined}
    >
      {eyebrow && (
        <p className="eyebrow">
          {index && <span className="eyebrow-index">{index}</span>}
          {eyebrow}
        </p>
      )}
      <div className="section-head-row">
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </motion.div>
  );
}
