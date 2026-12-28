const { sin, cos, PI } = Math;
const turn = PI * 2;
const cols = 50, rows = 30;
const samples = 600;
const duration = .55;
const ramp = '.,:;!+*oxO8%#@';
const palettes = [
  ['#8c71b9', '#c2a0ff', '#f0e1ff'],
  ['#4b8969', '#85ebaa', '#e0ffeb'],
  ['#b96f46', '#ff9c61', '#ffe3c7'],
];

type Point = [x: number, y: number, z: number, radius: number];

// Every shape has three equally sampled strands, one per colour.
function point(shape: string, strand: number, u: number): Point {
  const t = turn * u;
  const a = turn * (strand + u) / 3;
  switch (shape) {
    case 'layers':
      return [.62 * cos(t), (strand - 1) * .42 + .23 * sin(t), .57 * sin(t), .105];
    case 'cube': {
      const side = .49;
      if (strand === 1) {
        const corner = Math.floor(4 * u);
        const height = (2 * (4 * u - corner) - 1) * side;
        return [corner === 0 || corner === 3 ? side : -side, height, corner < 2 ? side : -side, .055];
      }
      const scale = side / Math.max(Math.abs(cos(t)), Math.abs(sin(t)));
      return [scale * cos(t), (strand - 1) * side, scale * sin(t), .055];
    }
    case 'orbit': {
      const tilt = PI * strand / 3;
      return [
        .86 * cos(t) * cos(tilt) - .31 * sin(t) * sin(tilt),
        .86 * cos(t) * sin(tilt) + .31 * sin(t) * cos(tilt),
        .8 * sin(t), .048,
      ];
    }
    case 'loop':
      return [.75 * cos(a), .38 * sin(2 * a), .28 * sin(a), .135];
    case 'globe': {
      if (strand === 0) {
        const meridian = Math.floor(4 * u) * PI / 4;
        return [.83 * sin(4 * t) * cos(meridian), .83 * cos(4 * t), .83 * sin(4 * t) * sin(meridian), .023];
      }
      const latitude = strand === 1 ? [-.95, -.49, .49, .95][Math.floor(4 * u)] : 0;
      const angle = strand === 1 ? t * 4 : t;
      return [.83 * cos(latitude) * cos(angle), .83 * sin(latitude), .83 * cos(latitude) * sin(angle), .023];
    }
    default:
      return [.255 * (sin(a) + 2 * sin(2 * a)), .255 * (cos(a) - 2 * cos(2 * a)), -.28 * sin(3 * a), .152];
  }
}

// Match each strand's direction and starting point to the visible pose. This
// keeps rings from collapsing through their centres when their rotations differ.
function align(source: Point[], target: Point[]) {
  const matched: Point[] = [];
  const stride = samples / 24;
  for (let base = 0; base < source.length; base += samples) {
    let best = Infinity, start = 0, step = 1;
    for (const direction of [1, -1]) {
      for (let offset = 0; offset < samples; offset += stride) {
        let cost = 0;
        for (let i = 0; i < samples; i += stride) {
          const p = source[base + (offset + direction * i + samples) % samples];
          const q = target[base + i];
          cost += (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + .25 * (p[2] - q[2]) ** 2;
        }
        if (cost < best) {
          best = cost;
          start = offset;
          step = direction;
        }
      }
    }
    for (let i = 0; i < samples; i++) {
      matched.push(source[base + (start + step * i + samples) % samples]);
    }
  }
  return matched;
}

function rotate(model: Point[], pose: Point[], shape: string, t: number) {
  const spinning = shape === 'globe' || shape === 'cube';
  const yaw = spinning ? .32 * t + .65 : .32 * sin(t * .42);
  const pitch = spinning ? -.42 : .22 * sin(.56 * t);
  const roll = shape === 'knot' ? .16 * t + .25 : .16 * sin(t * .65);
  const a = cos(yaw), b = sin(yaw), c = cos(pitch), d = sin(pitch), e = cos(roll), f = sin(roll);

  for (let i = 0; i < model.length; i++) {
    const p = model[i], q = pose[i];
    const x = a * p[0] + b * p[2];
    const z = a * p[2] - b * p[0];
    const y = c * p[1] - d * z;
    q[0] = x * e - y * f;
    q[1] = x * f + y * e;
    q[2] = d * p[1] + c * z;
    q[3] = p[3];
  }
}

export function sculpture(pre: HTMLPreElement) {
  const depth = new Float32Array(cols * rows);
  const ink = new Uint8Array(cols * rows);
  const spans: HTMLSpanElement[] = [];

  // Project the tubes as overlapping spheres. The closest surface determines
  // the colour and light level at the centre of each character cell.
  function sphere(x: number, y: number, z: number, radius: number, color: number) {
    const r = radius + .012;
    const left = Math.max(0, Math.floor((x - r + 1) * cols / 2));
    const right = Math.min(cols - 1, Math.floor((x + r + 1) * cols / 2));
    const top = Math.max(0, Math.floor((y - r + 1) * rows / 2));
    const bottom = Math.min(rows - 1, Math.floor((y + r + 1) * rows / 2));
    for (let row = top; row <= bottom; row++) {
      const dy = (2 * row + 1) / rows - 1 - y;
      for (let col = left; col <= right; col++) {
        const dx = (2 * col + 1) / cols - 1 - x;
        const h = r * r - dx * dx - dy * dy;
        if (h <= 0) continue;
        const dz = Math.sqrt(h);
        const index = row * cols + col;
        if (z + dz <= depth[index]) continue;
        depth[index] = z + dz;
        const light = Math.max(0, (-.37 * dx - .48 * dy + .79 * dz) / r);
        const shade = Math.min(.99, .30 + .27 * z + .53 * light);
        ink[index] = color * ramp.length + Math.floor(shade * ramp.length);
      }
    }
  }

  // Keep a single selectable block of text and reuse adjacent colour runs.
  function print() {
    let count = 0, color = '', text = '';
    function flush() {
      let span = spans[count++];
      if (!span) {
        span = document.createElement('span');
        spans.push(span);
        pre.append(span);
      }
      span.style.color = color;
      // Each run can start in a different cell on the next frame.
      // A new text node avoids reporting the moving glyphs as a layout shift.
      span.textContent = text;
      text = '';
    }
    for (let i = 0; i < ink.length; i++) {
      if (i && i % cols === 0) text += '\n';
      if (depth[i] === -Infinity) {
        text += ' ';
        continue;
      }
      const shade = ink[i] % ramp.length;
      const next = palettes[Math.floor(ink[i] / ramp.length)][shade >= 12 ? 2 : shade >= 7 ? 1 : 0];
      if (color && color !== next) flush();
      color = next;
      text += ramp[shade];
    }
    flush();
    while (spans.length > count) spans.pop()!.remove();
  }

  let shape = '';
  let model: Point[] = [];
  let pose: Point[] = [];
  let core = 0;
  let morph: { from: Point[]; core: number; start: number } | undefined;

  return (next: string, time: number, animate: boolean) => {
    // A new scroll target can arrive halfway through a morph. Keep the exact
    // pose on screen as the starting point, including the orbit's nucleus.
    const previous = pose;
    const changed = next !== shape;
    if (changed) {
      shape = next;
      model = Array.from({ length: samples * 3 }, (_, i) => point(shape, Math.floor(i / samples), (i % samples) / samples));
      pose = model.map(p => [...p]);
    }
    rotate(model, pose, shape, time);
    if (changed && animate && previous.length) {
      morph = { from: align(previous, pose), core, start: time };
    }
    if (!animate || (morph && time - morph.start >= duration)) morph = undefined;
    core = shape === 'orbit' ? .13 : 0;
    if (morph) {
      const { from, start } = morph;
      const p = (time - start) / duration;
      const mix = p * p * (3 - 2 * p);
      for (let i = 0; i < pose.length; i++) {
        for (let j = 0; j < 4; j++) {
          pose[i][j] = from[i][j] + (pose[i][j] - from[i][j]) * mix;
        }
      }
      core = morph.core + (core - morph.core) * mix;
    }
    depth.fill(-Infinity);
    for (let i = 0; i < pose.length; i++) {
      const p = pose[i];
      sphere(p[0], p[1], p[2], p[3], Math.floor(i / samples));
    }
    if (core) sphere(0, 0, 0, core, 1);
    print();
  };
}
