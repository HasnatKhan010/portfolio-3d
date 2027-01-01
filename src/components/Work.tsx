import ActionLabel from "./ActionLabel";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { config } from "../config";
import ProjectCard from "./ProjectCard";
import "./styles/Work.css";

const featured = config.projects.filter(project => project.preview);

export default function Work() {
  const [index, select] = useState(0);
  const project = featured[index];
  const step = (offset: number) => select((index + offset + featured.length) % featured.length);

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="work-heading">
        <h2 id="work-title">Selected work</h2>
        <Link className="action" to="/myworks"><ActionLabel icon={FiArrowUpRight}>{`All ${config.projects.length} projects`}</ActionLabel></Link>
      </div>
      <div className="work-nav">
        <div className="work-tabs" role="group" aria-label="Featured projects" onKeyDown={e => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          const offset = e.key === "ArrowRight" ? 1 : -1;
          const buttons = Array.from(e.currentTarget.querySelectorAll("button"));
          const focused = buttons.findIndex(button => button === document.activeElement);
          const next = ((focused < 0 ? index : focused) + offset + buttons.length) % buttons.length;
          select(next);
          buttons[next].focus();
        }}>
          <span className="tab-highlight" aria-hidden style={{ transform: "translateX(" + index * 100 + "%)", width: 100 / featured.length + "%" }} />
          {featured.map((item, pos) => (
            <button key={item.id} aria-pressed={index === pos} onClick={() => select(pos)}>
              {item.title}
            </button>
          ))}
        </div>
        <div className="work-steps">
          <button className="action round" aria-label="Previous project" onClick={() => step(-1)}><FiChevronLeft /></button>
          <button className="action round" aria-label="Next project" onClick={() => step(1)}><FiChevronRight /></button>
        </div>
      </div>
      <span role="status" className="sr-only">{project.title}, {index + 1} of {featured.length}</span>
      <ProjectCard key={project.id} project={project} />
    </section>
  );
}
