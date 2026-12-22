import SectionAtmosphere from "./SectionAtmosphere";

const EducationSection = () => (
  <section
    className="section animated-section education-section"
    id="education"
  >
    <SectionAtmosphere variant="education" />
    <div className="section-label">05 / EDUCATION</div>
    <div className="section-heading">
      <h2>
        Learning is <span>continuous.</span>
      </h2>
    </div>
    <div className="education-grid">
      <div className="education-card">
        <span className="edu-date">JUN 2023 — DEC 2025</span>
        <h3>Master of Computer Applications</h3>
        <p>Machine Learning & Artificial Intelligence</p>
        <b>Amity University · Noida, India</b>
      </div>
      <div className="education-card">
        <span className="edu-date">MAY 2021 — JAN 2022</span>
        <h3>Diploma in Data Science</h3>
        <p>Online programme</p>
        <b>EdYoda Digital University</b>
      </div>
    </div>
    <div className="cert-row">
      <span>CERTIFICATIONS</span>
      <div>Python Basic Certification</div>
      <div>Data Science Certification</div>
    </div>
  </section>
);

export default EducationSection;
