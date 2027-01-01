/** VectorBase globe geometry. Coordinates are in sphere radii. */
export const tau = 2 * Math.PI;
export type Point = { x: number; y: number; z: number };

// Spiral sampling gives an even mesh at both phone and desktop resolutions.
// Edges are created once in object space, never rebuilt as the globe turns.
export function makeNetwork(count: number) {
  const nodes: Point[] = [],
    links: [number, number][] = [];
  const angle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count,
      d = Math.sqrt(1 - y * y),
      a = i * angle;
    const x = d * Math.cos(a),
      z = d * Math.sin(a);
    nodes.push({ x, y, z });
    for (let j = 0; j < i; j++) {
      const n = nodes[j];
      if ((x - n.x) ** 2 + (y - n.y) ** 2 + (z - n.z) ** 2 < 23 / count) links.push([j, i]);
    }
  }
  return { nodes, links };
}
export function rotateNetwork(
  nodes: Point[],
  target: Point[],
  time: number,
  turn: number,
  tilt: number,
) {
  const a = time * 0.43 + turn,
    b = 0.32 * Math.sin(time * 0.58) + tilt;
  const sa = Math.sin(a),
    ca = Math.cos(a),
    sb = Math.sin(b),
    cb = Math.cos(b);
  for (let j = 0; j < nodes.length; j++) {
    const n = nodes[j],
      d = n.z * ca - n.x * sa;
    const v = target[j];
    v.x = n.x * ca + n.z * sa;
    v.y = n.y * cb - d * sb;
    v.z = n.y * sb + d * cb;
  }
}
