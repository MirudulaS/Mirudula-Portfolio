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
        <SectionHeading
          index="05"
          eyebrow="Coding Profiles"
          title={
            <>
              Find me <em>elsewhere</em>.
            </>
          }
        />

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
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
              >
                <span className="profile-icon">
                  <Icon size={22} />
                </span>
                <div className="profile-text">
                  <div className="profile-name">{p.name}</div>
                  <div className="profile-handle mono">@{p.handle}</div>
                </div>
                <FiArrowUpRight className="profile-arrow" size={20} />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
