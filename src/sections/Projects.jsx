import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Selected Work"
          title={
            <>
              Things I&rsquo;ve <em>built</em>, end to end.
            </>
          }
          subtitle="Three full stack projects — from database schema and REST APIs to the interface people use."
        />
        <div className="projects-list">
          {projects.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
