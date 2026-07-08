import SectionHeading from "../components/SectionHeading.jsx";
import SkillCard from "../components/SkillCard.jsx";
import { skillGroups } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with"
          subtitle="A working set of tools I use to go from an idea to a shipped feature."
        />
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <SkillCard group={group} key={group.id} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
