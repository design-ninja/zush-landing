const duration = 2440;
const steps = 120;
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => t * t * (3 - 2 * t);

function landingPoint(price: HTMLElement) {
  const card = price.closest('article')!;
  const section = card.closest('section')!;
  const heading = section.querySelector('h2')!;
  // Scroll reveal removes this translation as pricing enters the viewport.
  const revealOffset = new DOMMatrixReadOnly(getComputedStyle(section).transform).m42;
  const cardRect = card.getBoundingClientRect();
  const headingTop = heading.getBoundingClientRect().top;
  // Keep the heading when both plans fit, otherwise put the one-time card first.
  const top = cardRect.bottom - headingTop + 140 <= innerHeight
    ? headingTop - 100
    : cardRect.top - Math.max(90, Math.min(130, (innerHeight - cardRect.height) / 2));
  const rect = price.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 - top, scroll: scrollY + top - revealOffset };
}

function flightPath(icon: SVGSVGElement, target: ReturnType<typeof landingPoint>) {
  // Carry the actual tilt and hover scale away from the swinging socket.
  const matrix = icon.getScreenCTM()!;
  const origin = new DOMPoint(0, 16).matrixTransform(matrix);
  const tilt = Math.atan2(matrix.b, matrix.a);
  const scale = Math.hypot(matrix.a, matrix.b);
  const centre = innerWidth / 2;
  const direction = origin.x <= centre + 20 ? 1 : -1;
  const sweep = Math.min(centre * .68, centre - 62) * direction;
  const first = centre + sweep;
  const second = centre - sweep;
  // Give longer legs more time. Only horizontal speed reaches zero on the turns.
  const leg = (distance: number) => Math.sqrt(Math.max(1, Math.abs(distance)));
  const outbound = leg(first - origin.x);
  const crossing = leg(second - first);
  const total = outbound + crossing + leg(target.x - second);
  const turn = outbound / total;
  const back = (outbound + crossing) / total;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const u = ease(t);
    const x = t < turn
      ? origin.x + (first - origin.x) * ease(t / turn)
      : t < back
        ? first + (second - first) * ease((t - turn) / (back - turn))
        : second + (target.x - second) * ease((t - back) / (1 - back));
    const y = origin.y + (target.y - origin.y) * (u + Math.sin(Math.PI * u) * .12);
    const size = scale * (1 - u) + u + Math.sin(Math.PI * t) * 2.65;
    const angle = tilt * (1 - u) + direction * u * Math.PI * 2;
    return { x, y, size, angle };
  });
}

function trail(layer: HTMLElement, path: ReturnType<typeof flightPath>) {
  // Delayed copies of the same path stay in sync without per-frame DOM updates.
  for (let i = 1; i <= 18; i++) {
    const dot = document.createElement('i');
    const sparkle = i % 2 === 0;
    dot.className = sparkle ? 'star-glint' : 'star-dust';
    layer.append(dot);
    const drift = Math.sin(i * 12) * (sparkle ? 3 * i : 4);
    const frames = path.map(({ x, y, angle }, j) => {
      const t = j / steps;
      const size = Math.sin(t * Math.PI) * (1 - i / 23);
      const opacity = clamp(t * 6) * clamp((.95 - t) * 7);
      return {
        transform: `translate3d(${x + drift}px,${y - i}px,0) rotate(${angle * 2}rad) scale(${size})`,
        opacity,
      };
    });
    dot.animate(frames, { duration, delay: i * 14, fill: 'both' });
  }
}

export function flyToPrice(button: HTMLButtonElement, price: HTMLElement, land: (x: number, y: number) => void) {
  const icon = button.parentElement!.querySelector<SVGSVGElement>('.glass')!;
  const target = landingPoint(price);
  const path = flightPath(icon, target);
  const layer = document.createElement('div');
  layer.className = 'star-flight';
  layer.setAttribute('aria-hidden', 'true');
  const star = icon.cloneNode(true) as SVGSVGElement;
  star.removeAttribute('class');
  layer.append(star);
  document.body.append(layer);
  trail(layer, path);
  const flight = star.animate(path.map(({ x, y, angle, size }) => ({
    transform: `translate3d(${x}px,${y}px,0) rotate(${angle}rad) scale(${size / 4})`,
  })), { duration, fill: 'both' });

  const controller = new AbortController();
  const clear = () => {
    controller.abort();
    layer.remove();
    icon.classList.remove('in-flight');
  };
  const interrupt = () => {
    flight.cancel();
    window.scrollTo({ top: scrollY, behavior: 'instant' });
    clear();
  };
  for (const event of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
    window.addEventListener(event, interrupt, { signal: controller.signal, passive: true });
  }
  const width = innerWidth;
  window.addEventListener('resize', () => {
    if (innerWidth !== width) interrupt();
  }, { signal: controller.signal });

  icon.classList.add('in-flight');
  window.scrollTo({ top: target.scroll, behavior: 'smooth' });
  flight.onfinish = () => {
    clear();
    land(target.x, target.y);
  };
}
