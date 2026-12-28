import { sculpture } from './sculpture';

function projectArt(art: HTMLElement) {
  const draw = sculpture(art.querySelector('pre')!);
  const button = art.querySelector('button')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let visible = false;
  const shape = art.closest<HTMLElement>('[data-shape]')!.dataset.shape!;
  let frame = 0;
  let time = 0;
  let last = 0;

  function animate(now: number) {
    if (now - last >= 1000 / 30 - 1) {
      time += Math.min(80, now - last) / 1000;
      last = now;
      draw(shape, time, true);
    }
    frame = requestAnimationFrame(animate);
  }

  function update() {
    cancelAnimationFrame(frame);

    button.hidden = reduced.matches;
    button.classList.toggle('paused', paused);
    button.setAttribute('aria-label', paused ? button.dataset.play! : button.dataset.pause!);
    const playing = !reduced.matches && !paused;
    draw(shape, time, playing);
    if (playing && visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }
  button.addEventListener('click', () => { paused = !paused; update(); });
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(art);

  return (from: string) => {
    if (from && !paused && !reduced.matches) draw(from, time, false);
    update();
  };
}

const sections = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-for]'), link => {
  const section = document.getElementById(link.dataset.for!)!;
  const art = section.querySelector<HTMLElement>('.sculpture');
  return { link, section, animate: art && projectArt(art) };
});

let active: typeof sections[number] | undefined;
function syncNavigation() {
  const remaining = document.documentElement.scrollHeight - innerHeight - scrollY;
  // Let shorter sections near the footer become active even on tall screens.
  const threshold = Math.max(Math.min(innerHeight * 0.35, 340), innerHeight - remaining - 480);
  let current = sections[0];
  for (const item of sections) {
    if (item.section.getBoundingClientRect().top > threshold) break;
    current = item;
  }
  // Several final anchors can share the same scroll position on tall screens.
  if (remaining <= 2) {
    current = sections.find(({ section }) =>
      '#' + section.id === location.hash && section.getBoundingClientRect().top >= -1
    ) ?? sections[sections.length - 1];
  }
  if (current === active) return;
  active?.link.removeAttribute('aria-current');
  current.link.setAttribute('aria-current', 'location');
  current.animate?.(active?.section.dataset.shape ?? '');
  active = current;
}

syncNavigation();
window.addEventListener('scroll', syncNavigation, { passive: true });
window.addEventListener('resize', syncNavigation);
window.addEventListener('hashchange', syncNavigation);
window.addEventListener('pageshow', syncNavigation);
new ResizeObserver(syncNavigation).observe(document.querySelector('main')!);
