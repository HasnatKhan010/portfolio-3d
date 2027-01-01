import { useEffect } from "react";

// One delegated listener also covers the lazy routes and project dialog.
export function useActionLight() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    function reflect(event: PointerEvent) {
      if (!motion.matches || !(event.target instanceof Element)) return;
      const action = event.target.closest<HTMLElement>(".action:not(:disabled)");
      if (!action) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = action.getBoundingClientRect();
        action.style.setProperty("--light-x", (event.clientX - bounds.left) + "px");
        action.style.setProperty("--light-y", (event.clientY - bounds.top) + "px");
      });
    }
    document.addEventListener("pointermove", reflect, { passive: true });
    document.addEventListener("pointerdown", reflect, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", reflect);
      document.removeEventListener("pointerdown", reflect);
    };
  }, []);
}
