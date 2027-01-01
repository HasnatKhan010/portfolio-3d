// Local coordinates are in the plane of the shoulder. The seat is (0, 0).
// Cache the lit fur and individual fibers once, then articulate the joints.
import type { Mood } from "./Panda";

type Pen = CanvasRenderingContext2D;
const { PI, sin, cos, abs, max, min } = Math;
const tau = 2 * PI;
const cream = ["#fffdf3", "#f4e5d8", "#cfb9b7", "#987986"];
const black = ["#534954", "#322c39", "#1e1a27", "#100e19"];
const silk = ["#ff9363", "#ed5037", "#c72730", "#701626"];
const pad = ["#ffc2ad", "#e7968c", "#d77e7c", "#874057"];

function oval(c: Pen, x: number, y: number, w: number, h: number, paint: string | CanvasGradient) {
  c.fillStyle = paint;
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, tau);
  c.fill();
}

function light(c: Pen, x: number, y: number, radius: number, colors: string[]) {
  const grad = c.createRadialGradient(x, y, 0, x, y, radius);
  colors.forEach((color, i) => grad.addColorStop(i / (colors.length - 1), color));
  return grad;
}

function dome(c: Pen, x: number, y: number, w: number, h: number, colors: string[]) {
  c.save();
  c.translate(x, y);
  c.scale(w, h);
  oval(c, 0, 0, 1, 1, light(c, -.24, -.48, 1.55, colors));
  c.restore();
}

function texture(w: number, h: number, draw: (c: Pen) => void) {
  const surface = document.createElement("canvas");
  surface.width = w * 4;
  surface.height = h * 4;
  const brush = surface.getContext("2d")!;
  brush.setTransform(2, 0, 0, 2, 2 * w, 2 * h);
  draw(brush);
  return (c: Pen, x: number, y: number, angle = 0, sx = 1, sy = 1) => {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(sx, sy);
    c.drawImage(surface, -w, -h, w * 2, h * 2);
    c.restore();
  };
}

function coat(c: Pen, w: number, h: number, colors: string[]) {
  dome(c, 0, 0, w, h, colors);
  // Warm horizon reflected on one edge and moonlight on the other.
  c.save();
  c.clip();
  c.scale(w, h);
  oval(c, 0, 0, 1, 1, light(c, -.05, .02, 1.06, ["#ffba7000", "#ffba7000", "#ffba7000", "#ffba7000", "#ffad6866"]));
  oval(c, 0, 0, 1, 1, light(c, .13, .5, 1.57, ["#ffffff00", "#ffffff00", "#ffffff00", "#dfddff90"]));
  c.restore();
  let seed = 712;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  c.lineWidth = .65;
  for (let i = 0; i < w * 38; i++) {
    const a = random() * tau, r = 1 - random() ** 3;
    const x = cos(a) * w * r, y = sin(a) * h * r;
    c.strokeStyle = random() < .55 ? "#fff8e8" : colors[3];
    c.globalAlpha = .045 + .17 * r ** 10;
    c.beginPath();
    c.moveTo(x - cos(a), y - sin(a));
    c.lineTo(x + cos(a) * random() * 1.9, y + sin(a) * random() * 1.8 + .6);
    c.stroke();
  }
  c.globalAlpha = 1;
}

function materials() {
  const face = texture(66, 56, c => {
    coat(c, 58, 47, cream);
    for (const side of [-1, 1]) {
      c.save();
      c.translate(side * 26, 2);
      c.rotate(-side * .61);
      coat(c, 15.5, 21, black);
      c.restore();
      oval(c, side * 39, 18, 14, 13, light(c, side * 39, 18, 13, ["#ff8d7caa", "#ff9e8c00"]));
    }
    dome(c, 0, 18, 19, 14, ["#ffffff","#fffaf1","#f8eadc","#dbc5bc"]);
    dome(c, 0, 11.5, 7.3, 5.1, ["#695452","#332531","#160f1a"]);
    oval(c, -2.2, 9.8, 1.9, .9, "#fff5e5b0");
    c.strokeStyle = "#3b2028";
    c.lineWidth = 2.1;
    c.lineCap = "round";
    c.stroke(new Path2D("M0 16V20 Q-5 26 -10 20 M0 20 Q5 26 10 20"));
  });
  const ear = texture(24, 24, c => {
    coat(c, 20, 19, black);
    dome(c, 0, 2, 12, 12, ["#150f19","#392633","#985955"]);
  });
  const paw = texture(23, 24, c => coat(c, 16, 14, black));
  const foot = texture(24, 27, c => {
    coat(c, 18, 21, black);
    dome(c, 0, 4, 8.5, 7, pad);
    for (let i = -1; i <= 1; i++) dome(c, i * 7, -8 + abs(i) * 2, 2.9, 3.6, pad);
  });
  const body = texture(55, 50, c => {
    coat(c, 45, 38, black);
    dome(c, 0, 5, 34, 30, cream);
    dome(c, 0, -22, 44, 14, silk);
    dome(c, -5, -19, 36, 13, silk);
    dome(c, 29, -16, 12, 10, silk);
    dome(c, 27, -8, 5.5, 6, ["#fff6c0","#ffcf68","#b54712"]);
  });
  const glint = texture(34, 34, c => {
    oval(c, 0, 0, 33, 33, light(c, 0, 0, 33, ["#fffce1","#ffb83c72","#ff9b251e","#f17a2100"]));
    const star = new Path2D("M0 -12 Q2 -3 5 -2 L11 0 Q3 2 2 5 L0 12 Q-2 3 -5 2 L-11 0 Q-3 -2 -2 -5 Z");
    c.fillStyle = "#ffcf68";
    c.fill(star);
    c.scale(.67, .67);
    c.fillStyle = "#fffce1";
    c.fill(star);
    oval(c, -11, -11, 1.8, 1.8, "#fff5b8");
    oval(c, 14, 8, 1.2, 1.2, "#ffda74");
  });
  return { face, ear, paw, foot, body, glint };
}

let sprites: ReturnType<typeof materials> | undefined;

function eyes(c: Pen, t: number, look: number, mood: Mood) {
  const blink = min(1, abs((t + .8) % 4.3 - 2) * 12);
  for (const side of [-1, 1]) {
    c.save();
    c.translate(23 * side + look * 2, -1);
    if (mood === "happy" || blink < .55) {
      c.strokeStyle = "#0d0913";
      c.lineWidth = 3;
      c.stroke(new Path2D("M-8 1Q0 -9 8 1"));
    } else {
      c.scale(1, blink);
      dome(c, 0, 0, 10.5, 12, ["#fffbed","#fffbed","#c1b5b0"]);
      c.translate(look, mood === "listening" ? 2 : -1.6);
      dome(c, 0, 0, 9.5, 10.3, ["#241821","#201922","#995324"]);
      oval(c, 0, -1, 7.6, 8.2, "#100d19");
      oval(c, -3, -5, 3.1, 3.2, "#fff");
      oval(c, 4, 3, 1.6, 1.6, "#ffe6ad");
    }
    c.restore();
  }
  if (mood === "speaking" || mood === "hover") {
    oval(c, 0, 25, 6, mood === "hover" ? 4 : 4 + sin(t * 21) * 2.5, "#512334");
    oval(c, 0, 27, 3.5, 1.8, "#ff9e88");
  }
}

// A ball takes three beats to return to its next throw. Match the launch
// point and catch point to the paw at the two ends of the flight.
function hand(phase: number, side: number) {
  const cradle = min(1, phase / .55);
  const swing = max(0, (phase - .55) / 1.45);
  return {
    x: side * (81 - 20 * (1 - cos(cradle * PI)) / 2 + 20 * sin(swing * PI / 2)),
    y: -57 + 11 * sin(cradle * PI) - 11 * sin(swing * tau) + 4 * sin(swing * PI),
  };
}

export function paintPanda(c: Pen, t: number, mood: Mood, air: number, lean: number, portrait: boolean) {
  const parts = sprites ??= materials();
  const beat = t / .58, wave = sin(beat * PI);
  const look = mood === "hover" ? 0 : wave * .92;
  c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  c.save();
  const unit = c.canvas.width / (portrait ? 144 : 240);
  c.translate(c.canvas.width / 2, portrait ? c.canvas.height * .55 : 244 * unit);
  c.scale(unit, unit);
  if (!portrait) {
    c.save();
    c.scale(1, .23);
    c.globalAlpha = 1 - air;
    oval(c, 0, 0, 76, 62, light(c, 0, 0, 76, ["#140d21b0","#100c1a66","#100c1a00"]));
    c.restore();
    c.translate(2 * wave, -air * (6 + 5 * sin(t * 2.5)));
    c.rotate(lean * .13 + .025 * wave);
    c.save();
    c.translate(30, -52);
    c.rotate(-.08 + lean * .45 + sin(4 * t) * .13);
    c.fillStyle = "#9a1c29";
    c.fill(new Path2D("M0 0Q22 22 47 13L40 23L43 32Q16 31 0 0"));
    const fold = c.createLinearGradient(8, 8, 9, 27);
    fold.addColorStop(0, "#ff9363");
    fold.addColorStop(.48, "#ed5037");
    fold.addColorStop(1, "#b32228");
    c.fillStyle = fold;
    c.fill(new Path2D("M0 0C25 21 44 1 71 13L62 18L66 26C34 14 25 35 0 0"));
    c.restore();
    parts.body(c, 0, -36 + 1.4 * cos(beat * tau));
    for (const side of [-1, 1]) {
      const p = hand((beat + .55 + (side < 0 ? 0 : 1)) % 2, side);
      const angle = Math.atan2(p.y + 41, p.x - 35 * side);
      parts.paw(c, (p.x + 35 * side) / 2, (p.y - 41) / 2, angle, Math.hypot(p.x - 35 * side, p.y + 41) / 27, .91);
      parts.paw(c, p.x, p.y, side * .25);
      dome(c, p.x, p.y - 8, 10, 4.5, pad);
      parts.foot(c, side * (28 - air * 7), -12 + air * (6 + 5 * wave * side), side * (.48 - air * .4) + .09 * wave);
    }
  }
  c.save();
  if (!portrait) c.translate(2.8 * look, -101 + 2 * cos(beat * tau));
  c.rotate(mood === "hover" ? -.17 : wave * .065 + .04 * sin(t * 2));
  for (const side of [-1, 1]) parts.ear(c, side * 43, -34 + side * wave * 1.7, side * .4);
  parts.face(c, 0, 0);
  eyes(c, t, look, mood);
  c.restore();
  if (!portrait) {
    for (let i = 0; i < 3; i++) {
      const phase = (beat + 6 - i) % 6;
      const side = (i % 2 === 0 ? -1 : 1) * (phase < 3 ? 1 : -1);
      const age = phase % 3, u = min(1, age / 2.45);
      const p = age < 2.45
        ? { x: side * (61 - 142 * u), y: -57 - 4 * 148 * u * (1 - u) }
        : hand(age - 2.45, -side);
      parts.glint(c, p.x, p.y - 18, t * 1.3 + i, .9, .9);
    }
  }
  c.restore();
}
