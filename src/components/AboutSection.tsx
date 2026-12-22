import { ArrowUpRight, Github, Linkedin, Sparkles } from "lucide-react";
import SectionAtmosphere from "./SectionAtmosphere";

const AboutSection = () => (
  <section className="section animated-section about-section" id="about">
    <SectionAtmosphere variant="about" />
    <div className="section-label">01 / ABOUT ME</div>
    <div className="section-heading">
      <h2>
        Engineering with <span>purpose.</span>
      </h2>
      <p className="section-intro">
        I turn complex requirements into useful, dependable software.
      </p>
    </div>
    <div className="about-grid">
      <div className="about-copy">
        <p className="lead">
          I'm a Full Stack Developer with <b>4+ years of experience</b> building
          production SaaS and enterprise web applications end to end.
        </p>
        <p>
          My work spans REST API development, secure authentication and
          role-based access, React and TypeScript interfaces, data modelling,
          third-party integrations and cloud deployments.
        </p>
        <p>
          I've contributed to platforms for enterprise mining operations and
          built independent products including Sandy Job Hunter and SKY AI. I
          enjoy solving practical engineering problems and taking features from
          an idea through implementation and deployment.
        </p>
        <div className="about-links">
          <a
            href="https://github.com/SYADAV04311"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} /> GitHub <ArrowUpRight size={14} />
          </a>
          <a
            href="https://www.linkedin.com/in/sandeepkumar-fullstack-developer"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="impact-card">
        <div className="impact-head">
          <Sparkles size={18} /> SELECTED IMPACT
        </div>
        <div className="impact-item">
          <strong>
            25,000<span>+</span>
          </strong>
          <p>Users served by a SaaS booking platform</p>
        </div>
        <div className="impact-item">
          <strong>
            80,000<span>+</span>
          </strong>
          <p>Bookings supported across the platform</p>
        </div>
        <div className="impact-item">
          <strong>
            30<span>%</span>
          </strong>
          <p>Increase in user efficiency</p>
        </div>
        <div className="impact-foot">
          Measured outcomes from professional project work
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
