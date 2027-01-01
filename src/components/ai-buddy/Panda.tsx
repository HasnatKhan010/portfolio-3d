import { useEffect, useRef } from "react";
import { paintPanda } from "./plush";
import "./panda.css";

export type Mood = "idle" | "hover" | "listening" | "thinking" | "speaking" | "happy";

export default function Panda({ mood, portrait = false, active = true }: {
  mood: Mood; portrait?: boolean; active?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const time = useRef(.42);
  useEffect(() => {
    if (!active) return;
    const surface = canvas.current!;
    const c = surface.getContext("2d");
    if (!c) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const host = surface.closest<HTMLElement>(".buddy-launch");
    let frame = 0, last = 0;
    function draw(now: number) {
      const elapsed = last ? now - last : 0;
      if (!last || elapsed > 1000 / 60 - 1) {
        time.current += Math.min(.1, elapsed / 1000);
        last = now;
        paintPanda(c!, reduced.matches ? .42 : time.current, mood,
          Number(host?.dataset.air ?? 0), Number(host?.dataset.lean ?? 0), portrait);
      }
      if (!reduced.matches) frame = requestAnimationFrame(draw);
    }
    function start() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!document.hidden) draw(performance.now());
    }
    start();
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
    };
  }, [active, mood, portrait]);

  return <canvas className="panda" data-mood={mood} aria-hidden="true" ref={canvas}
    width={portrait ? 144 : 384} height={portrait ? 128 : 432} />;
}
