import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiArrowUpRight } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import SectionHeading from "../components/SectionHeading.jsx";
import { profiles } from "../data/profiles.js";

const ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  leetcode: SiLeetcode,
};

export default function CodingProfiles() {
  return (
    <section id="profiles" className="section">
      <div className="container">
        <SectionHeading eyebrow="Coding Profiles" title="Find me elsewhere" />

        <div className="profiles-grid">
          {profiles.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <motion.a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="profile-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
                whileHover={{ y: -4 }}
              >
                <span className="profile-icon">
                  <Icon size={20} />
                </span>
                <div>
                  <div className="profile-name">{p.name}</div>
                  <div className="profile-handle">@{p.handle}</div>
                </div>
                <FiArrowUpRight className="profile-arrow" size={18} />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
