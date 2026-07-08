import Hero from "../sections/Hero.jsx";
import About from "../sections/About.jsx";
import Skills from "../sections/Skills.jsx";
import Projects from "../sections/Projects.jsx";
import Education from "../sections/Education.jsx";
import CodingProfiles from "../sections/CodingProfiles.jsx";
import Achievements from "../sections/Achievements.jsx";
import Resume from "../sections/Resume.jsx";
import Contact from "../sections/Contact.jsx";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <CodingProfiles />
      <Achievements />
      <Resume />
      <Contact />
    </main>
  );
}
