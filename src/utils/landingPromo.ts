import { SUPABASE_URL } from '@/utils/supabase';

// The backend `config` Edge Function serves `landing_promo_enabled` and the
// promo headline `landing_promo_title` from app_config. They are separate from
// `pro_promo_enabled`, which drives the app's own PRO modal, so the landing
// promo can be switched and renamed without touching the app.
const CACHE_KEY = 'zush_landing_promo';
const CACHE_TTL_MS = 10 * 60 * 1000;

type LandingPromo = { enabled: false } | { enabled: true; title: string };

const PROMO_OFF: LandingPromo = { enabled: false };

let promoRequest: Promise<LandingPromo> | null = null;

function toLandingPromo(enabled: unknown, title: unknown): LandingPromo | null {
  if (enabled === false) return PROMO_OFF;
  if (enabled === true && typeof title === 'string' && title.trim()) {
    return { enabled: true, title: title.trim() };
  }
  return null;
}

function readCachedPromo(): LandingPromo | null {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null') as
      { enabled?: unknown; title?: unknown; at?: unknown } | null;
    if (typeof cached?.at !== 'number' || Date.now() - cached.at > CACHE_TTL_MS) {
      return null;
    }
    return toLandingPromo(cached.enabled, cached.title);
  } catch {
    return null;
  }
}

function writeCachedPromo(promo: LandingPromo): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ...promo, at: Date.now() }));
  } catch {}
}

async function fetchLandingPromo(): Promise<LandingPromo> {
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/config`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return PROMO_OFF;
    const config = (await response.json()) as {
      landing_promo_enabled?: unknown;
      landing_promo_title?: unknown;
    };
    // A flag that is on without a headline is not a promo we can show.
    const promo = toLandingPromo(config.landing_promo_enabled === true, config.landing_promo_title) ?? PROMO_OFF;
    writeCachedPromo(promo);
    return promo;
  } catch {
    // An unreadable flag hides the promo rather than advertising a discount
    // that may no longer exist.
    return PROMO_OFF;
  }
}

function applyPromoTitle(title: string): void {
  document.querySelectorAll<HTMLElement>('[data-promo-title]').forEach((element) => {
    element.textContent = title;
  });
  document.querySelectorAll<HTMLElement>('[data-promo-summary]').forEach((element) => {
    element.setAttribute('aria-label', `${title}: ${element.dataset.promoSummary}`);
  });
}

// Discount wording ships as data attributes, not text, so crawlers, AI
// answer engines and text extractors never read a sale price or promo code
// as the current offer while the promo is off. Text appears only once the
// backend flag turns the promo on.
function applyPromoText(): void {
  document.querySelectorAll<HTMLElement>('[data-promo-text]').forEach((element) => {
    if (!element.textContent) element.textContent = element.dataset.promoText ?? '';
  });
}

function applyLandingPromo(promo: LandingPromo): void {
  const { enabled } = promo;
  if (promo.enabled) {
    applyPromoText();
    applyPromoTitle(promo.title);
  }
  document.documentElement.dataset.landingPromo = enabled ? 'on' : 'off';
  if (enabled) bindPromoBarScroll();
  else document.documentElement.style.removeProperty('--promo-bar-offset');
  document.querySelectorAll<HTMLElement>('[data-landing-promo]').forEach((section) => {
    section.dataset.landingPromo = enabled ? 'on' : 'off';
    section.querySelectorAll<HTMLElement>('[data-pro-plan-price]').forEach((button) => {
      const price = enabled ? button.dataset.promoPlanPrice : button.dataset.regularPlanPrice;
      if (price) button.dataset.proPlanPrice = price;
    });
  });
}

let promoBarScrollBound = false;

function bindPromoBarScroll(): void {
  if (promoBarScrollBound) return;
  promoBarScrollBound = true;

  let frame = 0;
  const update = () => {
    frame = 0;
    const root = document.documentElement;
    if (root.dataset.landingPromo !== 'on') return;
    const bar = document.querySelector<HTMLElement>('[data-promo-bar]');
    const height = bar?.offsetHeight ?? 0;
    root.style.setProperty('--promo-bar-offset', `${Math.max(0, height - window.scrollY)}px`);
  };

  window.addEventListener(
    'scroll',
    () => {
      frame ||= requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

export function bindLandingPromo(): void {
  if (!document.querySelector('[data-landing-promo]')) return;

  const cached = readCachedPromo();
  if (cached !== null) {
    applyLandingPromo(cached);
    return;
  }

  promoRequest ??= fetchLandingPromo().finally(() => {
    promoRequest = null;
  });
  void promoRequest.then(applyLandingPromo);
}
