import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiChevronLeft, FiChevronRight, FiSearch, FiX } from "react-icons/fi";
import { config } from "../config";
import ProjectCard from "../components/ProjectCard";
import PageLinks from "../components/PageLinks";
import { useDocumentMeta } from "../utils/useDocumentMeta";
import "./MyWorks.css";

const topics = [
  ["all", "All"], ["ml", "AI & ML"], ["systems", "Systems"],
  ["web", "Applications"], ["security", "Security"],
];

export default function MyWorks() {
  useDocumentMeta(
    `Projects — ${config.developer.fullName}`,
    "Explore Hasnat’s projects by topic, tool or name. Try a demo, inspect the results or read the code."
  );
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  const [index, select] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const projects = config.projects.filter(project =>
    (topic === "all" || project.accent === topic) &&
    [project.title, project.technologies, project.description, project.category]
      .join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  const current = index === null ? null : projects[index];
  const step = (offset: number) => {
    select(((index ?? 0) + offset + projects.length) % projects.length);
    dialog.current?.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    if (current && !dialog.current?.open) dialog.current?.showModal();
  }, [current]);

  return (
    <main className="myworks-page">
      <header>
        <Link className="action" to="/#work"><FiArrowLeft /> Back to portfolio</Link>
        <PageLinks />
      </header>
      <h1>Projects</h1>
      <div className="work-filters">
        <div role="group" aria-label="Project topics">
          {topics.map(([key, label]) => (
            <button className="action" key={key} aria-pressed={topic === key} onClick={() => setTopic(key)}>{label}</button>
          ))}
        </div>
        <label className="project-search">
          <FiSearch />
          <input type="search" placeholder="Search projects or tools" aria-label="Search projects or tools"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <p role="status">{projects.length} of {config.projects.length} projects</p>
      {!projects.length && <button className="clear-projects action" onClick={() => { setQuery(""); setTopic("all"); }}>Clear filters</button>}
      <section className="project-index" aria-label="Project results" key={topic + query}>
        {projects.map((project, pos) => (
          <button key={project.id} className="project-row" aria-haspopup="dialog" onClick={() => select(pos)}
            style={{ animationDelay: Math.min(pos, 8) * 28 + "ms" }}>
            <strong>{project.title}</strong>
            <span>{project.category}</span>
            <span>{project.technologies.split(", ").slice(0, 3).join(" · ")}</span>
            <FiArrowUpRight aria-hidden />
          </button>
        ))}
      </section>
      <dialog className="project-dialog" ref={dialog} aria-label={current?.title}
        onClose={() => select(null)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={event => {
          if (event.target instanceof HTMLInputElement || projects.length < 2) return;
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div className="dialog-frame">
          <div className="dialog-controls">
            <span aria-live="polite">{(index ?? 0) + 1} of {projects.length} · {current?.title}</span>
            {projects.length > 1 && <>
              <button className="action round" aria-label="Previous project" onClick={() => step(-1)}><FiChevronLeft /></button>
              <button className="action round" aria-label="Next project" onClick={() => step(1)}><FiChevronRight /></button>
            </>}
            <button className="action round" aria-label="Close project" onClick={() => dialog.current?.close()}><FiX /></button>
          </div>
          {current && <ProjectCard key={current.id} project={current} />}
        </div>
      </dialog>
    </main>
  );
}
