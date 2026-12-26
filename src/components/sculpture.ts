// Sample a tube around a 3D curve. Each vertex carries its outward normal.
type Curve = (angle: number) => [number, number, number];
const { sin, cos, PI } = Math;
const turn = PI * 2;

function surface(shape: string) {
  const points: number[] = [];
  function tube(curve: Curve, radius: number, steps: number, color?: number) {
    for (let i = 0; i < steps; i++) {
      const t = turn * i / steps;
      const [x, y, z] = curve(t);
      const [a, b, c] = curve(t + .001);
      const dx = a - x, dy = b - y, dz = c - z;
      const length = Math.hypot(dx, dy, dz);
      const horizontal = Math.hypot(dx, dy);
      const u = horizontal ? dy / horizontal : 1;
      const v = horizontal ? -dx / horizontal : 0;
      const tint = color ?? Math.floor(3 * i / steps);
      for (let j = 0; j < 60; j++) {
        const angle = turn * j / 60;
        const s = sin(angle) / length;
        const nx = u * cos(angle) - v * dz * s;
        const ny = v * cos(angle) + u * dz * s;
        const nz = -horizontal * s;
        points.push(x + nx * radius, y + ny * radius, z + nz * radius, nx, ny, nz, tint);
      }
    }
  }

  if (shape === 'cube') {
    const side = .49;
    const edge = (t: number) => (t / PI - 1) * side;
    for (const a of [-side, side]) {
      for (const b of [-side, side]) {
        tube(t => [a, b, edge(t)], .055, 60, 0);
        tube(t => [a, edge(t), b], .055, 60, 1);
        tube(t => [edge(t), a, b], .055, 60, 2);
      }
    }
  } else if (shape === 'orbit') {
    for (let i = 0; i < 3; i++) {
      const a = PI * i / 3;
      tube(t => [
        .86 * cos(t) * cos(a) - .31 * sin(t) * sin(a),
        .86 * cos(t) * sin(a) + .31 * sin(t) * cos(a),
        .8 * sin(t),
      ], .048, 190, i);
    }
    tube(t => [.08 * cos(t), .08 * sin(t), 0], .075, 50, 1);
  } else if (shape === 'layers') {
    for (const height of [-.42, 0, .42]) {
      tube(t => [.62 * cos(t), height + .23 * sin(t), .57 * sin(t)], .105, 180, Math.sign(height) + 1);
    }
  } else if (shape === 'globe') {
    for (let i = 0; i < 6; i++) {
      const a = i * PI / 6;
      tube(t => [.83 * sin(t) * cos(a), .83 * cos(t), .83 * sin(t) * sin(a)], .034, 150, 0);
    }
    for (const a of [-.95, -.49, 0, .49, .95]) {
      tube(t => [.83 * cos(a) * cos(t), .83 * sin(a), .83 * cos(a) * sin(t)], .03, 140, a ? 1 : 2);
    }
  } else if (shape === 'loop') {
    tube(t => [.75 * cos(t), .38 * sin(2 * t), .28 * sin(t)], .135, 400);
  } else {
    tube(t => [
      .255 * (sin(t) + 2 * sin(2 * t)),
      .255 * (cos(t) - 2 * cos(2 * t)),
      -.28 * sin(3 * t),
    ], .152, 540);
  }
  return new Float32Array(points);
}

const cols = 75, rows = 50;
const ramp = ' .:/|!+*r=1)?n8O0%&@#';
const palettes = [
  ['#755fa0', '#c2a0ff', '#f0e1ff'],
  ['#41785b', '#85ebaa', '#e0ffeb'],
  ['#a85f3c', '#ff9c61', '#ffe3c7'],
];

export function sculpture(ctx: CanvasRenderingContext2D) {
  const depth = new Float32Array(cols * rows);
  const shade = new Float32Array(cols * rows);
  const tint = new Uint8Array(cols * rows);
  let current = '';
  let points: Float32Array;
  ctx.font = 'bold 13px monospace';
  ctx.textBaseline = 'middle';

  return (shape: string, t: number) => {
    if (current !== shape) {
      current = shape;
      points = surface(shape);
    }
    const spinning = shape === 'globe' || shape === 'cube';
    const yaw = spinning ? .32 * t + .65 : .32 * sin(t * .42);
    const pitch = spinning ? -.42 : .22 * sin(.56 * t);
    const roll = shape === 'knot' ? .16 * t + .25 : .16 * sin(t * .65);
    const a = cos(yaw), b = sin(yaw), c = cos(pitch), d = sin(pitch), e = cos(roll), f = sin(roll);

    // Orthographic projection with a depth buffer at character resolution.
    depth.fill(-Infinity);
    for (let i = 0; i < points.length; i += 7) {
      const x = a * points[i] + b * points[i+2];
      const z = a * points[i+2] - b * points[i];
      const y = c * points[i+1] - d * z;
      const distance = d * points[i+1] + c * z;
      const col = Math.floor((1 + x * e - y * f) * cols / 2);
      const row = Math.floor((1 + x * f + y * e) * rows / 2);
      const index = row * cols + col;
      if (distance <= depth[index]) continue;
      depth[index] = distance;
      const nx = a * points[i+3] + b * points[i+5];
      const nz = a * points[i+5] - b * points[i+3];
      const ny = c * points[i+4] - d * nz;
      const facing = d * points[i+4] + c * nz;
      const light = -.37 * (nx * e - ny * f) - .48 * (nx * f + ny * e) + .79 * facing;
      shade[index] = Math.min(.99, .32 + .22 * distance + .53 * Math.max(0, light) + .05 * (1 - facing));
      tint[index] = points[i+6];
    }

    ctx.clearRect(0, 0, 600, 600);
    for (let i = 0; i < depth.length; i++) {
      if (depth[i] === -Infinity) continue;
      const value = shade[i];
      ctx.fillStyle = palettes[tint[i]][value > .88 ? 2 : value > .49 ? 1 : 0];
      ctx.fillText(ramp[Math.floor(value * ramp.length)], (i % cols) * 8, Math.floor(i / cols) * 12 + 6);
    }
  };
}
