import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiDownload, FiArrowDownRight, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { useTypedText } from "../hooks/useTypedText.js";
import Button from "../components/Button.jsx";
import profilePhoto from "../assets/profile.jpg";

const ROLES = ["Full Stack Developer", "MERN Stack Developer", "Software Developer"];

const TICKER = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "SQL",
  "Java",
  "JavaScript",
  "WebSockets",
  "REST APIs",
  "JWT",
];

export default function Hero() {
  const typed = useTypedText(ROLES);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <header id="home" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="status-dot" aria-hidden="true" />
            B.Tech IT &rsquo;27 &mdash; Bannari Amman Institute of Technology
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
          >
            Mirudula
            <span className="hero-name-row">
              <em>S.</em>
              <span className="hero-name-star" aria-hidden="true">✦</span>
            </span>
          </motion.h1>

          <motion.div
            className="hero-role-line"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="hero-role-prefix mono">/</span>
            <span className="hero-role">{typed}</span>
            <span className="hero-cursor" aria-hidden="true" />
          </motion.div>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
          >
            Aspiring full stack developer with a strong foundation in React, Node.js,
            Express.js, Java and SQL. I turn ideas into efficient, reliable web
            applications &mdash; and I keep learning something new with every build.
          </motion.p>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button variant="primary" icon={FiArrowDownRight} onClick={() => scrollTo("projects")}>
              Explore Projects
            </Button>
            <Button variant="ghost" icon={FiDownload} href="/resume.pdf" download>
              Download Resume
            </Button>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="hero-socials-label mono">Find me</span>
            <a href="https://github.com/MirudulaS" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub size={19} />
            </a>
            <a href="https://www.linkedin.com/in/mirudulas/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={19} />
            </a>
            <a href="https://leetcode.com/u/mirudulas/" target="_blank" rel="noreferrer" aria-label="LeetCode">
              <SiLeetcode size={18} />
            </a>
            <a href="mailto:mirudulait@gmail.com" aria-label="Email">
              <FiMail size={19} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="hero-photo-card">
            <div className="hero-photo-top mono">
              <span>mirudula_s.jpg</span>
              <span>2026</span>
            </div>
            <div className="hero-photo-frame">
              <img src={profilePhoto} alt="Mirudula S" width="420" height="520" />
            </div>
            <div className="hero-photo-caption">
              <span className="mono">BASED IN</span>
              <strong>Tamil Nadu, India</strong>
            </div>
          </div>

          <div className="hero-sticker hero-sticker-cgpa">
            <span className="mono">CGPA</span>
            <strong>8.46</strong>
          </div>
          <div className="hero-sticker hero-sticker-year">
            <span className="mono">GRADUATING</span>
            <strong>2027</strong>
          </div>
        </motion.div>
      </div>

      <div className="hero-ticker" aria-hidden="true">
        <div className="hero-ticker-track">
          {[...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className="hero-ticker-item">
              {item}
              <span className="hero-ticker-star">✦</span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
