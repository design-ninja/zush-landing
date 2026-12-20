import { accessPolicyMessage } from "@/utils/accessPolicyMessage";
// Exports are read through dynamic import() destructuring in pricingCheckout.ts,
// checkoutAutoOpen.ts and paddleRetain.ts, which static analysis does not follow.
// fallow-ignore-file unused-export
import { getAnalyticsDistinctId, trackAnalyticsEvent } from "@/utils/analytics";
import { getCheckoutAnalyticsEvent, type CheckoutAnalyticsEvent } from "@/utils/checkoutAnalytics";
import { clearCheckoutSessionHandoff, removeTransactionFromUrl } from "@/utils/checkoutParams";
import { checkoutSessionUrl, isPinnedRegionUnavailable } from "@/utils/checkoutSessionRequest";
import { SUPABASE_URL } from "@/utils/supabase";

interface PaddleCheckoutOptions {
  transactionId: string;
  settings?: {
    locale?: string;
  };
}

interface PaddleConfig {
  token: string;
  eventCallback?: (event: PaddleEvent) => void;
  pwCustomer?: { email: string };
}

interface PaddleEvent extends CheckoutAnalyticsEvent {
  name: string;
  data?: {
    id?: string;
    transaction_id?: string;
    discount?: { id?: string } | null;
    customer?: {
      email?: string;
      address?: {
        country_code?: string;
      } | null;
    };
  };
}

type PaddleEventListener = (event: PaddleEvent) => void;

interface OpenPaddleCheckoutOptions {
  onCheckoutOpen?: () => Promise<void> | void;
}

interface CheckoutSessionResponse {
  success: boolean;
  checkout_session: string;
  transaction_id: string;
  checkout_url?: string | null;
}

declare global {
  interface Window {
    Paddle?: {
      Environment: {
        set: (env: string) => void;
      };
      Initialize: (config: PaddleConfig) => void;
      Checkout: {
        open: (options: PaddleCheckoutOptions) => void;
        close: () => void;
      };
    };
  }
}

let paddleLoaded = false;
let paddleInitialized = false;
let paddleScriptPromise: Promise<void> | null = null;
let activeCheckoutSession: string | null = null;
// Set instead of a session when checkout opens the app's payment link (`_ptxn`),
// so the country check can still identify the checkout.
let activeCheckoutTransactionId: string | null = null;
let activeCheckoutSource = "landing";
let activeCheckoutPriceId: string | null = null;
const paddleEventListeners = new Set<PaddleEventListener>();
const CHECKOUT_PRICE_ID_KEY = "zush_checkout_price_id";
// The checkout session Edge Function answers in 1–7 s; the backend gives Paddle
// up to 45 s, but a request that has not answered in 20 s is treated as stalled.
const CHECKOUT_SESSION_TIMEOUT_MS = 20_000;
const CHECKOUT_SESSION_ATTEMPTS = 2;
const PADDLE_SCRIPT_TIMEOUT_MS = 20_000;
// Paddle.js emits these once checkout has collected the buyer's country,
// before the payment step.
const CHECKOUT_COUNTRY_EVENTS = new Set([
  "checkout.loaded",
  "checkout.customer.created",
  "checkout.customer.updated",
]);

function trackCheckoutOpenError(stage: string): void {
  trackAnalyticsEvent("checkout_error", {
    provider: "paddle",
    source: activeCheckoutSource,
    paddle_price_id: activeCheckoutPriceId,
    stage,
    error_code: "checkout_open_failed",
  });
}

const PADDLE_LOCALES: Record<string, string> = {
  en: "en",
  de: "de",
  fr: "fr",
  "pt-br": "pt-BR",
  pt: "pt",
  es: "es",
  nl: "nl",
  it: "it",
  ja: "ja",
  ko: "ko",
  "zh-cn": "zh-Hans",
  zh: "zh-Hans",
};
const LOCALIZED_PATH_PREFIXES = new Set([
  "de",
  "fr",
  "pt-br",
  "es",
  "nl",
  "it",
  "ja",
  "ko",
  "zh-cn",
]);

function getPaddleConfig() {
  const paddleEnv =
    import.meta.env.PUBLIC_PADDLE_ENVIRONMENT ||
    import.meta.env.VITE_PADDLE_ENVIRONMENT ||
    (import.meta.env.DEV ? "sandbox" : "production");
  const paddleToken =
    import.meta.env.PUBLIC_PADDLE_TOKEN || import.meta.env.VITE_PADDLE_TOKEN;

  if (!paddleToken) {
    throw new Error(
      "Missing PUBLIC_PADDLE_TOKEN. Astro exposes only PUBLIC_* env vars to client code.",
    );
  }

  return { paddleEnv, paddleToken };
}

interface CheckoutCountryResponse {
  code?: string;
  allowed?: boolean;
  message?: string;
}

// The backend owns the availability policy and cancels the unpaid
// transaction when checkout is not allowed. Verification errors close checkout
// as well, so a failed request does not silently authorize payment.
let lastVerifiedCheckoutCustomer: string | null = null;
let checkoutCountryRequestVersion = 0;

async function verifyCheckoutCountry(event: PaddleEvent): Promise<void> {
  const checkoutSession = activeCheckoutSession;
  const transactionId = checkoutSession ? null : activeCheckoutTransactionId;
  const customer = event.data?.customer;
  if ((!checkoutSession && !transactionId) || !customer?.email) return;
  const isStillActive = () =>
    checkoutSession
      ? checkoutSession === activeCheckoutSession
      : transactionId === activeCheckoutTransactionId;

  // checkout.loaded, customer.created and customer.updated often carry the
  // same customer; check each distinct email/country once per session.
  const fingerprint = JSON.stringify([
    checkoutSession ?? transactionId,
    customer.email,
    customer.address?.country_code,
  ]);
  if (fingerprint === lastVerifiedCheckoutCustomer) return;
  lastVerifiedCheckoutCustomer = fingerprint;
  const requestVersion = ++checkoutCountryRequestVersion;

  const body = JSON.stringify({
    ...(checkoutSession
      ? { checkout_session: checkoutSession }
      : { transaction_id: transactionId }),
    email: customer.email,
    country_code: customer.address?.country_code,
  });
  let response: Response | null = null;
  let result: CheckoutCountryResponse = {};
  // One retry absorbs a transient network or server error. Only an explicit
  // denial (403), a transaction that can no longer be paid (409) or a second
  // failure closes the checkout.
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      response = await fetch(
        `${SUPABASE_URL}/functions/v1/verify-checkout-country`,
        {
          method: "POST",
          signal: AbortSignal.timeout(15000),
          headers: { "Content-Type": "application/json" },
          body,
        },
      );
      result = (await response.json().catch(() => ({}))) as
        CheckoutCountryResponse;
      if (response.ok || response.status === 403 || response.status === 409) {
        break;
      }
    } catch (error) {
      console.error("[Paddle] Checkout availability check failed:", error);
      response = null;
      result = {};
    }
  }

  if (!isStillActive()) return;
  if (response?.ok && result.allowed === true) return;
  // A newer customer check owns transient failures. A block or a
  // non-resumable transaction is final whichever check returns it.
  const finalDenial = response?.status === 403 || response?.status === 409;
  if (requestVersion !== checkoutCountryRequestVersion && !finalDenial) return;

  if (response?.status === 403) {
    trackAnalyticsEvent("checkout_error", {
      provider: "paddle",
      source: activeCheckoutSource,
      paddle_price_id: activeCheckoutPriceId,
      stage: "country_check",
      error_code: "checkout_unavailable",
    });
  } else {
    trackCheckoutOpenError(
      response?.status === 409
        ? "checkout_not_resumable"
        : "access_policy_unavailable",
    );
  }
  activeCheckoutSession = null;
  activeCheckoutTransactionId = null;
  sessionStorage.removeItem("zush_checkout_session");
  window.Paddle?.Checkout.close();
  window.alert(accessPolicyMessage(response?.status === 403 ? result.code : undefined));
}

// The app's payment link stays in the URL while its checkout is open, so a reload reopens it.
// Once the buyer closes checkout, a reload or a browser restoring its tabs must not reopen it:
// by then the app may have cancelled that transaction (switching plans does), and Paddle answers
// "Transaction not found".
function forgetClosedPaymentLink(transactionId: string | null | undefined): void {
  if (transactionId && removeTransactionFromUrl(transactionId)) {
    clearCheckoutSessionHandoff();
  }
}

function notifyPaddleEventListeners(event: PaddleEvent): void {
  paddleEventListeners.forEach((listener) => {
    try {
      listener(event);
    } catch (error) {
      console.error("[Paddle] Event listener failed:", error);
    }
  });
}

async function waitForBrowserPaint(): Promise<void> {
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
}

async function loadPaddleScript(): Promise<void> {
  if (paddleLoaded) return;
  if (window.Paddle) {
    paddleLoaded = true;
    return;
  }

  paddleScriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const fail = (message: string) => {
      window.clearTimeout(timeout);
      script.remove();
      paddleScriptPromise = null;
      reject(new Error(message));
    };
    // A stalled script never fires onload or onerror; give up so checkout
    // can fall back to the hosted checkout URL or let the visitor retry.
    const timeout = window.setTimeout(
      () => fail("Timed out loading Paddle.js"),
      PADDLE_SCRIPT_TIMEOUT_MS,
    );
    script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    script.async = true;
    script.onload = () => {
      window.clearTimeout(timeout);
      resolve();
    };
    script.onerror = () => fail("Failed to load Paddle.js");
    document.head.appendChild(script);
  });

  await paddleScriptPromise;
  await waitForPaddleGlobal();
  paddleLoaded = true;
}

async function waitForPaddleGlobal(): Promise<void> {
  if (window.Paddle) return;

  await new Promise<void>((resolve, reject) => {
    const startedAt = Date.now();
    const timeoutMs = 5000;

    const poll = () => {
      if (window.Paddle) {
        resolve();
        return;
      }

      if (Date.now() - startedAt >= timeoutMs) {
        reject(new Error("Paddle.js loaded, but window.Paddle is unavailable"));
        return;
      }

      window.setTimeout(poll, 25);
    };

    poll();
  });
}

function initializePaddle(): boolean {
  if (paddleInitialized) return true;
  if (!window.Paddle) return false;

  const { paddleEnv, paddleToken } = getPaddleConfig();

  if (paddleEnv === "sandbox") {
    window.Paddle.Environment.set("sandbox");
  }

  const urlParams = new URLSearchParams(window.location.search);
  const customerEmail = urlParams.get("email");

  const paddleConfig: PaddleConfig = {
    token: paddleToken,
    eventCallback: (event: PaddleEvent) => {
      const analyticsEvent = getCheckoutAnalyticsEvent(event);
      if (analyticsEvent) {
        trackAnalyticsEvent(analyticsEvent.name, {
          ...analyticsEvent.properties,
          source: activeCheckoutSource,
          paddle_price_id: activeCheckoutPriceId,
          checkout_session_present: Boolean(activeCheckoutSession),
        });
      }
      notifyPaddleEventListeners(event);

      if (event.name === "checkout.closed") {
        forgetClosedPaymentLink(event.data?.transaction_id ?? activeCheckoutTransactionId);
      }

      if (CHECKOUT_COUNTRY_EVENTS.has(event.name)) {
        void verifyCheckoutCountry(event);
      }

      if (event.name === "checkout.completed") {
        // The thank-you page reads the checkout session from sessionStorage (both checkout paths
        // store it), so neither that token nor the buyer's email goes into a URL that analytics
        // scripts send.
        setTimeout(() => {
          window.location.href = getLocalizedThankYouPath();
        }, 2500);
      }
    },
  };

  if (customerEmail) {
    paddleConfig.pwCustomer = { email: customerEmail };
  }

  window.Paddle.Initialize(paddleConfig);
  paddleInitialized = true;
  return true;
}

function normalizeLanguage(value: string): string {
  return value.trim().toLowerCase().replace(/_/g, "-");
}

function getCurrentPaddleLocale(): string | undefined {
  const pageLanguage = normalizeLanguage(document.documentElement.lang || "");
  const browserLanguage = normalizeLanguage(navigator.language || "");
  const language = pageLanguage || browserLanguage;
  if (!language) return undefined;

  if (language.startsWith("zh")) return PADDLE_LOCALES.zh;
  if (language.startsWith("pt-br")) return PADDLE_LOCALES["pt-br"];

  const exactLocale = PADDLE_LOCALES[language];
  if (exactLocale) return exactLocale;

  return PADDLE_LOCALES[language.split("-")[0]];
}

function getLocalizedThankYouPath(): string {
  const path = window.location.pathname;
  const [, maybeLocale] = path.split("/");
  return LOCALIZED_PATH_PREFIXES.has(maybeLocale)
    ? `/${maybeLocale}/thank-you`
    : "/thank-you";
}

async function ensurePaddleReady(): Promise<boolean> {
  try {
    await loadPaddleScript();
    return initializePaddle();
  } catch (error) {
    console.error("[Paddle] Failed to load:", error);
    return false;
  }
}

export function preloadPaddleCheckout(): Promise<boolean> {
  return ensurePaddleReady();
}

export function onPaddleCheckoutEvent(
  listener: PaddleEventListener,
): () => void {
  paddleEventListeners.add(listener);

  return () => {
    paddleEventListeners.delete(listener);
  };
}

async function createCheckoutSession(
  deviceId: string | null | undefined,
  priceId: string,
): Promise<CheckoutSessionResponse | null> {
  const body = JSON.stringify({
    price_id: priceId,
    device_id: deviceId || undefined,
    source: deviceId ? "app" : "landing",
    posthog_distinct_id: getAnalyticsDistinctId() || undefined,
  });

  // A stalled request would otherwise leave the button spinning with no way
  // out. A timeout or network error is retried once; an HTTP error is final,
  // except a gateway error from the region-pinned first attempt.
  for (let attempt = 0; attempt < CHECKOUT_SESSION_ATTEMPTS; attempt += 1) {
    const pinRegion = attempt === 0;
    try {
      const response = await fetch(
        checkoutSessionUrl(SUPABASE_URL, pinRegion),
        {
          method: "POST",
          signal: AbortSignal.timeout(CHECKOUT_SESSION_TIMEOUT_MS),
          headers: { "Content-Type": "application/json" },
          body,
        },
      );

      if (pinRegion && isPinnedRegionUnavailable(response.status)) {
        console.error("[Paddle] Checkout session region unavailable:", { status: response.status });
        continue;
      }

      if (!response.ok) {
        console.error("[Paddle] Checkout session failed:", { status: response.status });
        return null;
      }

      const data = (await response.json()) as CheckoutSessionResponse;
      return data.success && data.checkout_session && data.transaction_id
        ? data
        : null;
    } catch (error) {
      console.error("[Paddle] Failed to create checkout session:", error);
    }
  }
  return null;
}

function buildCheckoutSettings(): PaddleCheckoutOptions["settings"] {
  const paddleLocale = getCurrentPaddleLocale();
  return paddleLocale ? { locale: paddleLocale } : undefined;
}

async function beforeCheckoutOpen(
  options?: OpenPaddleCheckoutOptions,
): Promise<void> {
  if (!options?.onCheckoutOpen) return;

  await options.onCheckoutOpen();
  await waitForBrowserPaint();
}

// The desktop apps open this page with the transaction their checkout already created, in
// Paddle's payment-link parameter `_ptxn`. Paddle.js opens such a link by itself only when it is on
// the page from the start; here it loads on demand, so open that transaction explicitly instead of
// waiting for a pricing button and creating a second one. With the app's `checkout_session` the
// thank-you page can activate the app; without it (older apps) it points to the activation email.
export async function openPaddleTransactionCheckout(
  transactionId: string,
  checkoutSession: string | null = null,
): Promise<boolean> {
  activeCheckoutSource = "app";
  activeCheckoutPriceId = null;
  activeCheckoutSession = checkoutSession;
  activeCheckoutTransactionId = transactionId;
  if (checkoutSession) {
    sessionStorage.setItem("zush_checkout_session", checkoutSession);
  } else {
    sessionStorage.removeItem("zush_checkout_session");
  }

  try {
    const ready = await ensurePaddleReady();
    if (!ready || !window.Paddle) {
      console.error("[Paddle] Paddle.js not ready");
      trackCheckoutOpenError("sdk_load");
      return false;
    }

    const checkoutOptions: PaddleCheckoutOptions = { transactionId };
    const settings = buildCheckoutSettings();
    if (settings) {
      checkoutOptions.settings = settings;
    }

    window.Paddle.Checkout.open(checkoutOptions);
    return true;
  } catch (error) {
    trackCheckoutOpenError("open");
    throw error;
  }
}

export async function openPaddleCheckout(
  deviceId?: string | null,
  priceId?: string | null,
  options?: OpenPaddleCheckoutOptions,
): Promise<boolean> {
  try {
    return await openPaddleCheckoutInternal(deviceId, priceId, options);
  } catch (error) {
    trackCheckoutOpenError("open");
    throw error;
  }
}

async function openPaddleCheckoutInternal(
  deviceId?: string | null,
  priceId?: string | null,
  options?: OpenPaddleCheckoutOptions,
): Promise<boolean> {
  console.log("[Paddle] openPaddleCheckout called:", { deviceId, priceId });
  activeCheckoutSource = deviceId ? "app" : "landing";
  activeCheckoutPriceId = priceId ?? null;
  activeCheckoutSession = null;
  activeCheckoutTransactionId = null;

  if (!priceId) {
    console.error("[Paddle] Price ID not provided");
    trackCheckoutOpenError("missing_price");
    return false;
  }

  const checkoutSessionPromise = createCheckoutSession(deviceId, priceId);
  const readyPromise = ensurePaddleReady();

  const checkoutSession = await checkoutSessionPromise;
  if (!checkoutSession) {
    console.error("[Paddle] Checkout session was not created");
    trackCheckoutOpenError("session_creation");
    return false;
  }

  activeCheckoutSession = checkoutSession.checkout_session;
  sessionStorage.setItem(
    "zush_checkout_session",
    checkoutSession.checkout_session,
  );
  sessionStorage.setItem(CHECKOUT_PRICE_ID_KEY, priceId);

  if (deviceId) {
    sessionStorage.setItem("zush_checkout_device_id", deviceId);
  } else {
    sessionStorage.removeItem("zush_checkout_device_id");
  }

  const ready = await readyPromise;
  if (!ready || !window.Paddle) {
    if (checkoutSession.checkout_url) {
      window.location.href = checkoutSession.checkout_url;
      return true;
    }

    console.error("[Paddle] Paddle.js not ready");
    trackCheckoutOpenError("sdk_load");
    return false;
  }

  const checkoutOptions: PaddleCheckoutOptions = {
    transactionId: checkoutSession.transaction_id,
  };
  const settings = buildCheckoutSettings();
  if (settings) {
    checkoutOptions.settings = settings;
  }

  console.log("[Paddle] Opening checkout with options:", checkoutOptions);
  await beforeCheckoutOpen(options);
  window.Paddle.Checkout.open(checkoutOptions);
  return true;
}
