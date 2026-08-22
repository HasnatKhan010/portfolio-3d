import "./styles/About.css";
import { config } from "../config";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">{config.about.title}</h3>
        <p className="para">
          {config.about.description}
        </p>
        {/* Four numbers, each one checkable. Deliberately not styled as a
            "stats" brag row — the label carries the qualifier. */}
        <div className="about-facts">
          {config.about.facts.map((fact) => (
            <div className="about-fact" key={fact.label}>
              <span className="about-fact-value">{fact.value}</span>
              <span className="about-fact-label">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
