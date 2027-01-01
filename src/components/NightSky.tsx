import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;

// Shade the sphere once, including the dim earthlit side and rough lunar edge.
function moonTexture(random: () => number) {
  const moon = document.createElement("canvas");
  moon.width = moon.height = 160;
  const ctx = moon.getContext("2d")!;
  const pixels = ctx.createImageData(160, 160);
  for (let i = 0; i < 160 * 160; i++) {
    const x = ((i % 160) - 79.5) / 80;
    const y = (Math.floor(i / 160) - 79.5) / 80;
    const z2 = 1 - x * x - y * y;
    if (z2 <= 0) continue;
    const z = Math.sqrt(z2);
    const terrain = .05 * Math.sin(17 * x + 4 * Math.sin(5 * y)) * Math.cos(13 * y - x)
      + .035 * Math.sin(48 * y) * Math.cos(42 * x) + .13 * (random() - .5);
    // Light comes from the sunset, low on the right.
    const incidence = .53 * x + .72 * y - .45 * z + terrain * .55;
    const sun = Math.min(1, Math.max(0, incidence) ** .29 * (1.1 + terrain));
    const shade = 1 + terrain * 1.4;
    pixels.data.set([53 * shade + 214 * sun, 61 * shade + 188 * sun,
      82 * shade + 146 * sun, 112 + 143 * Math.min(1, sun * 3)], i * 4);
  }
  ctx.putImageData(pixels, 0, 0);
  return moon;
}

// Roads traced in the 1672 × 941 landscape, before the CSS cover crop.
const streets = [
  [697, 662, 876, 657], [782, 706, 954, 698], [853, 683, 1078, 679],
  [981, 656, 1298, 644], [995, 719, 1169, 732], [1178, 692, 1424, 707],
  [1303, 639, 1586, 633], [1450, 684, 1584, 675], [1132, 607, 1546, 611],
];

export default function NightSky({ paused }: { paused: boolean }) {
  const surface = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const setPaused = useRef<(value: boolean) => void>();

  useEffect(() => {
    const canvas = surface.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let seed = 1729;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const moon = moonTexture(random);
    const stars = Array.from({ length: 260 }, () => ({
      x: .14 + random() * .79, y: random() * .37,
      size: .34 + random() ** 5 * 1.05, phase: random() * TAU, speed: .6 + random() * 2,
      color: ["#fff4de", "#e0edff", "#f7faff"][Math.floor(random() * 3)],
    }));
    const lights = streets.flatMap(([a, b, x, y]) =>
      Array.from({ length: Math.round((x - a) / 6) }, () => {
        const u = random();
        return {
          x: a + u * (x - a), y: b + u * (y - b) + (random() - .5) * 9,
          phase: random() * TAU, speed: .55 + random(), size: .55 + random() ** 3 * 1.3,
          color: ["#ffd191", "#ffad69", "#fff2ce", "#dfedff"][Math.floor(random() * 4)],
        };
      })
    );
    let width = 0, height = 0, frame = 0, last = 0;
    let visible = false, stopped = true;
    const dot = (x: number, y: number, size: number) => {
      ctx.beginPath();
      ctx.arc(x, y, size, 0, TAU);
      ctx.fill();
    };

    function paint(c: CanvasRenderingContext2D, t: number) {
      const mobile = width <= 760;
      c.clearRect(0, 0, width, height);
      c.save();
      const phase = t * .018;
      const x = width * (mobile ? .84 : width <= 1024 ? .63 : .553)
        + Math.sin(phase) * Math.min(width * .044, 70);
      const y = mobile
        ? Math.max(98, height * .12) - Math.cos(phase) * 7
        : height * (.225 - Math.cos(phase) * .038);
      const r = Math.max(16, Math.min(width * .025, height * .043, 40));

      for (const star of stars) {
        const sx = star.x * width + 9 * Math.sin(phase);
        const sy = star.y * height - 4 * Math.sin(phase);
        if ((sx - x) ** 2 + (sy - y) ** 2 < r * r) continue;
        const fade = Math.min(1, (.37 - star.y) * 9) * (mobile || star.x < .4 ? .48 : 1);
        const flicker = Math.sin(star.phase + t * star.speed) * .2 + Math.sin(star.phase * 5 + t * 4) * .09;
        c.fillStyle = star.color;
        c.globalAlpha = (.66 + flicker) * fade;
        dot(sx, sy, star.size);
        if (star.size > 1) {
          c.globalAlpha *= .11;
          dot(sx, sy, star.size * 2.3);
        }
      }

      c.globalAlpha = 1;
      const halo = c.createRadialGradient(x + r * .34, y + r * .45, 0, x, y, r * 3.5);
      halo.addColorStop(0, "rgba(255,233,199,.24)");
      halo.addColorStop(.32, "rgba(255,236,211,.10)");
      halo.addColorStop(1, "rgba(232,239,255,0)");
      c.fillStyle = halo;
      dot(x, y, r * 3.5);
      c.drawImage(moon, x - r, y - r, 2 * r, 2 * r);

      const pass = (t + 15) % 19;
      if (pass < 1.05) {
        const u = pass / 1.05;
        const px = (.79 - u * .29) * width, py = (.02 + .23 * u) * height;
        const tail = c.createLinearGradient(px, py, px + width * .1, py - height * .08);
        tail.addColorStop(0, "#f8f2ff");
        tail.addColorStop(1, "rgba(230,195,255,0)");
        c.globalAlpha = Math.sin(u * Math.PI);
        c.strokeStyle = tail;
        c.beginPath();
        c.moveTo(px, py);
        c.lineTo(px + width * .1, py - height * .08);
        c.stroke();
        c.fillStyle = "#fff9eb";
        dot(px, py, 1.2);
      }

      const scale = Math.max(width / 1672, height / 941);
      c.translate((width - 1672 * scale) * (mobile ? .62 : .5), (height - 941 * scale) / 2);
      c.scale(scale, scale);
      for (const light of lights) {
        c.fillStyle = light.color;
        const pulse = light.phase + t * light.speed;
        c.globalAlpha = .49 + .2 * Math.sin(pulse) + .1 * Math.sin(3.5 * pulse);
        c.fillRect(light.x, light.y, light.size * 1.25, light.size);
        if (light.size > 1.3) {
          c.globalAlpha *= .15;
          dot(light.x + 1, light.y + .8, light.size * 2.6);
        }
      }
      // Two traffic directions, with amber tail lights and cooler headlights.
      streets.forEach(([a, b, endX, endY], i) => {
        for (let j = 0; j < 4; j++) {
          const travel = (t * (5 + (i + j) % 7) / (endX - a) + i * .317 + j * .271) % 1;
          const u = j % 2 ? travel : 1 - travel;
          const px = a + (endX - a) * u;
          const py = b + (endY - b) * u + 2.8 * (j % 2);
          c.fillStyle = j % 2 ? "#ff7953" : "#fff8df";
          c.globalAlpha = Math.min(1, 10 * u, 10 * (1 - u));
          c.fillRect(px, py, 3.1, 1.25);
          c.globalAlpha *= .16;
          dot(px + 1.5, py + .6, 3.6);
        }
      });
      c.restore();
    }

    const tick = (now: number) => {
      if (now - last >= 1000 / 24) {
        if (last) elapsed.current += Math.min((now - last) / 1000, .15);
        last = now;
        paint(ctx, elapsed.current);
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !stopped && !document.hidden) frame = requestAnimationFrame(tick);
    };
    setPaused.current = value => {
      stopped = value;
      sync();
    };
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(devicePixelRatio, 1.5, 1800 / width);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(ctx, elapsed.current);
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      setPaused.current = undefined;
      resize.disconnect();
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => setPaused.current?.(paused), [paused]);

  return <canvas className="night-sky" ref={surface} aria-hidden="true" />;
}
