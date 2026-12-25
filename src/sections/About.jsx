import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";

const STATS = [
  { value: "8.46", label: "CGPA", note: "B.Tech IT" },
  { value: "03", label: "Full Stack Projects", note: "Built end to end" },
  { value: "2027", label: "Graduating", note: "Bannari Amman Institute" },
  { value: "05", label: "Hackathons & Events", note: "And counting" },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title={
            <>
              Curious by habit, <em>engineer</em> by choice.
            </>
          }
        />

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="about-lead">
              Aspiring Full Stack Developer with a strong foundation in web
              development, database management and software engineering principles.
            </p>
            <p>
              I got into web development almost by accident &mdash; I was trying to fix a
              small bug on a project and ended up down a rabbit hole of how much is
              actually happening behind a page that looks simple. I never really
              climbed back out of that rabbit hole.
            </p>
            <p>
              What I enjoy most is the problem-solving part: sitting with a feature
              until I understand what it should do, then figuring out why my first
              attempt doesn&rsquo;t work. Full stack development suits that. I like not
              being boxed into just the frontend or just the backend, and having to
              think about how both sides talk to each other.
            </p>
            <p>
              I&rsquo;m still early in my career and I know I have a lot left to learn.
              What stays consistent is that I&rsquo;d rather spend extra time getting
              something to actually hold up than ship something that barely works for
              a demo.
            </p>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            {STATS.map((stat, i) => (
              <div className={`about-stat-card ${i === 0 ? "about-stat-accent" : ""}`} key={stat.label}>
                <div className="about-stat-value">{stat.value}</div>
                <div className="about-stat-label">{stat.label}</div>
                <div className="about-stat-note mono">{stat.note}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
