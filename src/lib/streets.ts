/**
 * A small generated street network and a shortest-path search over it.
 * Everything is seeded and rounded, so the server and browser draw the same map.
 */

export type Point = readonly [number, number];
export type Street = { id: number; a: number; b: number; major: boolean; length: number };

export const MAP_SIZE = 800;
const COLS = 17;
const ROWS = 20;
const GAP_X = 66;
const GAP_Y = 56;
const COS = 0.98007;
const SIN = -0.19867;

const round = (n: number) => Math.round(n * 10) / 10;

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Centre line of the river, from the top of the map to the bottom. */
const RIVER: Point[] = [
  [330, -40],
  [372, 120],
  [350, 280],
  [420, 420],
  [500, 560],
  [486, 700],
  [540, 850],
];

export const riverPath = RIVER.reduce((d, [x, y], i) => {
  if (i === 0) return `M${x} ${y}`;
  const [px, py] = RIVER[i - 1];
  const mid = round((py + y) / 2);
  return `${d}C${px} ${mid} ${x} ${mid} ${x} ${y}`;
}, "");

function riverX(y: number) {
  const i = Math.max(1, RIVER.findIndex((p) => p[1] >= y));
  const [x0, y0] = RIVER[i - 1];
  const [x1, y1] = RIVER[i];
  return x0 + ((x1 - x0) * (y - y0)) / (y1 - y0);
}

function build() {
  const random = seeded(20261);
  const nodes: Point[] = [];
  const streets: Street[] = [];
  const index = (i: number, j: number) => j * COLS + i;

  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const x = (i - 2) * GAP_X + (random() - 0.5) * 22;
      const y = (j - 1) * GAP_Y + (random() - 0.5) * 20;
      nodes.push([round(x * COS - y * SIN - 130), round(x * SIN + y * COS + 60)]);
    }
  }

  const add = (a: number, b: number, major: boolean, keep: boolean) => {
    const [x1, y1] = nodes[a];
    const [x2, y2] = nodes[b];
    const midY = (y1 + y2) / 2;
    const overRiver =
      Math.abs((x1 + x2) / 2 - riverX(Math.min(840, Math.max(-30, midY)))) < 44;
    if (!major && (overRiver || !keep)) return;
    const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    streets.push({ id: streets.length, a, b, major, length: major ? length * 0.86 : length });
  };

  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const keepAcross = random() > 0.12;
      const keepDown = random() > 0.14;
      if (i < COLS - 1) add(index(i, j), index(i + 1, j), j % 4 === 2, keepAcross);
      if (j < ROWS - 1) add(index(i, j), index(i, j + 1), i % 5 === 3, keepDown);
    }
  }

  const parks = [
    [10, 5],
    [11, 5],
    [4, 11],
    [12, 13],
  ].map(([i, j]) =>
    [index(i, j), index(i + 1, j), index(i + 1, j + 1), index(i, j + 1)]
      .map((n) => nodes[n].join(","))
      .join(" "),
  );

  return { nodes, streets, parks };
}

export const { nodes, streets, parks } = build();

const links: { to: number; street: Street }[][] = nodes.map(() => []);
for (const street of streets) {
  links[street.a].push({ to: street.b, street });
  links[street.b].push({ to: street.a, street });
}

function nearest(x: number, y: number) {
  let best = 0;
  let bestDistance = Infinity;
  nodes.forEach(([nx, ny], i) => {
    const distance = (nx - x) ** 2 + (ny - y) ** 2;
    if (distance < bestDistance && links[i].length > 2) {
      best = i;
      bestDistance = distance;
    }
  });
  return best;
}

export const start = nearest(160, 590);
export const end = nearest(645, 215);

/** Dijkstra. Returns the streets and junctions of the shortest open route, or null. */
export function findRoute(closed: ReadonlySet<number>) {
  const distance = nodes.map(() => Infinity);
  const from: ({ node: number; street: number } | null)[] = nodes.map(() => null);
  const open = new Set<number>([start]);
  distance[start] = 0;

  while (open.size > 0) {
    let current = -1;
    for (const n of open) if (current < 0 || distance[n] < distance[current]) current = n;
    if (current === end) break;
    open.delete(current);
    for (const { to, street } of links[current]) {
      if (closed.has(street.id)) continue;
      const next = distance[current] + street.length;
      if (next < distance[to]) {
        distance[to] = next;
        from[to] = { node: current, street: street.id };
        open.add(to);
      }
    }
  }

  if (distance[end] === Infinity) return null;

  const junctions = [end];
  const used: number[] = [];
  for (let step = from[end]; step; step = from[step.node]) {
    junctions.unshift(step.node);
    used.unshift(step.street);
  }
  return { junctions, used };
}
