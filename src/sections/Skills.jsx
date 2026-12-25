import SectionHeading from "../components/SectionHeading.jsx";
import SkillCard from "../components/SkillCard.jsx";
import { skillGroups } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title={
            <>
              The toolkit I <em>build</em> with.
            </>
          }
          subtitle="A working set of tools I use to go from an idea to a shipped feature."
        />
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <SkillCard group={group} index={i} key={group.id} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  );
}
