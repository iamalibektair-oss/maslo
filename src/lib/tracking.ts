export type Language = 'ru' | 'kz';

export const MOBZIO_BASE_URL = 'https://ks86lywq.mobz.market/vyppg7';
export const INSTAGRAM_URL = 'https://www.instagram.com/top_market_8/';
export const PRODUCT_PRICE = '3 690 ₸';

const ATTRIBUTION_STORAGE_KEY = 'luodais_attribution_params';
const LANGUAGE_STORAGE_KEY = 'luodais_selected_lang';
const TRACKED_PARAM_KEYS = [
  'fbclid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

declare const fbq: ((...args: unknown[]) => void) | undefined;

type AttributionMap = Partial<Record<(typeof TRACKED_PARAM_KEYS)[number], string>>;

export function persistAttributionFromUrl(): void {
  if (typeof window === 'undefined') return;

  try {
    const urlParams = new URLSearchParams(window.location.search);
    const existingRaw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    const existing: AttributionMap = existingRaw ? (JSON.parse(existingRaw) as AttributionMap) : {};
    let changed = false;

    for (const key of TRACKED_PARAM_KEYS) {
      const val = urlParams.get(key);
      if (val && val.trim().length > 0) {
        existing[key] = val.trim();
        changed = true;
      }
    }

    if (changed) {
      window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(existing));
    }
  } catch {
    // Ignore storage access failures in restricted contexts
  }
}

export function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ru';

  try {
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    if (urlLang === 'kz' || urlLang === 'ru') {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, urlLang);
      return urlLang;
    }

    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'kz' || saved === 'ru') {
      return saved;
    }
  } catch {
    // Fallback safely to Russian
  }

  return 'ru';
}

export function persistLanguagePreference(lang: Language): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set('lang', lang);
    window.history.replaceState({}, '', currentUrl.toString());
  } catch {
    // Ignore history/storage errors
  }
}

export function buildKaspiCheckoutUrl(lang: Language): string {
  const target = new URL(MOBZIO_BASE_URL);

  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    let stored: AttributionMap = {};

    try {
      const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
      if (raw) {
        stored = JSON.parse(raw) as AttributionMap;
      }
    } catch {
      stored = {};
    }

    for (const key of TRACKED_PARAM_KEYS) {
      const value = urlParams.get(key) || stored[key];
      if (value && value.trim().length > 0) {
        target.searchParams.set(key, value.trim());
      }
    }
  }

  if (!target.searchParams.get('utm_source')) {
    target.searchParams.set('utm_source', 'landing');
  }
  if (!target.searchParams.get('utm_medium')) {
    target.searchParams.set('utm_medium', 'site');
  }

  target.searchParams.set('lang', lang);

  return target.toString();
}

export function trackInitiateCheckout(): void {
  try {
    if (typeof fbq !== 'undefined') {
      fbq('track', 'InitiateCheckout');
    }
  } catch {
    // Never block checkout navigation if pixel throws
  }
}
