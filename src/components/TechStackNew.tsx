import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./styles/TechStackNew.css";
import { config } from "../config";
import { prefersReducedMotion } from "../utils/reducedMotion";

const TechIcon = lazy(() => import("./TechIcon"));

const TechStackNew = () => {
  const reduced = prefersReducedMotion();
  const section = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    if (!section.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setSeen(true);
      setNearby(entry.isIntersecting);
    }, {
      rootMargin: "300px",
    });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={section} className="techstack-new">
      {/* Decorative background — nothing here is content. */}
      <div
        className="techstack-video-container"
        data-static={reduced}
        aria-hidden="true"
      >
        {!reduced && nearby && (
          <video autoPlay loop muted playsInline className="techstack-video">
            <source src="/video/video.webm" type="video/webm" />
          </video>
        )}
        {/* Dark Overlay */}
        <div className="techstack-overlay"></div>
      </div>

      {/* Content */}
      <div className="techstack-content">
        <h2>Tech Stack</h2>

        <ul className="techstack-list">
          {config.techStack.map(name => {
            const contents = <>
              {seen && <Suspense fallback={null}><TechIcon name={name} /></Suspense>}
              {name}
            </>;
            return (
              <li key={name}>
                {name === "Hugging Face"
                  ? <a href="https://huggingface.co" target="_blank" rel="noopener noreferrer">{contents}</a>
                  : contents}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default TechStackNew;
