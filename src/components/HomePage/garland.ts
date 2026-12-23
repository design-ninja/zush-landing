import { bindStarOffer } from './starOffer';

const ruby = '#ff315c', gold = '#ffb319', mint = '#00d89f', ice = '#36aaff', violet = '#a875ff';
const colours = [
  ruby, gold, mint, ice, gold, ruby, violet, gold, mint,
  ice, ruby, gold, mint, gold, violet, ruby, ice, gold,
];

function hangLights(lights: HTMLElement, strand: Element, width: number) {
  const bulb = lights.querySelector<HTMLTemplateElement>('[data-shape="bulb"]')!;
  const star = lights.querySelector<HTMLTemplateElement>('[data-shape="star"]')!;
  const canBuy = !document.documentElement.hasAttribute('data-pricing-hidden');
  const fragment = document.createDocumentFragment();
  const lamps = [];
  // Each 360px arc has nine lights. The middle star is always at the viewport centre.
  const limit = Math.ceil(width / 80);
  for (let i = -limit; i <= limit; i++) {
    const index = ((i + 4) % 18 + 18) % 18;
    const isStar = i % 9 === 0;
    const t = (index % 9 + .5) / 9;
    const x = width / 2 + i * 40;
    const y = 96 * t * (1 - t);
    const source = isStar ? star : bulb;
    const mount = source.content.firstElementChild!.cloneNode(true) as HTMLElement;
    mount.style.left = `${x}px`;
    mount.style.top = `${y}px`;
    mount.style.color = colours[index];
    mount.style.setProperty('--delay', `${-1.2 * ((index + Math.floor(index / 3) + Math.floor(index / 9)) % 3)}s`);
    const button = mount.querySelector('button');
    if (button) {
      if (!canBuy || x < -11 || x > width + 11) button.remove();
      else button.tabIndex = i === 0 ? 0 : -1;
    }
    const pendant = mount.querySelector<HTMLElement>('.pendant')!;
    const rest = ((.5 - t) * 34 + (index % 2 ? 6 : -6)) * Math.PI / 180;
    pendant.style.rotate = `${rest}rad`;
    lamps.push({ pendant, x, y, rest, length: isStar ? 16 : 12, angle: 0, velocity: 0 });
    fragment.append(mount);
  }
  strand.replaceChildren(fragment);
  return lamps;
}

export function bindGarland(lights: HTMLElement) {
  const strand = lights.querySelector('.strand')!;
  bindStarOffer(strand);
  let lamps: ReturnType<typeof hangLights> = [];
  new ResizeObserver(([entry]) => {
    if (!entry.contentRect.width) return;
    lamps = hangLights(lights, strand, entry.contentRect.width);
    // Reveal the wire and the first complete row of lights together.
    lights.style.removeProperty('opacity');
  }).observe(lights);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, lastTime = 0;
  const tick = (now: number) => {
    frame = 0;
    const dt = Math.max(0, Math.min((now - lastTime) / 1000, .04));
    lastTime = now;
    let moving = false;
    for (const lamp of lamps) {
      if (!lamp.angle && !lamp.velocity) continue;
      // Damped pendulum around the wire, with the heavier-looking stars on a longer arm.
      const acceleration = -1100 / lamp.length * Math.sin(lamp.angle) - 3.7 * lamp.velocity;
      lamp.velocity += acceleration * dt;
      lamp.angle += lamp.velocity * dt;
      if (Math.abs(lamp.angle) < .004 && Math.abs(lamp.velocity) < .04) {
        lamp.angle = lamp.velocity = 0;
      } else {
        moving = true;
      }
      lamp.pendant.style.rotate = `${lamp.rest + lamp.angle}rad`;
    }
    if (moving) frame = requestAnimationFrame(tick);
  };

  let previous: PointerEvent | null = null;
  const push = (event: PointerEvent) => {
    const from = previous;
    previous = event;
    if (!from || event.pointerType === 'touch' || event.clientY > 140 && from.clientY > 140) return;
    const bounds = lights.getBoundingClientRect();
    const scale = bounds.width / lights.offsetWidth;
    const x = (from.clientX - bounds.left) / scale;
    const y = (from.clientY - bounds.top) / scale;
    const dx = (event.clientX - from.clientX) / scale;
    const dy = (event.clientY - from.clientY) / scale;
    const distance = Math.hypot(dx, dy);
    if (!distance) return;
    // Test the swept segment so a fast pass between pointer events still catches each bulb.
    for (const lamp of lamps) {
      const angle = lamp.rest + lamp.angle;
      const rx = lamp.x - lamp.length * Math.sin(angle) - x;
      const ry = lamp.y + lamp.length * Math.cos(angle) - y;
      const t = Math.min(1, Math.max(0, (rx * dx + ry * dy) / (distance * distance)));
      const weight = 1 - Math.hypot(rx - dx * t, ry - dy * t) / 34;
      if (weight <= 0) continue;
      const tangent = dx * Math.cos(angle) + dy * Math.sin(angle);
      const impulse = tangent * Math.min(1, 40 / distance) * weight * .16;
      lamp.velocity = Math.max(-7, Math.min(7, lamp.velocity - impulse));
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
  };

  let visible = false;
  const sync = () => {
    if (visible && !reduced.matches) {
      window.addEventListener('pointermove', push, { passive: true });
    } else {
      window.removeEventListener('pointermove', push);
      previous = null;
      cancelAnimationFrame(frame);
      frame = 0;
      for (const lamp of lamps) {
        lamp.angle = lamp.velocity = 0;
        lamp.pendant.style.rotate = `${lamp.rest}rad`;
      }
    }
  };
  reduced.addEventListener('change', sync);
  return (active: boolean) => {
    visible = active;
    sync();
  };
}
