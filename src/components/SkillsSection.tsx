import { skills } from "../data/portfolio";
import SectionAtmosphere from "./SectionAtmosphere";

const SkillsSection = () => (
  <section className="section animated-section skills-section" id="skills">
    <SectionAtmosphere variant="skills" />
    <div className="section-label">03 / TOOLKIT</div>
    <div className="section-heading">
      <h2>
        My technical <span>toolkit.</span>
      </h2>
      <p className="section-intro">
        Technologies I use to design, build, test and ship software.
      </p>
    </div>
    <div className="skills-grid">
      {skills.map((group, index) => (
        <div className="skill-card" key={group.title}>
          <div className="skill-card-head">
            <span>0{index + 1}</span>
            <h3>{group.title}</h3>
          </div>
          <div className="skill-tags">
            {group.items.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default SkillsSection;
