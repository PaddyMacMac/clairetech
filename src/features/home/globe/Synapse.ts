import { drawAgents } from "./agentOverlay.ts";
import { makeNetwork, rotateNetwork, tau } from "./neural.ts";

type Surface = CanvasRenderingContext2D;
type Paint = string | CanvasGradient;
const violet = "#977bff",
  cyan = "#4ddbff",
  rose = "#ff63bc";
const palette = [cyan, "#76acff", violet, "#c890ff", rose];
const { sin, cos, PI } = Math;
const mesh = makeNetwork(218);
const dust = Array.from({ length: 240 }, (_, i) => ({
  x: ((i * 0.618034) % 1) * 7 - 4.5,
  y: ((i * 0.381966 * 0.59) % 1) * 4.5 - 2.25,
  size: 0.42 + 1.7 * Math.pow(sin(i * 165.12), 12),
  tone: palette[i % 5],
}));
function halo(c: Surface, x: number, y: number, r: number, color: string, alpha: number) {
  c.globalAlpha = alpha;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(0.32, color + "75");
  g.addColorStop(1, color + "00");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
function star(c: Surface, x: number, y: number, size: number, color: string, alpha: number) {
  halo(c, x, y, size * 5, color, alpha * 0.8);
  c.globalAlpha = alpha;
  c.fillStyle = "#f5fdff";
  c.beginPath();
  c.arc(x, y, size, 0, tau);
  c.fill();
}
function spectrum(c: Surface, r: number) {
  const g = c.createLinearGradient(-r, -0.27 * r, r, 0.27 * r);
  palette.forEach((v, i) => g.addColorStop(i / 4, v));
  return g;
}
function backdrop(c: Surface, t: number, r: number) {
  halo(c, -r * 0.82, -r * 0.24, 2.05 * r, "#1355ed", 0.33);
  halo(c, r * 0.78, r * 0.27, 1.98 * r, "#a724bb", 0.34);
  for (let i = 0; i < dust.length; i++) {
    const p = dust[i],
      x = r * (p.x + 0.07 * sin(t * p.size + i)),
      y = r * (p.y + 0.086 * cos(t * 0.6 + i));
    const fade = 0.38 + 0.3 * cos(t * 2.3 + i);
    if (p.size > 1.99) star(c, x, y, p.size * 0.83, p.tone, fade);
    else {
      c.globalAlpha = fade;
      c.fillStyle = p.tone;
      c.fillRect(x, y, p.size, p.size);
    }
  }
}
// Three moving banks of light bend toward the sphere. Signals run along
// those same functions so each bright head stays tied to its own filament.
function streams(c: Surface, t: number, r: number) {
  const gradient = spectrum(c, r * 1.7);
  const strands = 21;
  for (let bank = 0; bank < 3; bank++) {
    const sign = bank === 1 ? -1 : 1;
    const phase = t * (0.85 + bank * 0.17) + bank * 2;
    function path(x: number, line: number) {
      const twist = Math.sin(x * 1.64 + phase);
      const envelope = 0.68 + 0.32 * cos(x * 2.2 - phase);
      return (
        r *
        (sign * x * -0.17 +
          (0.38 + 0.08 * bank) * sin(x * 1.36 + phase) +
          0.26 * sin(x * 2.6 - t * 0.59 + line * 0.8 + bank) +
          line * envelope * (0.14 + 0.23 * twist))
      );
    }
    for (let i = 0; i < strands; i++) {
      const line = (i / (strands - 1)) * 2 - 1;
      c.beginPath();
      for (let j = 0; j <= 86; j++) {
        const x = -4.7 + j * 0.094;
        c.lineTo(r * x, path(x, line));
      }
      c.strokeStyle = gradient;
      if (i === 0 || i === strands - 1) {
        c.lineWidth = 7;
        c.globalAlpha = 0.052;
        c.stroke();
      }
      c.globalAlpha = i % 5 === 0 ? 0.42 : 0.18;
      c.lineWidth = i % 5 === 0 ? 1.15 : 0.64;
      c.stroke();
      if (i % 3) continue;
      const x = ((i * 0.735 + bank * 0.397 + t * (0.177 + i * 0.0013)) % 1) * 7.5 - 4.3;
      const beam = c.createLinearGradient(r * (x - 0.49), 0, r * x, 0);
      const col = x < 0 ? cyan : rose;
      beam.addColorStop(0, col + "00");
      beam.addColorStop(0.82, col);
      beam.addColorStop(1, "#ffffff");
      c.beginPath();
      for (let k = 0; k <= 10; k++) {
        const u = x - 0.49 + k * 0.049;
        c.lineTo(r * u, path(u, line));
      }
      c.globalAlpha = 0.95;
      c.strokeStyle = beam;
      c.lineWidth = 1.6;
      c.stroke();
      star(c, r * x, path(x, line), 1.9, col, 0.92);
    }
  }
}
function drawShell(c: Surface, t: number, r: number) {
  // Dark refractive centre, soft caustics and a bright, shifting rim.
  const glow = 0.5 + 0.5 * cos(t * 3.1);
  c.globalCompositeOperation = "source-over";
  const glass = c.createRadialGradient(0.1 * r, -0.07 * r, 0, 0, 0, r);
  glass.addColorStop(0, "#311783ee");
  glass.addColorStop(0.52, "#17104bf2");
  glass.addColorStop(0.82, "#111c57ed");
  glass.addColorStop(0.955, "#3947b0db");
  glass.addColorStop(1, "#9279ffc0");
  c.globalAlpha = 1;
  c.fillStyle = glass;
  c.beginPath();
  c.arc(0, 0, r, 0, tau);
  c.fill();
  c.save();
  c.clip();
  c.globalCompositeOperation = "lighter";
  halo(c, -0.74 * r, -0.35 * r, 0.96 * r, "#00d9ff", 0.55);
  halo(c, 0.71 * r, 0.35 * r, 0.95 * r, "#ff2684", 0.62);
  halo(c, 0.22 * r, -0.66 * r, 0.94 * r, "#8733ff", 0.49);
  halo(c, 0.09 * r, 0.38 * r, 0.66 * r, "#7925ff", 0.48);
  // Flowing ribbons just below the mesh.
  for (let layer = 0; layer < 3; layer++) {
    c.save();
    c.rotate(t * 0.19 + layer * 2.09);
    for (let k = 0; k < 13; k++) {
      c.beginPath();
      for (let n = 0; n <= 60; n++) {
        const u = (n / 60) * tau;
        const w =
          0.73 +
          0.126 * sin(3 * u + t * 1.65 + k * 0.08 + layer) +
          0.08 * cos(2 * u - t * 0.6) +
          k * 0.008;
        c.lineTo(r * w * cos(u), r * w * sin(u) * (0.74 + 0.14 * sin(t + layer)));
      }
      c.strokeStyle = palette[layer * 2];
      c.globalAlpha = k === 0 ? 0.47 : 0.122;
      c.lineWidth = k === 0 ? 1.55 : 0.7;
      c.stroke();
    }
    c.restore();
  }
  halo(c, 0, 0, r * 0.84, violet, 0.4 + 0.23 * glow);
  halo(c, 0, 0, r * (0.32 + glow * 0.23), "#9ccfff", 0.52);
  c.restore();
  c.globalCompositeOperation = "lighter";
  const gradient = spectrum(c, r);
  c.strokeStyle = gradient;
  c.beginPath();
  c.arc(0, 0, r, 0, tau);
  for (const [width, alpha] of [
    [0.135, 0.063],
    [0.05, 0.16],
    [0.016, 0.9],
  ]) {
    c.globalAlpha = alpha;
    c.lineWidth = width * r;
    c.stroke();
  }
  for (let l = 0; l < 6; l++) {
    const a = t * (l % 2 ? 0.6 : -0.74) + (l * tau) / 6;
    c.globalAlpha = 0.64;
    c.lineWidth = Math.max(1.3, 0.018 * r);
    c.beginPath();
    c.arc(0, 0, r * (0.965 + 0.011 * sin(t * 2 + l)), a, a + 0.31);
    c.stroke();
  }
}
function orbits(c: Surface, t: number, r: number, front: boolean, angle: number) {
  // Draw the two halves separately so the sphere occludes the far side.
  for (let j = 0; j < 2; j++) {
    c.save();
    const w = r * (j === 0 ? 1.58 : 1.37);
    const h = r * (0.36 + 0.21 * cos(0.85 * t + j * 1.6));
    const rot = (j === 0 ? -0.42 : 0.6) + 0.21 * sin(t * 0.53 + j) + angle * 0.11;
    c.rotate(rot);
    const tone = j === 0 ? cyan : rose;
    const a = front ? 0 : PI;
    c.beginPath();
    c.ellipse(0, 0, w, h, 0, a, a + PI);
    c.strokeStyle = tone;
    c.lineWidth = 0.92;
    c.globalAlpha = front ? 0.61 : 0.34;
    c.stroke();
    c.lineWidth = 5;
    c.globalAlpha = 0.06;
    c.stroke();
    for (let i = 0; i < 4; i++) {
      const u = ((j === 0 ? 1.38 : 1.74) * t + i * PI * 0.5 + j * 1.34) % tau;
      if (sin(u) > 0 !== front) continue;
      const x = w * cos(u),
        y = h * sin(u);
      for (let k = 0; k < 7; k++) {
        c.beginPath();
        c.ellipse(0, 0, w, h, 0, u - (k + 1) * 0.04, u - k * 0.04);
        c.lineWidth = 1.5;
        c.globalAlpha = (7 - k) * 0.13;
        c.stroke();
      }
      star(c, x, y, Math.max(1.6, r * (i % 2 ? 0.017 : 0.025)), tone, 0.97);
    }
    c.restore();
  }
}
export function createScene() {
  const projection = mesh.nodes.map((n) => ({ ...n }));
  function connections(
    c: Surface,
    r: number,
    t: number,
    turn: number,
    tilt: number,
    gradient: Paint,
  ) {
    rotateNetwork(mesh.nodes, projection, t, turn, tilt);
    c.strokeStyle = gradient;
    for (let d = 0; d < 3; d++) {
      c.beginPath();
      for (const [i, j] of mesh.links) {
        const p = projection[i],
          q = projection[j];
        if (p.z < -0.05 || q.z < -0.05 || Math.floor((p.z + q.z) * 1.5) !== d) continue;
        c.moveTo(p.x * r, p.y * r);
        c.lineTo(q.x * r, q.y * r);
      }
      c.globalAlpha = 0.29 - d * 0.055;
      c.lineWidth = 0.74;
      c.stroke();
    }
    for (let n = 0; n < projection.length; n++) {
      const p = projection[n];
      if (p.z < 0) continue;
      const pulse = (0.5 + 0.5 * sin(t * 3.6 + mesh.nodes[n].y * 7 + mesh.nodes[n].x * 3)) ** 4;
      const scale = Math.max(0.75, r / 160);
      c.globalAlpha = 0.45 + 0.52 * pulse;
      c.fillStyle = "#ddfaff";
      c.beginPath();
      c.arc(r * p.x, r * p.y, (0.92 + 1.5 * pulse) * scale, 0, tau);
      c.fill();
      if (pulse > 0.65) halo(c, p.x * r, p.y * r, scale * 9, p.x < 0 ? cyan : rose, pulse * 0.7);
    }
    for (let n = 0; n < 26; n++) {
      const a = t * 0.86 + n * 0.822;
      const [i, j] = mesh.links[(n * 59 + Math.floor(a)) % mesh.links.length];
      const u = a % 1,
        p = projection[i],
        q = projection[j];
      if (p.z < 0 || q.z < 0) continue;
      const k = 0.5 - 0.5 * cos(PI * u);
      star(c, r * (p.x + (q.x - p.x) * k), r * (p.y + (q.y - p.y) * k), 1.85, cyan, sin(PI * u));
    }
  }
  return function render(
    c: Surface,
    t: number,
    r: number,

    turn: number,
    tilt: number,
  ) {
    const beat = 0.5 + 0.5 * sin(t * 3.1);
    c.save();
    c.lineCap = "round";
    c.globalCompositeOperation = "lighter";
    backdrop(c, t, r);
    streams(c, t, r);
    const rad = r * (0.978 + 0.026 * beat);
    halo(c, 0, 0, r * 1.58, "#734bff", 0.52 + 0.18 * beat);
    const gradient = spectrum(c, r);
    for (let i = 0; i < 2; i++) {
      const u = (t * 0.39 + i * 0.5) % 1;
      c.beginPath();
      c.arc(0, 0, rad * (1.02 + 0.55 * u), 0, tau);
      c.globalAlpha = (1 - u) ** 2 * 0.46;
      c.strokeStyle = gradient;
      c.lineWidth = 1.2;
      c.stroke();
    }
    orbits(c, t, rad, false, turn);
    drawShell(c, t, rad);
    connections(c, rad, t, turn, tilt, gradient);
    orbits(c, t, rad, true, turn);
    drawAgents(c, t, r);
    c.restore();
  };
}
