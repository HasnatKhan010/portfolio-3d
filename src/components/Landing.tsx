import ActionLabel from "./ActionLabel";
import { FiArrowDown, FiDownload, FiPause, FiPlay } from "react-icons/fi";
import { PiHandWaving } from "react-icons/pi";
import { useState } from "react";
import SocialIcons from "./SocialIcons";
import NightSky from "./NightSky";
import { prefersReducedMotion } from "../utils/reducedMotion";
import "./styles/Landing.css";
import { config } from "../config";

const Landing = () => {
  const [paused, setPaused] = useState(prefersReducedMotion);
  return (
  <section className="landing-section" id="landingDiv" aria-labelledby="name">
    <NightSky paused={paused} />
    <div className="character-poster" aria-hidden="true" />
    <div className="landing-container">
      <div className="landing-intro">
        <div className="hello"><PiHandWaving aria-hidden /> Hi, I’m</div>
        <h1 id="name">{config.developer.fullName}<span>.</span></h1>
        <div className="landing-role">{config.developer.title}</div>
        <p>{config.developer.description}</p>
        <div className="hero-actions">
          <a className="primary-link action primary" href="#work"><ActionLabel icon={FiArrowDown} down>View projects</ActionLabel></a>
          <a className="cv-link action" href={config.developer.resumeUrl} download><ActionLabel icon={FiDownload} down>Download CV</ActionLabel></a>
        </div>
      </div>
      <div className="landing-footer">
        <SocialIcons />
        <button type="button" className="sky-switch action" data-paused={paused} onClick={() => setPaused(!paused)}>
          <span className="sky-track" aria-hidden="true">
            <span>{paused ? <FiPlay /> : <FiPause />}</span>
          </span>
          {paused ? "Play sky" : "Pause sky"}
        </button>
      </div>
    </div>
  </section>
  );
};
export default Landing;
