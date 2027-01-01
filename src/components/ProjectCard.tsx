import ActionLabel from "./ActionLabel";
import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { FiArrowUpRight, FiGithub, FiPlus, FiImage, FiCommand } from "react-icons/fi";
import type { Project } from "../config";
import "./styles/ProjectCard.css";

const ProjectLab = lazy(() => import("./ProjectLab"));

function ProjectPreview({ project }: { project: Project }) {
  const [screen, setScreen] = useState(false);
  const [nearby, setNearby] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: "350px" });
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);

  const image = <img src={project.image} className="product-image" loading="lazy" alt={`${project.title} interface`} />;
  return (
    <div ref={frame} className={`lab lab-${project.preview}`}>
      <div className="lab-toolbar">
        <span>{screen ? "Project screenshot" : "Interactive preview"}</span>
        <button className="action" onClick={() => setScreen(!screen)}>
          {screen ? <><FiCommand /> Try it</> : <><FiImage /> Screenshot</>}
        </button>
      </div>
      <div className="lab-content">
        {screen || !nearby ? image : (
          <Suspense fallback={image}>
            <ProjectLab project={project} />
          </Suspense>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const { title, category, description, metric, link, demo, technologies } = project;
  return (
    <article className={`project ${project.preview ? "has-preview" : ""}`}>
      <div className="project-body">
        <div className="project-kind">{category}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="project-stack">
          {technologies.split(", ").map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        {metric && (
          <details>
            <summary>Engineering notes <FiPlus /></summary>
            <div className="project-notes">
              <strong>{metric.value} · {metric.label}</strong>
              {metric.baseline && <p>Baseline of {metric.baseline}</p>}
              <p>{metric.caveat}</p>
            </div>
          </details>
        )}
        <div className="project-links">
          {demo && <a className="action primary" href={demo} target="_blank" rel="noopener noreferrer"><ActionLabel icon={FiArrowUpRight}>Open demo</ActionLabel></a>}
          <a className={demo ? "action" : "action primary"} href={link} target="_blank" rel="noopener noreferrer"><FiGithub /> Source code</a>
        </div>
      </div>
      {project.preview && <ProjectPreview project={project} />}
    </article>
  );
}
