export const DEFAULT_LOCALE = 'en';

/**
 * SEO "soft pause" for non-default locales.
 *
 * When `true`:
 *   - Localized routes get `robots: noindex, nofollow`
 *   - Localized routes are excluded from sitemap.xml
 *   - hreflang link tags are NOT emitted (per Google guidance: noindex
 *     pages in an hreflang cluster invalidate the whole cluster)
 *   - Auto-redirect by browser language is disabled
 *   - Language switcher in the UI is preserved — locales remain
 *     reachable when a user picks one manually
 *   - GSC may report localized URLs as "Excluded by noindex"; that is
 *     expected while this pause is enabled
 *
 * Keep this `false` when localized pages are ready to be crawled and
 * included in the sitemap/hreflang clusters.
 */
export const LOCALIZATION_PAUSED = false;

/**
 * Keep browser-language redirects off for SEO stability. Users can still
 * switch language manually, and crawlers can discover localized URLs through
 * sitemap.xml and hreflang.
 */
export const LOCALE_AUTO_DETECT_ENABLED = false;

export const LOCALES = [
  'en',
  'fr',
  'de',
  'es',
  'pt-br',
  'it',
  'nl',
  'tr',
  'ja',
  'ko',
  'zh-cn',
] as const;

export type Locale = (typeof LOCALES)[number];

export interface LocaleMeta {
  locale: Locale;
  slug: string;
  lang: string;
  ogLocale: string;
  label: string;
  nativeLabel: string;
  flag: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    locale: 'en',
    slug: '',
    lang: 'en',
    ogLocale: 'en_US',
    label: 'English',
    nativeLabel: 'English',
    flag: '🌐',
  },
  de: {
    locale: 'de',
    slug: 'de',
    lang: 'de',
    ogLocale: 'de_DE',
    label: 'German',
    nativeLabel: 'Deutsch',
    flag: '🇩🇪',
  },
  fr: {
    locale: 'fr',
    slug: 'fr',
    lang: 'fr',
    ogLocale: 'fr_FR',
    label: 'French',
    nativeLabel: 'Français',
    flag: '🇫🇷',
  },
  'pt-br': {
    locale: 'pt-br',
    slug: 'pt-br',
    lang: 'pt-BR',
    ogLocale: 'pt_BR',
    label: 'Portuguese',
    nativeLabel: 'Português',
    flag: '🇧🇷',
  },
  es: {
    locale: 'es',
    slug: 'es',
    lang: 'es',
    ogLocale: 'es_ES',
    label: 'Spanish',
    nativeLabel: 'Español',
    flag: '🇪🇸',
  },
  nl: {
    locale: 'nl',
    slug: 'nl',
    lang: 'nl',
    ogLocale: 'nl_NL',
    label: 'Dutch',
    nativeLabel: 'Nederlands',
    flag: '🇳🇱',
  },
  it: {
    locale: 'it',
    slug: 'it',
    lang: 'it',
    ogLocale: 'it_IT',
    label: 'Italian',
    nativeLabel: 'Italiano',
    flag: '🇮🇹',
  },
  ja: {
    locale: 'ja',
    slug: 'ja',
    lang: 'ja',
    ogLocale: 'ja_JP',
    label: 'Japanese',
    nativeLabel: '日本語',
    flag: '🇯🇵',
  },
  ko: {
    locale: 'ko',
    slug: 'ko',
    lang: 'ko',
    ogLocale: 'ko_KR',
    label: 'Korean',
    nativeLabel: '한국어',
    flag: '🇰🇷',
  },
  'zh-cn': {
    locale: 'zh-cn',
    slug: 'zh-cn',
    lang: 'zh-CN',
    ogLocale: 'zh_CN',
    label: 'Chinese',
    nativeLabel: '中文',
    flag: '🇨🇳',
  },
  tr: {
    locale: 'tr',
    slug: 'tr',
    lang: 'tr',
    ogLocale: 'tr_TR',
    label: 'Turkish',
    nativeLabel: 'Türkçe',
    flag: '🇹🇷',
  },
};

export const INDEXABLE_LOCALIZED_ROUTES = [
  '/',
  '/rename-pdf-with-ai',
  '/rename-design-files-with-ai',
  '/rename-documents-with-ai',
  '/rename-screenshots-with-ai',
  '/rename-photos-with-ai',
  '/rename-videos-with-ai',
  '/rename-audio-with-ai',
  '/for-accountants',
  '/for-medical',
  '/for-photographers',
  '/for-legal',
  '/for-hr',
  '/for-real-estate',
  '/batch-rename-files',
  '/rename-scanned-documents',
  '/ai-file-sorter',
  '/ai-file-organizer',
  '/mac',
  '/windows',
  '/methodology',
  '/privacy-policy',
  '/terms-of-service',
  '/refund-policy',
] as const;

/**
 * Localized routes that stay reachable through the language switcher but are kept
 * out of search: legal boilerplate and the methodology explainer have no search
 * demand in any language, while their translations made up a quarter of the
 * localized index on a domain where crawlers are still selective about what they
 * keep. The profession landings joined them in October 2026: their 40 translations
 * earned 1 Google click from August to mid-October while the English pages kept
 * ranking. English versions remain indexable — only the non-default locales are
 * excluded (noindex + no sitemap entry + no hreflang, same treatment as
 * LOCALIZATION_PAUSED gives every locale).
 */
const SEO_EXCLUDED_LOCALIZED_ROUTES = [
  '/methodology',
  '/privacy-policy',
  '/terms-of-service',
  '/refund-policy',
  '/for-accountants',
  '/for-medical',
  '/for-photographers',
  '/for-legal',
] as const;

export function isSeoExcludedLocalizedRoute(route: string): boolean {
  return (SEO_EXCLUDED_LOCALIZED_ROUTES as readonly string[]).includes(route);
}

const PRIVATE_LOCALIZED_ROUTES = [
  '/activate',
  '/recover',
  '/thank-you',
  '/manage-subscription',
  '/manage-subscription/confirm',
  '/404',
] as const;

export const LOCALIZED_ROUTES = [
  ...INDEXABLE_LOCALIZED_ROUTES,
  ...PRIVATE_LOCALIZED_ROUTES,
] as const;

export type LocalizedRoute = (typeof LOCALIZED_ROUTES)[number];

const LANDING_LOCALIZED_ROUTES = [
  '/',
  '/rename-pdf-with-ai',
  '/rename-design-files-with-ai',
  '/rename-documents-with-ai',
  '/rename-screenshots-with-ai',
  '/rename-photos-with-ai',
  '/rename-videos-with-ai',
  '/rename-audio-with-ai',
  '/for-accountants',
  '/for-medical',
  '/for-photographers',
  '/for-legal',
  '/for-hr',
  '/for-real-estate',
  '/ai-file-sorter',
  '/ai-file-organizer',
  '/mac',
  '/windows',
] as const;

const LIMITED_LOCALE_ROUTES: Partial<Record<Locale, readonly LocalizedRoute[]>> = {
  tr: LANDING_LOCALIZED_ROUTES,
};

const ROUTE_LOCALES: Partial<Record<LocalizedRoute, readonly Locale[]>> = {
  '/for-hr': ['en'],
  '/for-real-estate': ['en'],
  '/methodology': ['en'],
  '/batch-rename-files': ['en', 'de'],
  '/rename-scanned-documents': ['en', 'de'],
};

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && (LOCALES as readonly string[]).includes(value));
}

export function isLocalizedRoute(value: string): value is LocalizedRoute {
  return (LOCALIZED_ROUTES as readonly string[]).includes(value);
}

function normalizeRoute(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path;
}

export function getLocalizedPath(route: string, locale: Locale = DEFAULT_LOCALE): string {
  const normalizedRoute = normalizeRoute(route);
  if (locale === DEFAULT_LOCALE) return normalizedRoute;
  if (isLocalizedRoute(normalizedRoute) && !getLocalesForRoute(normalizedRoute).includes(locale)) {
    return normalizedRoute;
  }

  const prefix = `/${LOCALE_META[locale].slug}`;
  return normalizedRoute === '/' ? prefix : `${prefix}${normalizedRoute}`;
}

export function localizeInternalHref(href: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE || !href.startsWith('/') || href.startsWith('//')) return href;
  const match = href.match(/^([^?#]*)(.*)$/);
  const path = match?.[1] ?? href;
  const suffix = match?.[2] ?? '';
  const route = normalizeRoute(path);
  if (!isLocalizedRoute(route) || !getLocalesForRoute(route).includes(locale)) return href;
  return `${getLocalizedPath(route, locale)}${suffix}`;
}

export function stripLocaleFromPath(pathname: string): { locale: Locale; route: string } {
  const normalizedPath = normalizeRoute(pathname);
  const [, maybeLocale, ...rest] = normalizedPath.split('/');

  if (isLocale(maybeLocale)) {
    const route = rest.length > 0 ? `/${rest.join('/')}` : '/';
    return { locale: maybeLocale, route: normalizeRoute(route) };
  }

  return { locale: DEFAULT_LOCALE, route: normalizedPath };
}

export function getLocaleBasePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${LOCALE_META[locale].slug}`;
}

export function getAlternatePaths(route: string): Partial<Record<Locale, string>> {
  return Object.fromEntries(
    getLocalesForRoute(route).map((locale) => [locale, getLocalizedPath(route, locale)]),
  ) as Partial<Record<Locale, string>>;
}

export function getLocalesForRoute(route: string): readonly Locale[] {
  const normalizedRoute = normalizeRoute(route);
  const routeLocales = ROUTE_LOCALES[normalizedRoute as LocalizedRoute];

  return LOCALES.filter((locale) => {
    if (routeLocales && !routeLocales.includes(locale)) return false;
    const limitedRoutes = LIMITED_LOCALE_ROUTES[locale];
    return !limitedRoutes || (limitedRoutes as readonly string[]).includes(normalizedRoute);
  });
}
