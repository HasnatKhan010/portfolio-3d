import { useLayoutEffect, type RefObject } from "react";

type Pose = { x: number; y: number; size: number; air: number };
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = (u: number) => u * u * (3 - 2 * u);

// Build a route through the negative space in the layout, in viewport pixels.
// Re-measure only on layout changes. Scroll samples this path continuously.
function route() {
  const w = document.documentElement.clientWidth, h = window.innerHeight;
  const narrow = w <= 760, wide = w > 1024 && !document.querySelector(".static-art");
  const poster = document.querySelector(".character-poster")?.getBoundingClientRect();
  const edge = clamp(w * .055, 54, 96);
  const margin = edge * .62;
  const stops: (Pose & { scroll: number })[] = [];
  const add = (scroll: number, x: number, y: number, size: number, air = 1) => {
    stops.push({ scroll, x, y, size, air });
  };
  const top = (selector: string) => {
    const el = document.querySelector(selector);
    return el ? el.getBoundingClientRect().top + window.scrollY : null;
  };
  const end = document.documentElement.scrollHeight - h;
  const rest = { x: w - margin, y: h - 16, size: edge, air: 0 };
  if (poster) {
    const size = clamp(poster.height * .209, narrow ? 61 : 88, narrow ? Math.min(106, w * .238) : 170);
    // Leave room for the outer paw at the right edge of the opening portrait.
    const shoulder = poster.left + poster.width / 2 + poster.height * .305;
    const x = Math.min(w - size * .67, shoulder);
    const seat = poster.bottom + window.scrollY - .237 * poster.height;
    add(0, x, seat, size, 0);
    const about = top(".about-section") ?? h;
    const skills = top(".whatIDO") ?? about + h;
    const work = top(".work-section") ?? skills + h;
    if (wide) {
      add(about * .37, w * .66, h * .77, size * .84);
      add(about, w * .448, h * .5, size * .73);
      // Meet the monitor as the camera pulls away from the developer.
      add(skills - 76, w * .23 + poster.height * .39, h - .52 * poster.height, size * .68, 0);
      add(work - .61 * h, w * .21, h * .62, size * .77);
      add(work - .35 * h, w * .14, h * .385, edge);
      add(work - .22 * h, margin, h * .52, edge);
      const career = top(".career-section");
      const certs = top(".certs-section");
      if (career && certs) {
        add(career - h * .67, margin, h * .78, edge);
        add(career - h * .45, w * .24, h * .49, edge);
        const timeline = Math.min(edge, 68);
        add(career - h * .24, w * .5, h * .29, timeline);
        add(career - 76, w * .5, h * .55, timeline);
        add(certs - .7 * h, w * .5, h * .62, timeline);
        add(certs - .52 * h, w * .72, h * .51, edge * .94);
        add(certs - .18 * h, w - margin, h * .39, edge);
      }
    } else {
      add(about * .38, w - margin - 8, h * .58, edge);
      const archive = document.querySelector(".work-heading a")?.getBoundingClientRect();
      const title = document.querySelector(".work-heading h2")?.getBoundingClientRect();
      for (const section of [about, skills, work]) {
        // Glide alongside each heading as it enters and leaves the viewport.
        let x = w - Math.max(margin, w * .13);
        let offset = section === work && w < 350 ? 138 : 92;
        if (section === work && archive && title && archive.left > title.right) {
          // On tablets the archive link shares the heading row.
          if (archive.left - title.right > edge * 1.5) x = (title.right + archive.left) / 2;
          else {
            x = w - margin;
            offset = archive.bottom + window.scrollY - work + edge * 1.4;
          }
        }
        add(section - h * .67, x, h * .67 + offset, edge);
        add(section - 76, x, offset + 76, edge);
      }
      const career = top(".career-section");
      const certs = top(".certs-section");
      if (career && certs) {
        const rail = w > 900 ? w / 2 : Math.max(27, w * .045);
        add(career - .74 * h, w - margin, .84 * h, edge);
        add(career - .56 * h, w * .5, .65 * h, edge);
        add(career - .36 * h, rail, .45 * h, 44);
        add(certs - .72 * h, rail, .73 * h, 44);
        add(certs - .48 * h, w * .34, .52 * h, edge);
        add(certs - .25 * h, w - margin, .39 * h, edge);
      }
    }
    const photo = document.querySelector(".contact-portrait")?.getBoundingClientRect();
    const contact = top(".contact-section");
    if (photo && contact) {
      // Sit just outside the cheek. Follow the photo all the way to the footer.
      const shoulder = photo.top + window.scrollY + photo.height * .71;
      const x = photo.left + photo.width * .82;
      const size = clamp(photo.width * .27, 60, 132);
      add(contact - .7 * h, w - margin, .68 * h, edge);
      const arrive = Math.min(end - 1, shoulder - .81 * h);
      add(arrive, x, shoulder - arrive, size, 0);
      add(end, x, shoulder - end, size, 0);
    }
  }
  stops.sort((a, b) => a.scroll - b.scroll);
  const sample = (scroll: number) => {
    if (!stops.length) return { ...rest, y: h * (.68 + .19 * Math.cos(scroll / h * 3)), air: 1 };
    const i = stops.findIndex(s => s.scroll > scroll);
    if (i < 0) return stops[stops.length - 1];
    if (!i) return stops[0];
    const a = stops[i - 1], b = stops[i];
    const u = (scroll - a.scroll) / (b.scroll - a.scroll);
    const mix = (from: number, to: number) => from + (to - from) * smooth(u);
    const tracking = a.x === b.x && b.y < a.y;
    const arc = tracking ? 0 : Math.sin(u * Math.PI) ** 2;
    return {
      x: mix(a.x, b.x),
      y: tracking ? a.y + (b.y - a.y) * u : mix(a.y, b.y) - arc * Math.min(h * .17, (b.scroll - a.scroll) * .23),
      size: mix(a.size, b.size),
      air: mix(a.air, b.air),
    };
  };
  return (scroll: number, still: boolean) => {
    const p = still ? rest : sample(scroll);
    return { ...p, x: clamp(p.x, p.size * .62, w - p.size * .62),
      y: clamp(p.y, Math.min(h - 16, 78 + p.size * 1.31), h - 14) };
  };
}

export function useScrollFlight(ref: RefObject<HTMLButtonElement>, open: boolean) {
  useLayoutEffect(() => {
    const hero = ref.current!;
    if (open) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let sample = route();
    let goal = sample(scrollY, reduced.matches);
    let current = { ...goal };
    let last = 0, frame = 0;
    const keys = ["x", "y", "size", "air"] as const;
    const speed = { x: 0, y: 0, size: 0, air: 0 };

    function paint() {
      const { x, y, size, air } = current;
      hero.style.transform = `translate3d(${x - 84}px,${y - 158}px,0) scale(${size / 168})`;
      hero.dataset.side = x < window.innerWidth / 2 ? "left" : "right";
      hero.style.setProperty("--label-scale", String(168 / size));
      hero.dataset.air = String(air);
      hero.dataset.lean = String(clamp(speed.x / 780, -1, 1));
    }

    function tick(now: number) {
      frame = 0;
      const dt = clamp((now - last) / 1000, 0, .15);
      last = now;
      // Exact solution of a critically damped spring at any frame rate.
      const decay = Math.exp(-12 * dt);
      let moving = false;
      for (const k of keys) {
        const delta = current[k] - goal[k];
        const v = speed[k] + 12 * delta;
        current[k] = goal[k] + (delta + dt * v) * decay;
        speed[k] = (speed[k] - 12 * dt * v) * decay;
        if (Math.abs(delta) > .001 || Math.abs(speed[k]) > .01) moving = true;
      }
      paint();
      if (moving) frame = requestAnimationFrame(tick);
    }
    function update() {
      goal = sample(scrollY, reduced.matches);
      if (reduced.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        current = { ...goal };
        keys.forEach(k => { speed[k] = 0; });
        paint();
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function resize() {
      sample = route();
      update();
    }
    function hold() {
      if (Math.hypot(speed.x, speed.y) > 150) return;
      cancelAnimationFrame(frame);
      frame = 0;
      keys.forEach(k => { speed[k] = 0; });
      paint();
    }
    paint();
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);
    hero.addEventListener("pointerenter", hold);
    hero.addEventListener("pointerleave", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      hero.removeEventListener("pointerenter", hold);
      hero.removeEventListener("pointerleave", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", update);
    };
  }, [ref, open]);
}
