import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="Two full stack MERN projects, built end-to-end — from database schema to the interface."
        />
        <div className="projects-list">
          {projects.map((project, i) => (
            <ProjectCard project={project} key={project.id} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
