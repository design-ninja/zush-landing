import { SUPABASE_URL } from '@/utils/supabase';

// The backend `config` Edge Function serves `landing_promo_enabled` and the
// promo headline `landing_promo_title` from app_config. They are separate from
// `pro_promo_enabled`, which drives the app's own PRO modal, so the landing
// promo can be switched and renamed without touching the app.
//
// The Christmas star (HomePage/starOffer) has its own offer, which works with the
// site-wide promo off. `landing_star_promo_enabled: false` withdraws it.
const CACHE_KEY = 'zush_landing_promo';
const CACHE_TTL_MS = 10 * 60 * 1000;

type LandingPromo = { enabled: boolean; title: string; star: boolean };

const PROMO_OFF: LandingPromo = { enabled: false, title: '', star: true };

let promoRequest: Promise<LandingPromo> | null = null;

function toLandingPromo(enabled: unknown, title: unknown, star: unknown): LandingPromo | null {
  const headline = typeof title === 'string' ? title.trim() : '';
  if (enabled === false || (enabled === true && headline)) {
    return { enabled, title: headline, star: star !== false };
  }
  return null;
}

function readCachedPromo(): LandingPromo | null {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null') as
      { enabled?: unknown; title?: unknown; star?: unknown; at?: unknown } | null;
    if (typeof cached?.at !== 'number' || Date.now() - cached.at > CACHE_TTL_MS) {
      return null;
    }
    return toLandingPromo(cached.enabled, cached.title, cached.star);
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
      landing_star_promo_enabled?: unknown;
    };
    const star = config.landing_star_promo_enabled !== false;
    // A flag that is on without a headline is not a promo we can show.
    const promo = toLandingPromo(config.landing_promo_enabled === true, config.landing_promo_title, star)
      ?? { ...PROMO_OFF, star };
    writeCachedPromo(promo);
    return promo;
  } catch {
    // An unreadable flag hides the promo rather than advertising a discount
    // that may no longer exist.
    return PROMO_OFF;
  }
}

function applySectionPromo(section: HTMLElement, promo: LandingPromo): void {
  if (promo.enabled) {
    // Keep sale copy out of the rendered text until this section offers it.
    section.querySelectorAll<HTMLElement>('[data-promo-text]').forEach((element) => {
      if (!element.textContent) element.textContent = element.dataset.promoText ?? '';
    });
    section.querySelectorAll<HTMLElement>('[data-promo-title]').forEach((element) => {
      element.textContent = promo.title;
    });
    if (section.dataset.promoSummary) {
      section.setAttribute('aria-label', `${promo.title}: ${section.dataset.promoSummary}`);
    }
  }
  section.dataset.landingPromo = promo.enabled ? 'on' : 'off';
  section.querySelectorAll<HTMLElement>('[data-pro-plan-price]').forEach((button) => {
    const price = promo.enabled ? button.dataset.promoPlanPrice : button.dataset.regularPlanPrice;
    if (price) button.dataset.proPlanPrice = price;
  });
}

export function revealStarPromo(pricing: HTMLElement): void {
  pricing.dataset.starPromo = '';
  applySectionPromo(pricing, { enabled: true, title: 'Christmas', star: true });
}

function applyLandingPromo(promo: LandingPromo): void {
  document.documentElement.dataset.landingPromo = promo.enabled ? 'on' : 'off';
  // Stars can be clicked only while there is an offer behind them.
  document.documentElement.dataset.starOffer = promo.star || promo.enabled ? 'on' : 'off';
  if (promo.enabled) bindPromoBarScroll();
  else document.documentElement.style.removeProperty('--promo-bar-offset');
  // An in-flight config response must not undo a star that was already clicked.
  document.body.querySelectorAll<HTMLElement>('[data-landing-promo]:not([data-star-promo])').forEach((section) => {
    applySectionPromo(section, promo);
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
