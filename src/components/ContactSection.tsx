import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import SectionAtmosphere from "./SectionAtmosphere";

const ContactSection = () => (
  <section className="section animated-section contact-section" id="contact">
    <SectionAtmosphere variant="contact" />
    <div className="contact-panel">
      <div className="section-label">06 / GET IN TOUCH</div>
      <div className="contact-layout">
        <div>
          <h2>
            Have a role or
            <br />
            project in <span>mind?</span>
          </h2>
          <p>
            I'm open to discussing full-stack engineering opportunities and
            interesting product challenges.
          </p>
          <a className="btn primary" href="mailto:syadav04311@gmail.com">
            Let's connect <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="contact-details">
          <a href="mailto:syadav04311@gmail.com">
            <Mail size={18} />
            <span>
              <small>EMAIL</small>syadav04311@gmail.com
            </span>
            <ArrowUpRight size={15} />
          </a>
          <a href="tel:+919015824897">
            <span className="contact-symbol">＋</span>
            <span>
              <small>PHONE</small>+91 90158 24897
            </span>
            <ArrowUpRight size={15} />
          </a>
          <a
            href="https://www.linkedin.com/in/sandeepkumar-fullstack-developer"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={18} />
            <span>
              <small>LINKEDIN</small>Connect professionally
            </span>
            <ArrowUpRight size={15} />
          </a>
          <a
            href="https://github.com/SYADAV04311"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={18} />
            <span>
              <small>GITHUB</small>Explore my repositories
            </span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
