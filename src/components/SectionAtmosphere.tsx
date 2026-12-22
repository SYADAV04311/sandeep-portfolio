import HeroParticleBackground from "./HeroParticleBackground";

const SectionAtmosphere = ({ variant }: { variant: string }) => (
  <div
    className={`section-atmosphere atmosphere-${variant}`}
    aria-hidden="true"
  >
    <HeroParticleBackground />
    <span className="ambient-orb ambient-orb-one" />
    <span className="ambient-orb ambient-orb-two" />
    <span className="ambient-ring" />
    <span className="ambient-spark ambient-spark-one" />
    <span className="ambient-spark ambient-spark-two" />
  </div>
);

export default SectionAtmosphere;
