import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";
import HeroParticleBackground from "./HeroParticleBackground";

const HeroSection = () => (
  <section className="hero section" id="home">
    <HeroParticleBackground />
    <div className="hero-glow" aria-hidden="true" />
    <div className="hero-content">
      <p className="hero-kicker">HELLO, I'M</p>
      <h1>
        Sandeep <span>Kumar.</span>
      </h1>
      <h2>
        Full Stack Developer <i>building</i>
        <br className="desktop-break" /> scalable digital experiences.
      </h2>
      <p className="hero-copy">
        I build production-ready web applications, enterprise platforms and
        AI-powered products — combining thoughtful frontend experiences with
        reliable backend engineering.
      </p>
      <div className="hero-actions">
        <a className="btn primary" href="#projects">
          Explore my work <ArrowUpRight size={17} />
        </a>
        <a
          className="btn secondary"
          href="/Sandeep-Kumar-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          View resume <Download size={16} />
        </a>
      </div>
      <div className="hero-meta">
        <span>
          <MapPin size={15} /> New Delhi, India
        </span>
        <span>
          <BriefcaseBusiness size={15} /> 4+ years experience
        </span>
      </div>
    </div>
    <div className="hero-card" aria-label="Developer profile summary">
      <div className="card-top">
        <span className="tiny-label">DEVELOPER PROFILE</span>
        <span className="status">
          <span /> ACTIVE
        </span>
      </div>
      <div className="monogram">
        SK<span>.</span>
      </div>
      <div className="card-name">Sandeep Kumar</div>
      <div className="card-role">Full Stack Developer</div>
      <div className="card-line" />
      <div className="card-stats">
        <div>
          <strong>4+</strong>
          <small>YEARS</small>
        </div>
        <div>
          <strong>25K+</strong>
          <small>USERS SERVED</small>
        </div>
        <div>
          <strong>5</strong>
          <small>FEATURED BUILDS</small>
        </div>
      </div>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="profile-stamp">
        <Sparkles size={13} /> PRODUCT MINDED ENGINEER
      </div>
    </div>
    <a className="scroll-hint" href="#about">
      <span>SCROLL TO EXPLORE</span>
      <ArrowDown size={14} />
    </a>
  </section>
);

export default HeroSection;
