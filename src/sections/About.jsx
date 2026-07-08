import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="About Me" title="A bit about how I work" />

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p>
              I got into web development almost by accident - I was trying to fix a
              small bug on a project and ended up down a rabbit hole of how much is
              actually happening behind a page that looks simple. I never really
              climbed back out of that rabbit hole.
            </p>
            <p>
              What I enjoy most is the problem-solving part — sitting with a feature
              until I actually understand what it should do, then figuring out why
              my first attempt at it doesn't work. Full stack development suits that;
              I like not being boxed into just the frontend or just the backend, and
              having to think about how both sides talk to each other.
            </p>
            <p>
              I'm still early in my career and I know I have a lot left to learn — but
              what stays consistent is that I'd rather spend extra time getting
              something to actually hold up than ship something that just barely
              works for a demo.
            </p>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            <div className="about-stat-card">
              <div className="about-stat-value">8.54</div>
              <div className="about-stat-label">CGPA</div>
            </div>
            <div className="about-stat-card">
              <div className="about-stat-value">2</div>
              <div className="about-stat-label">Full Stack Projects</div>
            </div>
            <div className="about-stat-card">
              <div className="about-stat-value">3</div>
              <div className="about-stat-label">Hackathons Attended</div>
            </div>
            <div className="about-stat-card">
              <div className="about-stat-value">2027</div>
              <div className="about-stat-label">Graduating</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
