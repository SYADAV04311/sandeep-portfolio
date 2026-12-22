import SectionAtmosphere from "./SectionAtmosphere";

const ExperienceSection = () => (
  <section
    className="section animated-section experience-section"
    id="experience"
  >
    <SectionAtmosphere variant="experience" />
    <div className="section-label">02 / EXPERIENCE</div>
    <div className="section-heading">
      <h2>
        Where I've <span>contributed.</span>
      </h2>
      <p className="section-intro">
        Professional experience across product development and data science.
      </p>
    </div>
    <div className="timeline">
      <div className="timeline-item">
        <div className="timeline-marker" />
        <div className="timeline-date">
          SEP 2022 — PRESENT <span>· NOIDA, INDIA</span>
        </div>
        <h3>Full Stack Developer</h3>
        <h4>CodeFire Technologies Pvt Ltd</h4>
        <ul>
          <li>
            Engineered RESTful APIs with Node.js and Express.js, supporting
            complex validations, multi-role workflows and SAP data integration.
          </li>
          <li>
            Implemented JWT authentication and role-based access control with
            mine-level data segregation.
          </li>
          <li>
            Built React dashboards and Excel-based ingestion workflows for
            environmental monitoring and operational reporting.
          </li>
          <li>
            Configured scheduled jobs for data synchronization, automated
            reporting, coal sampling and grading approvals.
          </li>
          <li>
            Wrote unit tests with Jest and Enzyme for critical API endpoints and
            React components.
          </li>
        </ul>
        <div className="tag-row">
          <span>React.js</span>
          <span>TypeScript</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MySQL</span>
          <span>Jest</span>
        </div>
      </div>
      <div className="timeline-item">
        <div className="timeline-marker muted" />
        <div className="timeline-date">
          NOV 2021 — FEB 2022 <span>· REMOTE</span>
        </div>
        <h3>Data Science Intern</h3>
        <h4>The Sparks Foundation / LetsGrowMore / Softora Technologies</h4>
        <ul>
          <li>
            Built and evaluated classification and regression models using
            Python, Pandas, NumPy and Scikit-learn.
          </li>
          <li>Delivered exploratory-data-analysis insights to stakeholders.</li>
        </ul>
        <div className="tag-row">
          <span>Python</span>
          <span>Pandas</span>
          <span>NumPy</span>
          <span>Scikit-learn</span>
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
