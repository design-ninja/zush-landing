import { flyToPrice } from './starFlight';
import { PRO_ONE_TIME_PROMOTION } from '@/constants/promotion';
import { getAnalyticsPageProperties, trackAnalyticsEvent } from '@/utils/analytics';
import { revealStarPromo } from '@/utils/landingPromo';

function celebrate(price: HTMLElement, badge: HTMLElement, x: number, y: number) {
  const rect = price.getBoundingClientRect();
  const dx = x - (rect.x + rect.width / 2);
  const dy = y - (rect.y + rect.height / 2);
  const bounce = [
    { transform: 'scale(1.15)', opacity: 1, offset: .6 },
    { transform: 'scale(1)' },
  ];
  price.animate([
    { transform: `translate(${dx}px, ${dy}px) scale(.55)`, opacity: 0 },
    ...bounce,
  ], { duration: 480, easing: 'ease-out' });
  badge.animate([
    { transform: 'scale(.55)', opacity: 0 },
    ...bounce,
  ], { duration: 520, delay: 100, fill: 'backwards', easing: 'ease-out' });

  const ring = document.createElement('i');
  ring.className = 'star-ring';
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  document.body.append(ring);
  ring.animate([
    { transform: 'scale(.15)', opacity: 1 },
    { transform: 'scale(2.3)', opacity: 0 },
  ], { duration: 620, easing: 'ease-out' }).onfinish = () => ring.remove();
  for (let i = 0; i < 18; i++) {
    const spark = document.createElement('i');
    spark.setAttribute('aria-hidden', 'true');
    const angle = i * Math.PI / 9;
    const radius = 70 + (i % 3) * 38;
    Object.assign(spark.style, {
      position: 'fixed', left: `${x}px`, top: `${y}px`,
      pointerEvents: 'none', zIndex: '1001', width: '7px', height: '12px', borderRadius: '3px',
      background: ['#ffbb21', '#ff5376', '#21dbb0', '#9774ff'][i % 4],
    });
    document.body.append(spark);
    spark.animate([
      { transform: 'scale(.4)' },
      { opacity: 1, offset: .5 },
      { transform: `translate(${radius * Math.cos(angle)}px, ${radius * Math.sin(angle)}px) rotate(300deg)`, opacity: 0 },
    ], { duration: 700 + i * 10, easing: 'ease-out' }).onfinish = () => spark.remove();
  }
}

export function bindStarOffer(strand: Element) {
  const pricing = document.getElementById('pricing');
  const price = pricing?.querySelector<HTMLElement>('[data-promo-price]');
  const regularPrice = price?.parentElement?.querySelector<HTMLElement>('[data-promo-hide]');
  const badge = pricing?.querySelector<HTMLElement>('[data-promo-badge]');
  if (!pricing || !price || !regularPrice || !badge || document.documentElement.hasAttribute('data-pricing-hidden')) return;

  strand.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('.star-button') : null;
    if (!button || !pricing.getClientRects().length) return;
    const promoVisible = pricing.dataset.landingPromo === 'on';
    trackAnalyticsEvent('christmas_star_click', {
      ...getAnalyticsPageProperties(),
      source: 'garland',
      plan: 'one-time',
      discount_percent: PRO_ONE_TIME_PROMOTION.discountPercent,
      promo_already_visible: promoVisible,
    });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealStarPromo(pricing);
      price.closest('article')!.scrollIntoView({ behavior: 'instant', block: 'center' });
      badge.querySelector('button')?.focus({ preventScroll: true });
    } else {
      const target = promoVisible ? price : regularPrice;
      flyToPrice(button, target, (x, y) => {
        revealStarPromo(pricing);
        celebrate(price, badge, x, y);
        badge.querySelector('button')?.focus({ preventScroll: true });
      }, () => revealStarPromo(pricing));
    }
  });
}
