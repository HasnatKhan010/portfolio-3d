import { lazy, Suspense, useEffect, useState, useCallback } from "react";
import { characterQuery } from "../utils/breakpoints";
import About from "./About";
import Career from "./Career";
import Certifications from "./Certifications";
import Contact from "./Contact";
import Landing from "./Landing";
import Navbar from "./Navbar";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import TechStackNew from "./TechStackNew";
import CharacterBoundary from "./CharacterBoundary";

const Scene = lazy(() => import("./Character"));

const MainContainer = () => {
  const [showScene, setShowScene] = useState(false);
  const [staticArt, setStaticArt] = useState(false);

  const hideScene = useCallback(() => {
    setShowScene(false);
    setStaticArt(true);
  }, []);

  useEffect(() => {
    const media = window.matchMedia(characterQuery);
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => {
      const enabled = media.matches && !connection?.saveData;
      setShowScene(enabled);
      setStaticArt(!enabled);
    };
    // Let the heading, links and poster paint before starting animation code.
    let disposed = false;
    let stopTimeline: (() => void) | undefined;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        update();
        import("./utils/GsapScroll").then(({ startTimeline }) => {
          if (!disposed) stopTimeline = startTimeline();
        }).catch(() => { /* The page remains readable without scroll effects. */ });
      });
    });
    media.addEventListener("change", update);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      media.removeEventListener("change", update);
      stopTimeline?.();
    };
  }, []);

  return (
    <main className="main-body">
      <Navbar />
      <div className={staticArt ? "intro-story static-art" : "intro-story"}>
        {showScene && (
          <CharacterBoundary onError={hideScene}>
            <Suspense fallback={null}>
              <Scene onError={hideScene} />
            </Suspense>
          </CharacterBoundary>
        )}
        <Landing />
        <About />
        <WhatIDo />
      </div>
      <Work />
      <Career />
      <Certifications />
      <TechStackNew />
      <Contact />
    </main>
  );
};

export default MainContainer;
