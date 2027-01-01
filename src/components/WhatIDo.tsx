import { config } from "../config";
import "./styles/WhatIDo.css";

export default function WhatIDo() {
  return (
    <section className="whatIDO">
      <div className="what-box-in">
        <h2>What I do</h2>
        {Object.values(config.skills).map(skill => (
          <div className="skill-area" key={skill.title}>
            <h3>{skill.title}</h3>
            <p>{skill.details}</p>
            <details>
              <summary>Tools and techniques</summary>
              <p>{skill.tools.join(" · ")}</p>
            </details>
          </div>
        ))}
      </div>
    </section>
  );
}
