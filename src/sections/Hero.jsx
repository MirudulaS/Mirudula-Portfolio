import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiDownload, FiArrowRight, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { useTypedText } from "../hooks/useTypedText.js";
import Button from "../components/Button.jsx";
import profilePhoto from "../assets/profile.jpg";

const ROLES = ["Full Stack Developer", "MERN Stack Developer", "Software Developer"];

export default function Hero() {
  const typed = useTypedText(ROLES);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <header id="home" className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="hero-kicker">
            Final-Year B.Tech IT Student &middot; Bannari Amman Institute of Technology
          </p>
          <h1 className="hero-name">Mirudula S</h1>
          <div className="hero-role-line">
            <span className="gradient-text">{typed}</span>
            <span className="hero-cursor" aria-hidden="true" />
          </div>
          <p className="hero-intro">
            I design and build scalable web applications end-to-end
            from REST APIs to the interfaces people actually use - and I'm
            looking for a Software Development or Full Stack role where I can
            keep growing as an engineer.
          </p>

          <div className="hero-ctas">
            <Button variant="primary" icon={FiArrowRight} onClick={() => scrollTo("projects")}>
              View Projects
            </Button>
            <Button variant="ghost" icon={FiDownload} href="/resume.pdf" download>
              Download Resume
            </Button>
            <Button variant="text" onClick={() => scrollTo("contact")}>
              Contact Me
            </Button>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/MirudulaS" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/mirudulas/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={20} />
            </a>
            <a href="https://leetcode.com/u/mirudulas/" target="_blank" rel="noreferrer" aria-label="LeetCode">
              <SiLeetcode size={19} />
            </a>
            <a href="mailto:mirudulait@gmail.com" aria-label="Email">
              <FiMail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        >
          <div className="hero-photo-frame">
            <img src={profilePhoto} alt="Mirudula S" width="320" height="320" />
          </div>
          <div className="hero-badge hero-badge-college">🎓 IT, 2023&ndash;27</div>
        </motion.div>
      </div>
    </header>
  );
}
