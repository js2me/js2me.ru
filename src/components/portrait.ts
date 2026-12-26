const ramp = ' .,:;=+*ox8%#@';
const symbols = '01$/+><%{}[]#@';
const cellWidth = 10, cellHeight = 16;
const assemblyDuration = 200;
const revealDuration = 240;
const cellFade = 100;

export async function assemblePortrait(photo: HTMLImageElement, canvas: HTMLCanvasElement) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 760px)');
  if (reduced.matches) return canvas.remove();

  await photo.decode();
  const ctx = canvas.getContext('2d');
  const texture = document.createElement('canvas');
  const ink = texture.getContext('2d');
  if (!ctx || !ink || reduced.matches) return canvas.remove();

  const cols = small.matches ? 32 : 64;
  const rows = Math.round(cols * cellWidth * 5 / (4 * cellHeight));
  const width = canvas.width = texture.width = cols * cellWidth;
  const height = canvas.height = texture.height = rows * cellHeight;
  const style = getComputedStyle(canvas);
  const background = style.getPropertyValue('--bg').trim();
  const accents = ['--accent', '--purple', '--orange'].map(name => style.getPropertyValue(name).trim());

  // Match the 4:5 object-fit crop, sampling one colour per character.
  const size = photo.naturalWidth;
  ink.imageSmoothingQuality = 'high';
  ink.drawImage(photo, size / 10, 0, size * .8, size, 0, 0, cols, rows);
  const { data } = ink.getImageData(0, 0, cols, rows);
  ink.fillStyle = background;
  ink.fillRect(0, 0, width, height);
  // Keep the face visible between the glyphs from the first frame.
  ink.globalAlpha = .55;
  ink.drawImage(photo, size / 10, 0, size * .8, size, 0, 0, width, height);
  ink.globalAlpha = .78;
  ink.font = ctx.font = 'bold 16px monospace';
  ink.textBaseline = ctx.textBaseline = 'middle';

  // Cache the finished ASCII portrait. Its cells settle from the face outwards.
  const cells = Array.from({ length: cols * rows }, (_, index) => {
    const x = index % cols * cellWidth;
    const y = Math.floor(index / cols) * cellHeight;
    const pixel = index * 4;
    const r = data[pixel], g = data[pixel + 1], b = data[pixel + 2];
    const light = (r + 2 * g + b) / 1020;
    const glyph = ramp[Math.round(Math.sqrt(light) * (ramp.length - 1))];
    ink.fillStyle = `rgb(${r * 1.37 + 20} ${g * 1.4 + 20} ${b * 1.38 + 48})`;
    ink.fillText(glyph, x, y + cellHeight / 2);

    const distance = Math.min(1, Math.hypot(x / width - .54, y / height - .44) * 1.5);
    const delay = Math.max(0, distance - Math.random() * .4);
    return {
      x, y,
      dx: (x - width / 2) * .7 + (Math.random() - .5) * width * .4,
      dy: (y - height / 2) * .7 + (Math.random() - .5) * height * .4,
      land: assemblyDuration * delay,
      reveal: assemblyDuration + revealDuration * delay,
      color: accents[Math.floor(Math.random() * accents.length)],
    };
  });

  // Clear the overlay cell by cell, retaining a few characters in the corners.
  const mask = ctx.createLinearGradient(0, 0, width, height);
  mask.addColorStop(0, '#0002');
  mask.addColorStop(.24, '#000');
  mask.addColorStop(.72, '#000');
  mask.addColorStop(1, '#0002');

  const start = performance.now();
  const draw = (now: number) => {
    if (reduced.matches) return canvas.remove();
    const elapsed = now - start;
    ctx.drawImage(texture, 0, 0);
    if (elapsed < assemblyDuration) {
      ctx.fillStyle = background;
      ctx.globalAlpha = .4;
      for (const cell of cells) {
        if (elapsed < cell.land) ctx.fillRect(cell.x, cell.y, cellWidth, cellHeight);
      }
      for (const cell of cells) {
        const remaining = (cell.land - elapsed) / assemblyDuration;
        if (remaining <= 0 || remaining > 1) continue;
        const offset = remaining ** 3;
        const symbol = symbols[Math.floor((cell.land - elapsed) / 75 + cell.x + cell.y) % symbols.length];
        ctx.globalAlpha = 2 * remaining * (1 - remaining);
        ctx.fillStyle = cell.color;
        ctx.fillText(symbol, cell.x + cell.dx * offset, cell.y + cellHeight / 2 + cell.dy * offset);
      }
    } else {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = small.matches ? '#000' : mask;
      for (const cell of cells) {
        if (elapsed < cell.reveal) continue;
        ctx.globalAlpha = Math.min(1, (elapsed - cell.reveal) / cellFade);
        ctx.fillRect(cell.x, cell.y, cellWidth, cellHeight);
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.globalAlpha = 1;
    if (elapsed < assemblyDuration + revealDuration + cellFade) requestAnimationFrame(draw);
    else canvas.classList.add('assembled');
  };

  canvas.classList.add('started');
  draw(start);
}
